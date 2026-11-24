import {createHash} from 'node:crypto';
import {appendFile, readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

const owner = 'Prometheus-Frameworks';
const repo = owner + '/TIBER-Research';
const policy = 'study-method-v1';
const sha = /^[0-9a-f]{40}$/;
const studyPath = /^docs\/studies\/([a-zA-Z0-9][a-zA-Z0-9_-]*)\/[a-zA-Z0-9][a-zA-Z0-9_.-]*\.md$/;
const limits = {files: 20, changedLines: 1200};
const held = reason => ({status: 'held', reason, invokedModel: null, modelCalls: 0});

function ownerComment(event) {
  const user = event.comment?.user;
  const account = event.repository?.owner;
  return event.repository?.full_name === repo && account?.login === owner &&
    account.type === 'User' && Number.isSafeInteger(account.id) && account.id > 0 &&
    user?.type === 'User' && user.login === owner && user.id === account.id &&
    event.sender?.type === 'User' && event.sender.login === owner && event.sender.id === account.id &&
    event.action === 'created' && event.comment.body === '/tiber review' &&
    Boolean(event.issue?.pull_request) && Number.isSafeInteger(event.issue.number) && event.issue.number > 0;
}

function eligible(pr, number) {
  return pr.number === number && pr.state === 'open' && pr.draft === false &&
    pr.base?.repo?.full_name === repo && pr.head?.repo?.full_name === repo &&
    pr.base.ref === 'main' && sha.test(pr.base.sha) && sha.test(pr.head.sha) &&
    Number.isInteger(pr.changed_files) && pr.changed_files > 0 && pr.changed_files <= limits.files;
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

export async function makeReceipt(event, read) {
  if (!ownerComment(event)) return held('Ineligible request.');
  const number = event.issue.number;
  const path = '/repos/' + repo + '/pulls/' + number;
  const pr = await read(path);
  if (!eligible(pr, number)) return held('PR is outside the study pilot.');
  // The bound is smaller than one REST page. Mismatched counts hold for manual review.
  const files = await read(path + '/files?per_page=100');
  if (!Array.isArray(files) || files.length !== pr.changed_files) return held('Incomplete file inventory.');
  const paths = files.map(file => file.filename);
  const studies = paths.map(name => typeof name === 'string' && studyPath.exec(name)?.[1]);
  if (studies.some(study => !study) || new Set(studies).size !== 1 ||
      new Set(paths).size !== paths.length) return held('Paths fall outside one study directory.');
  if (!files.every(completePatch) ||
      files.reduce((total, file) => total + file.additions + file.deletions, 0) > limits.changedLines)
    return held('Incomplete, unsupported or oversized change.');
  const latest = await read(path);
  if (!eligible(latest, number) || latest.head.sha !== pr.head.sha ||
      latest.base.sha !== pr.base.sha || latest.changed_files !== pr.changed_files)
    return held('The PR changed while gathering evidence. Request review again.');
  const base = pr.base.sha, head = pr.head.sha;
  const key = createHash('sha256').update([policy, repo, number, base, head].join('\n')).digest('hex');
  return {status: 'queued', key, pr: number, base, head, paths: paths.sort(), policy, invokedModel: null, modelCalls: 0};
}

export function renderReceipt(receipt) {
  if (receipt.status === 'held') return '## TIBER review held\n\n' + receipt.reason + '\n';
  return [
    '## TIBER study review request',
    '',
    'The study is queued for an independent source review. Model calls in this job: 0.',
    '',
    '- PR: #' + receipt.pr,
    '- Base: `' + receipt.base + '`',
    '- Head: `' + receipt.head + '`',
    '- Review key: `' + receipt.key + '`',
    '- Policy: `' + receipt.policy + '`',
    '', '### Files', '', ...receipt.paths.map(path => '- `' + path + '`'),
    '', '### Reviewer handoff', '',
    'Read the study as evidence. Open the cited sources and recompute the key counts and denominators. ' +
      'Check time windows, provider attribution, competing explanations and the proposed follow-up. ' +
      'Report each material finding with its study line, source and smallest correction. ' +
      'Identify evidence you could not inspect. Record the reviewed head SHA and check it again before publishing.',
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
