import assert from 'node:assert/strict';
import test from 'node:test';
import { makeReceipt, renderReceipt } from './review.mjs';

const owner = { id: 219862193, login: 'Prometheus-Frameworks', type: 'User' };
const repo = { full_name: owner.login + '/TIBER-Research', owner };
const prNumber = 42;
const prPath = '/repos/' + repo.full_name + '/pulls/' + prNumber;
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
    number: prNumber, state: 'open', draft: false, changed_files: 1,
    base: { sha: 'a'.repeat(40), ref: 'main', repo: { full_name: repo.full_name } },
    head: { sha: 'b'.repeat(40), ref: 'neon/study', repo: { full_name: repo.full_name } },
  };
  const files = [{
    filename, status: 'added', additions: 2, deletions: 0,
    patch: '@@ -0,0 +1,2 @@\n+# Study\n+Evidence to verify.',
  }];
  return { event, pr, files };
}

async function run({ event, pr, files }, lastPr = pr) {
  const requests = [];
  let prReads = 0;
  const receipt = await makeReceipt(event, async (path) => {
    requests.push(path);
    if (path === prPath) return structuredClone(++prReads === 1 ? pr : lastPr);
    assert.equal(path, prPath + '/files?per_page=100');
    return structuredClone(files);
  });
  return { receipt, requests };
}

test('a complete same-repo study queues a pinned handoff', async () => {
  const data = setup();
  const { receipt, requests } = await run(data);
  assert.equal(receipt.status, 'queued');
  assert.equal(receipt.invokedModel, null);
  assert.equal(receipt.base, data.pr.base.sha);
  assert.equal(receipt.head, data.pr.head.sha);
  assert.equal(receipt.pr, prNumber);
  assert.deepEqual(receipt.paths, [filename]);
  assert.deepEqual(requests, [prPath, prPath + '/files?per_page=100', prPath]);
  const summary = renderReceipt(receipt);
  assert.ok(summary.includes(receipt.head));
  assert.ok(summary.includes(filename));
  assert.ok(!summary.includes('Evidence to verify.'));
});

test('a modified study can span multiple hunks with context lines', async () => {
  const data = setup();
  data.files[0] = {
    filename, status: 'modified', additions: 2, deletions: 1,
    patch: '@@ -1,2 +1,2 @@\n # Study\n-Old claim\n+New claim\n@@ -12 +12,2 @@\n Closing paragraph\n+Source\n\\ No newline at end of file',
  };
  assert.equal((await run(data)).receipt.status, 'queued');
});

for (const [label, change] of [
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
    assert.equal((await run(data)).receipt.status, 'held');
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
  test(label + ' cannot queue a review', async () => {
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
  assert.equal((await run(data)).receipt.key, first.key);
  data.pr.head.sha = 'c'.repeat(40);
  assert.notEqual((await run(data)).receipt.key, first.key);
});
