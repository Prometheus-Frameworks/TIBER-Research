# Review a football study on GitHub

On an open, ready-for-review PR in TIBER-Research, the repository owner can issue two separate conversation comments:

    /tiber review

    @codex review

The first command prepares an evidence review of a study. The second requests the repository's usual Codex review. The study author can finish after opening the PR.

## Reading a receipt

Once the workflow lands on the default branch, post a **fresh** command on a ready study PR. Earlier comments are not replayed. Open **Actions → TIBER research review** and match the command link in the job summary to your comment. The job runs default-branch code with read permissions. It writes a summary there; it does not post to the PR, call a provider, assign a reader, or approve a merge.

The pilot accepts added or modified Markdown files in one `docs/studies/<study>/` directory, up to 20 files and 1,200 changed lines. The adapter reads the base and head **when the job runs**; the comment itself does not pin them. It compares those immutable commits, checks the changed-file and line totals against PR metadata, and verifies each eligible file is a regular blob in the head tree. The receipt identifies the revision a reader can review. A held receipt or failed run does not accept a study for review.

If either commit differs from what you meant to review, or changes after intake, issue a fresh command. Two commands for the same commit pair under the same policy have the same review key but different command links.

## Completing the evidence review

An independent reader opens the files at the recorded head, follows the cited primary sources and recomputes the claim most likely to change the conclusion. For a football study, inspect the opportunity denominator, scoring or personnel context, provider disagreements and the next observable test. Record source links, arithmetic, any correction and remaining uncertainty. Recheck the base and head before posting one signed or attributed findings comment. A run summary, a model name or a passing test is insufficient evidence of a completed review.

The [Wallace study](https://github.com/Prometheus-Frameworks/TIBER-Research/pull/163#issuecomment-7137736456) exercised an earlier version of the adapter outside Actions. [Research #164](https://github.com/Prometheus-Frameworks/TIBER-Research/issues/164) records the independent reader's source checks. That exercise did not test delivery of a GitHub comment event. For the first live pilot, use a dedicated Research study PR, post one fresh command, and verify that its Actions summary links that command and names the expected base, head, and files. Arrange independent reader pickup separately.

Run the adapter tests locally with `node --test tools/research-review/review.test.mjs`.
