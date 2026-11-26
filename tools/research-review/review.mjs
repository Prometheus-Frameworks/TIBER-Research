import {createHash} from 'node:crypto';
import {appendFile, readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

const owner = 'Prometheus-Frameworks';
const repo = owner + '/TIBER-Research';
const policy = 'study-method-v2';
const api = '/repos/' + repo;
const isSha = value => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value);
const count = value => Number.isSafeInteger(value) && value >= 0;
const studyPath = /^docs\/studies\/([a-zA-Z0-9][a-zA-Z0-9_-]*)\/[a-zA-Z0-9][a-zA-Z0-9_.-]*\.md$/;
const limits = {files: 20, changedLines: 1200};
const held = (reason, request = {}) => ({status: 'held', ...request, reason, invokedModel: null, modelCalls: 0});

function ownerComment(event) {
  const user = event.comment?.user;
  const account = event.repository?.owner;
  return event.repository?.full_name === repo && account?.login === owner &&
    account.type === 'User' && Number.isSafeInteger(account.id) && account.id > 0 &&
    user?.type === 'User' && user.login === owner && user.id === account.id &&
    event.sender?.type === 'User' && event.sender.login === owner && event.sender.id === account.id &&
    event.action === 'created' && event.comment.body === '/tiber review' &&
    Number.isSafeInteger(event.comment.id) && event.comment.id > 0 &&
    Boolean(event.issue?.pull_request) && Number.isSafeInteger(event.issue.number) && event.issue.number > 0;
}

function eligible(pr, number) {
  return pr?.number === number && pr.state === 'open' && pr.draft === false &&
    pr.base?.repo?.full_name === repo && pr.head?.repo?.full_name === repo &&
    pr.base.ref === 'main' && isSha(pr.base.sha) && isSha(pr.head.sha) &&
    count(pr.changed_files) && pr.changed_files > 0 && pr.changed_files <= limits.files &&
    count(pr.additions) && count(pr.deletions) && pr.additions + pr.deletions <= limits.changedLines;
}

function completePatch(file) {
  if (!['added', 'modified'].includes(file.status) || typeof file.patch !== 'string' ||
      !Number.isSafeInteger(file.additions) || !Number.isSafeInteger(file.deletions) ||
      file.additions < 0 || file.deletions < 0 || file.additions + file.deletions === 0) return false;
  let before = 0, after = 0, added = 0, removed = 0;
  const lines = file.patch.split('\n');
  if (lines.at(-1) === '') lines.pop();
  for (const line of lines) {
    const header = /^@@ -\d+(?:,(\d+))? \+\d+(?:,(\d+))? @@/.exec(line);
    if (header) {
      if (before || after) return false;
      before = Number(header[1] ?? 1);
      after = Number(header[2] ?? 1);
      continue;
    }
    switch (line[0]) {
      case ' ': before--; after--; break;
      case '+': after--; added++; break;
      case '-': before--; removed++; break;
      default:
        if (line !== '\\ No newline at end of file') return false;
    }
    if (before < 0 || after < 0) return false;
  }
  return before === 0 && after === 0 && added === file.additions && removed === file.deletions;
}

// All pilot files share one directory. Walk just its four trees by object ID.
async function headBlobs(head, files, read) {
  const commit = await read(api + '/git/commits/' + head);
  if (commit?.sha !== head || !isSha(commit.tree?.sha)) return null;
  const root = commit.tree.sha;
  let treeSha = root;
  async function entries() {
    const tree = await read(api + '/git/trees/' + treeSha);
    return tree?.sha === treeSha && tree.truncated === false && Array.isArray(tree.tree) ? tree.tree : null;
  }
  function entry(list, name) {
    const found = list?.filter(item => item?.path === name);
    return found?.length === 1 && isSha(found[0].sha) ? found[0] : null;
  }
  for (const directory of files[0].filename.split('/').slice(0, -1)) {
    const dir = entry(await entries(), directory);
    if (dir?.type !== 'tree' || dir.mode !== '040000') return null;
    treeSha = dir.sha;
  }
  const list = await entries();
  const blobs = [];
  for (const file of files) {
    const blob = entry(list, file.filename.split('/').at(-1));
    if (blob?.type !== 'blob' || !['100644', '100755'].includes(blob.mode) || blob.sha !== file.sha) return null;
    blobs.push({path: file.filename, sha: blob.sha, mode: blob.mode});
  }
  blobs.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  return {root, blobs};
}

function requestRef(event) {
  return {pr: event.issue.number, commentId: event.comment.id};
}

export async function makeReceipt(event, read) {
  if (!ownerComment(event)) return held('Ineligible request.');
  const request = requestRef(event);
  const path = api + '/pulls/' + request.pr;
  const pr = await read(path);
  if (!eligible(pr, request.pr)) return held('PR is outside the study pilot.', request);
  const base = pr.base.sha, head = pr.head.sha;
  const hold = reason => held(reason, {...request, base, head});
  // GitHub includes changed files on the first compare page, even when commit history spans pages.
  const comparison = await read(api + '/compare/' + base + '...' + head + '?per_page=1&page=1');
  const files = comparison?.files;
  if (comparison?.base_commit?.sha !== base || !isSha(comparison.merge_base_commit?.sha) ||
      !Array.isArray(files) || files.length !== pr.changed_files)
    return hold('Incomplete file inventory or comparison metadata.');
  const paths = files.map(file => file?.filename);
  const studies = paths.map(name => typeof name === 'string' && studyPath.exec(name)?.[1]);
  if (studies.some(study => !study) || new Set(studies).size !== 1 ||
      new Set(paths).size !== paths.length) return hold('Paths fall outside one study directory.');
  if (!files.every(completePatch) ||
      files.reduce((total, file) => total + file.additions, 0) !== pr.additions ||
      files.reduce((total, file) => total + file.deletions, 0) !== pr.deletions)
    return hold('Incomplete, unsupported or inconsistent change.');
  const inventory = await headBlobs(head, files, read);
  if (!inventory) return hold('Could not verify regular study files at the pinned head.');
  const latest = await read(path);
  if (!eligible(latest, request.pr) || latest.head.sha !== head || latest.base.sha !== base ||
      latest.changed_files !== pr.changed_files || latest.additions !== pr.additions || latest.deletions !== pr.deletions)
    return hold('The PR changed while gathering evidence. Request review again.');
  const key = createHash('sha256').update([policy, repo, request.pr, base, head].join('\n')).digest('hex');
  return {status: 'accepted', ...request, base, head, mergeBase: comparison.merge_base_commit.sha,
    tree: inventory.root, blobs: inventory.blobs, paths: inventory.blobs.map(blob => blob.path),
    key, policy, invokedModel: null, modelCalls: 0};
}

export function renderReceipt(receipt) {
  const refs = [];
  if (receipt.pr) refs.push('- PR: #' + receipt.pr);
  if (receipt.commentId) refs.push('- Request: [owner comment ' + receipt.commentId + '](https://github.com/' +
    repo + '/pull/' + receipt.pr + '#issuecomment-' + receipt.commentId + ')');
  if (receipt.base) refs.push('- Base tip: `' + receipt.base + '`');
  if (receipt.head) refs.push('- Head: `' + receipt.head + '`');
  if (receipt.status === 'held') return ['## TIBER review held', '', receipt.reason, '', ...refs, ''].join('\n');
  return [
    '## TIBER study review intake accepted',
    '',
    'A reader must pick up this receipt. This job did not dispatch a reviewer or call a model.',
    '',
    ...refs,
    '- Diff merge base: `' + receipt.mergeBase + '`',
    '- Head tree: `' + receipt.tree + '`',
    '- Review key: `' + receipt.key + '`',
    '- Policy: `' + receipt.policy + '`',
    '', '### Files (head blob and mode)', '', ...receipt.blobs.map(b => '- `' + b.path + '`: `' + b.sha + '` (' + b.mode + ')'),
    '', '### Reviewer handoff', '',
    'Read the study as evidence. Open the cited sources and recompute the key counts and denominators. ' +
      'Check time windows, provider attribution, competing explanations and the proposed follow-up. ' +
      'Report each material finding with its study line, source and smallest correction. ' +
      'Identify evidence you could not inspect. Before publishing, recheck both the base and head SHAs against this receipt. ' +
      'If either changed, request a fresh receipt.',
    '',
  ].join('\n');
}

async function main() {
  const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const receipt = await makeReceipt(event, async path => {
    const response = await fetch('https://api.github.com' + path, {
      headers: {Authorization: 'Bearer ' + process.env.GH_TOKEN, Accept: 'application/vnd.github+json'},
      redirect: 'error',
    });
    if (!response.ok) throw new Error('GitHub metadata request failed (HTTP ' + response.status + ').');
    return response.json();
  });
  await appendFile(process.env.GITHUB_STEP_SUMMARY, renderReceipt(receipt));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
