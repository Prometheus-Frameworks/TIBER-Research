# Review a football study on GitHub

On an open, ready-for-review PR in TIBER-Research, the repository owner can issue two separate conversation comments:

    /tiber review

    @codex review

The first command prepares an evidence review of a study. The second requests the repository's usual Codex review. The study author can finish after opening the PR.

## Reading a receipt

Once the workflow is on the default branch, open **Actions → TIBER research review** and select the run for the comment. The job summary identifies the PR base, head, eligible study files and reviewer questions, or gives the reason the request was held. The job has read access and runs the adapter from the default branch. Its only output is the summary. A queued receipt means the source review is pending.

The pilot handles small Markdown study PRs under `docs/studies/<study>/`. Keep unrelated changes on another PR. A change to the reviewed head or base calls for a fresh request. A second request for the same commit pair yields the same review key.

## Completing the evidence review

An independent reader opens the files at the recorded head, follows the cited primary sources and recomputes the claim most likely to change the conclusion. For a football study, inspect the opportunity denominator, scoring or personnel context, provider disagreements and the next observable test. Record source links, arithmetic, any correction and remaining uncertainty. Recheck the base and head before posting one signed or attributed findings comment. A run summary, a model name or a passing test is insufficient evidence of a completed review.

For the Harrison Wallace III pilot the independent reader is a separately configured ChatGPT GitHub event task. It can consume the same versioned adapter using read-only GitHub data. Other PRs require a reader to pick up their receipt. This setup lives in Research and does not require a provider key or a change to TIBER-Harness.

Run the adapter tests locally with `node --test tools/research-review/review.test.mjs`.
