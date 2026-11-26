import assert from 'node:assert/strict';
import test from 'node:test';
import { makeReceipt, renderReceipt } from './review.mjs';

const owner = { id: 219862193, login: 'Prometheus-Frameworks', type: 'User' };
const repo = { full_name: owner.login + '/TIBER-Research', owner };
const prNumber = 42;
const api = '/repos/' + repo.full_name;
const prPath = api + '/pulls/' + prNumber;
const root = '1'.repeat(40), docs = '2'.repeat(40), studies = '3'.repeat(40), study = '4'.repeat(40);
const blob = '5'.repeat(40);
const comparePath = pr => api + '/compare/' + pr.base.sha + '...' + pr.head.sha + '?per_page=1&page=1';
const filename = 'docs/studies/test-study/README.md';

function setup() {
  const event = {
    action: 'created',
    repository: structuredClone(repo),
    sender: { ...owner },
    comment: { id: 201, body: '/tiber review', user: { ...owner } },
    issue: { number: prNumber, pull_request: { url: 'https://api.github.com' + prPath } },
  };
  const pr = {
    number: prNumber, state: 'open', draft: false, changed_files: 1, additions: 2, deletions: 0,
    base: { sha: 'a'.repeat(40), ref: 'main', repo: { full_name: repo.full_name } },
    head: { sha: 'b'.repeat(40), ref: 'neon/study', repo: { full_name: repo.full_name } },
  };
  const files = [{
    filename, sha: blob, status: 'added', additions: 2, deletions: 0,
    patch: '@@ -0,0 +1,2 @@\n+# Study\n+Evidence to verify.',
  }];
  const comparison = {base_commit: {sha: pr.base.sha}, merge_base_commit: {sha: '9'.repeat(40)}, files};
  const tree = (sha, entries) => ({sha, tree: entries, truncated: false});
  const dir = (path, sha) => ({path, sha, mode: '040000', type: 'tree'});
  const trees = {
    [root]: tree(root, [dir('docs', docs)]),
    [docs]: tree(docs, [dir('studies', studies)]),
    [studies]: tree(studies, [dir('test-study', study)]),
    [study]: tree(study, [{path: 'README.md', sha: blob, mode: '100644', type: 'blob'}]),
  };
  const commit = {sha: pr.head.sha, tree: {sha: root}};
  return {event, pr, files, comparison, commit, trees};
}

async function run({ event, pr, comparison, commit, trees }, lastPr = pr) {
  const requests = [];
  let prReads = 0;
  const receipt = await makeReceipt(event, async (path) => {
    requests.push(path);
    if (path === prPath) return structuredClone(++prReads === 1 ? pr : lastPr);
    if (path === comparePath(pr)) return structuredClone(comparison);
    if (path === api + '/git/commits/' + pr.head.sha) return structuredClone(commit);
    const prefix = api + '/git/trees/';
    assert.ok(path.startsWith(prefix) && Object.hasOwn(trees, path.slice(prefix.length)), 'unexpected request ' + path);
    return structuredClone(trees[path.slice(prefix.length)]);
  });
  return { receipt, requests };
}

test('a complete same-repo study yields a pinned handoff for reader pickup', async () => {
  const data = setup();
  const { receipt, requests } = await run(data);
  assert.equal(receipt.status, 'accepted');
  assert.equal(receipt.invokedModel, null);
  assert.equal(receipt.base, data.pr.base.sha);
  assert.equal(receipt.head, data.pr.head.sha);
  assert.equal(receipt.pr, prNumber);
  assert.deepEqual(receipt.paths, [filename]);
  assert.deepEqual(receipt.blobs, [{path: filename, sha: blob, mode: '100644'}]);
  assert.equal(receipt.mergeBase, data.comparison.merge_base_commit.sha);
  assert.equal(receipt.tree, root);
  assert.equal(receipt.modelCalls, 0);
  assert.deepEqual(requests, [prPath, comparePath(data.pr), api + '/git/commits/' + data.pr.head.sha,
    ...[root, docs, studies, study].map(id => api + '/git/trees/' + id), prPath]);
  const summary = renderReceipt(receipt);
  assert.ok(summary.includes(receipt.head));
  assert.ok(summary.includes(filename));
  assert.match(summary, /reader must pick up/i);
  assert.match(summary, /did not dispatch a reviewer or call a model/);
  assert.match(summary, /recheck both the base and head/i);
  assert.ok(summary.includes('#issuecomment-201'));
  assert.ok(!summary.includes('Evidence to verify.'));
});

test('a modified study can span multiple hunks with context lines', async () => {
  const data = setup();
  data.files[0] = {
    filename, sha: blob, status: 'modified', additions: 2, deletions: 1,
    patch: '@@ -1,2 +1,2 @@\n # Study\n-Old claim\n+New claim\n@@ -12 +12,2 @@\n Closing paragraph\n+Source\n\\ No newline at end of file',
  };
  data.pr.deletions = 1;
  assert.equal((await run(data)).receipt.status, 'accepted');
});

for (const [label, change] of [
  ['missing comment ID', e => { delete e.comment.id; }],
  ['foreign account', e => { e.comment.user.login = e.sender.login = 'other-human'; }],
  ['foreign repository', e => { e.repository.full_name = 'other/TIBER-Research'; }],
  ['edited comment', e => { e.action = 'edited'; }],
  ['extra command text', e => { e.comment.body += '\n@codex review'; }],
  ['ordinary issue', e => { delete e.issue.pull_request; }],
  ['bot', e => { e.sender.type = e.comment.user.type = 'Bot'; }],
]) {
  test(label + ' issues no API request', async () => {
    const data = setup();
    change(data.event);
    const { receipt, requests } = await run(data);
    assert.equal(receipt.status, 'held');
    assert.deepEqual(requests, []);
  });
}

for (const [label, change] of [
  ['draft', p => { p.draft = true; }],
  ['closed', p => { p.state = 'closed'; }],
  ['fork', p => { p.head.repo.full_name = 'other/TIBER-Research'; }],
  ['other target branch', p => { p.base.ref = 'experiment'; }],
]) {
  test(label + ' PR is held', async () => {
    const data = setup();
    change(data.pr);
    const {receipt} = await run(data);
    assert.equal(receipt.status, 'held');
    assert.ok(renderReceipt(receipt).includes('#issuecomment-201'));
  });
}

for (const [label, change] of [
  ['missing patch', files => { delete files[0].patch; }],
  ['truncated patch', files => { files[0].patch = '@@ -0,0 +1,2 @@\n+# Study'; }],
  ['truncated context despite complete additions', files => {
    files[0].status = 'modified';
    files[0].patch = '@@ -1,2 +1,4 @@\n First line\n+First addition\n+Second addition';
  }],
  ['new hunk before previous context is complete', files => {
    files[0].status = 'modified';
    files[0].patch = '@@ -1,2 +1,3 @@\n First line\n+First addition\n@@ -10 +11,2 @@\n Another line\n+Second addition';
  }],
  ['mixed paths', files => { files.push({ ...files[0], filename: 'src/other.mjs' }); }],
  ['renamed file', files => { files[0].status = 'renamed'; }],
  ['duplicate file', files => { files.push({ ...files[0] }); }],
]) {
  test(label + ' holds the intake', async () => {
    const data = setup();
    change(data.files);
    data.pr.changed_files = data.files.length;
    assert.equal((await run(data)).receipt.status, 'held');
  });
}

test('file inventory must account for GitHub’s entire changed_files count', async () => {
  const data = setup();
  data.pr.changed_files = 2;
  assert.equal((await run(data)).receipt.status, 'held');
});

test('a push while files are being read holds the receipt', async () => {
  const data = setup();
  const next = structuredClone(data.pr);
  next.head.sha = 'c'.repeat(40);
  assert.equal((await run(data, next)).receipt.status, 'held');
});

test('a changed base commit also holds the receipt', async () => {
  const data = setup();
  const next = structuredClone(data.pr);
  next.base.sha = 'd'.repeat(40);
  assert.equal((await run(data, next)).receipt.status, 'held');
});

test('separate comments on one revision yield the same key; a new head changes it', async () => {
  const data = setup();
  const first = (await run(data)).receipt;
  assert.ok(first.key);
  data.event.comment.id++;
  const second = (await run(data)).receipt;
  assert.equal(second.key, first.key);
  assert.notEqual(second.commentId, first.commentId);
  data.pr.head.sha = data.commit.sha = 'c'.repeat(40);
  assert.notEqual((await run(data)).receipt.key, first.key);
});

for (const [label, change] of [
  ['comparison for another base', d => { d.comparison.base_commit.sha = '6'.repeat(40); }],
  ['missing comparison merge base', d => { delete d.comparison.merge_base_commit; }],
  ['mismatched additions', d => { d.pr.additions++; }],
  ['mismatched deletions', d => { d.pr.deletions++; }],
  ['another commit object', d => { d.commit.sha = '6'.repeat(40); }],
  ['truncated subtree', d => { d.trees[docs].truncated = true; }],
  ['another tree object', d => { d.trees[study].sha = '6'.repeat(40); }],
  ['missing expected directory', d => { d.trees[docs].tree = []; }],
  ['absent path at head', d => { d.trees[study].tree = []; }],
  ['non-regular file', d => { d.trees[study].tree[0].mode = '120000'; }],
  ['blob inconsistent with comparison', d => { d.files[0].sha = '6'.repeat(40); }],
]) {
  test(label + ' holds the request with its command and observed revisions', async () => {
    const data = setup();
    change(data);
    const {receipt} = await run(data);
    assert.equal(receipt.status, 'held');
    assert.equal(receipt.base, data.pr.base.sha);
    assert.equal(receipt.head, data.pr.head.sha);
    assert.ok(renderReceipt(receipt).includes('#issuecomment-201'));
  });
}

test('two regular Markdown files in one study share one tree walk and preserve their blob identities', async () => {
  const data = setup();
  data.files.push({...data.files[0], filename: filename.replace('README', 'Archive'), sha: '6'.repeat(40)});
  data.trees[study].tree.push({path: 'Archive.md', type: 'blob', mode: '100755', sha: '6'.repeat(40)});
  data.pr.changed_files++;
  data.pr.additions += 2;
  const {receipt} = await run(data);
  assert.equal(receipt.status, 'accepted');
  assert.deepEqual(receipt.blobs.map(b => [b.path, b.mode]), [
    ['docs/studies/test-study/Archive.md', '100755'], [filename, '100644']
  ]);
});

test('line totals that change before the final snapshot hold even on the same pair', async () => {
  const data = setup();
  const {receipt} = await run(data, {...data.pr, additions: 1, deletions: 1});
  assert.equal(receipt.status, 'held');
});
