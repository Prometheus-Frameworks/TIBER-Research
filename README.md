# TIBER Research

> **[TIBER Now — what works, what we’re building, and what’s still conceptual](https://github.com/Prometheus-Frameworks/TIBER-Fantasy/blob/main/docs/TIBER_NOW.md)**

TIBER Research is an open research notebook for football and the agents, models,
and methods used to investigate it. People and their agents ask questions,
compare explanations, retain evidence, and revisit their conclusions as new
information arrives. This repository gives that work a shared, inspectable record.

It contains player and game studies, research-method proposals, capability
evaluations, and an offline toolchain for preserving governed research records.
These have different evidence and review states. Start with the subject you want
to understand, then read the linked record's scope, cutoff, findings, and limits.

**[Browse 2026 football research by week, team, or player](docs/football/2026/README.md)**

**[Who gets to make the fifth chart?](docs/essays/the-fifth-chart.md)** is a personal
essay by Joe on curiosity, access to AI and who gets to shape the next study.

## Explore the research

| Area | Main question | Where to start |
| --- | --- | --- |
| **Agentic research** | How can people and agents investigate, coordinate, remember, and review well? | [Research methods, agent entry, collaboration, and durable evidence](docs/README.md#agentic-research) |
| **Model capabilities and testing** | What can a model or tool demonstrate under specified inputs and evaluation conditions? | [Agent evaluations, football models, simulations, and capability checks](docs/README.md#model-capabilities-and-testing) |
| **Football research** | What is happening with a player, team, or matchup, and what could explain it? | [Player studies, receiving structures, game previews, and fantasy opportunity](docs/README.md#football-research) |

These areas describe the **subject of the question**. A football study written
with an agent belongs in football research; a study of that agent's research
method belongs in agentic research. Mixed work can be linked from more than one
area while keeping one source record.

The [documentation guide](docs/README.md) maps existing files and selected
issue-based investigations into these areas. It also explains
[how to classify new work](docs/README.md#adding-and-classifying-work) and where
to find the [shared infrastructure](docs/README.md#shared-infrastructure).
The [issue list](https://github.com/Prometheus-Frameworks/TIBER-Research/issues)
holds the broader investigation history and dated updates.

## Fantasy Points Data citations

Fantasy Points' permission names no player or study, so TIBER can use Fantasy
Points Data in research on any player under the conditions in the
[TIBER-Ops runbook](https://github.com/Prometheus-Frameworks/TIBER-Ops/blob/main/runbooks/fantasy-points-data-suite.md).
Joe chooses which observations to download and share.

Leads and hypotheses from private research can be posted in TIBER's own words,
with a note that they started from Fantasy Points charting. They need no
citation notice. Any Fantasy Points measurement, ranking or comparison counts as
a cited figure, even without a number, and follows the rules below. Screenshots,
exports and session notes stay private.

Joe reviews every public post that mentions Fantasy Points, lead or citation,
before it goes up. Each one ends with the line **Reviewed by Joe**.

Fantasy Points permits Joe to cite a few individual data points per post in public
GitHub research discussions. Joe writes or reviews each citation and credits
[Fantasy Points Data](https://www.fantasypoints.com/) with a link. Each post
carrying a citation must say that the cited charting remains the property of
Fantasy Points and is excluded from this repository's [MIT license](LICENSE).

The permission covers occasional citations. Tables, week-by-week series, full
player or team splits, and bulk agent posting fall outside its scope. Joe will
remove a citation if Fantasy Points asks. Publishing their figures in a committed
study file or standalone article requires separate written permission from Fantasy Points.

## License

The [MIT license](LICENSE) covers TIBER's own code and writing. Data and
charting from others, including Fantasy Points Data cited in issues, PRs or
study files, remain their owners' property and are not licensed here.

## Current entry points

Navigation snapshot: **November 1, 2026**. Follow each linked record and its
amendments for the latest status.

| Work | What the linked material establishes |
| --- | --- |
| [Travis Hunter receiving study](https://github.com/Prometheus-Frameworks/TIBER-Research/issues/45) and [Cardinals–Cowboys preview](https://github.com/Prometheus-Frameworks/TIBER-Research/issues/71) | Football investigations with bounded questions and dated evidence. Read each record's own findings, gaps, and review history. |
| [MHJ career study](docs/studies/mhj-career-2026w4/README.md) | A retained manual study with source records, reproducible calculations, and explicit qualification limits. |
| [Experimental matchup-preview method](.agents/skills/tiber-matchup-preview/SKILL.md) | A repository-local research skill on `main`, with question selection, evidence cards, and an [evaluation procedure](.agents/skills/tiber-matchup-preview/references/evaluation.md). Its method and forecasting quality require separate assessment. |
| [Shared article format](docs/research-articles/README.md) and [game-study closeout](docs/game-studies/README.md) | Templates and bounded pilot infrastructure on `main` through merged [PR #74](https://github.com/Prometheus-Frameworks/TIBER-Research/pull/74). Infrastructure availability does not establish completed postgame work or downstream acceptance. |
| [Prepared-article collection](docs/research-articles/prepared/README.md) and [preparation handoff #76](https://github.com/Prometheus-Frameworks/TIBER-Research/issues/76#issuecomment-6548640801) | The finite preparation accounts for 53 source issues, 60 public-safe articles and 114 separate editions now on `main`. These are historical format-preparation copies; follow their origin links for later research and distinguish format review from substantive acceptance. |
| [Universe D design, PR #51](https://github.com/Prometheus-Frameworks/TIBER-Research/pull/51), and [implementation, PR #53](https://github.com/Prometheus-Frameworks/TIBER-Research/pull/53) | The design and isolated [synthetic target-allocation runner](experiments/universe-d/001-target-allocation/README.md) are on `main`: #53 merged into #51's branch, then #51 merged into `main`. Implementation checks are separate from final evaluation, NFL realism and predictive validity. |

A research area is a browsing category. Record type, evidence support, independent
review, software availability, and downstream acceptance each answer a different
question. A merged document or passing software test alone does not establish a
football conclusion or authorize its use elsewhere.

## Shared research infrastructure

The offline toolchain stores and validates immutable job inputs, append-oriented
attempt state, structured candidate findings, reviews, and terminal seals. Its
Stage 0 contracts, activation preflights, and Research Gateway support a separate
governed lifecycle. Ordinary issue-based investigations are manual research
records unless separately admitted to that lifecycle.

For local usage, open the [Research Gateway guide](docs/gateway/research-gateway-v0.md)
or expand the [technical reference](#technical-reference) below. The Gateway
checks proposals and reads custody state; external agents and operators perform
the research. The offline tools do not themselves call providers, browse,
schedule investigations, or change downstream TIBER artifacts.

The governing architecture is
[`TIBER-Harness/docs/design/tiber-researcher-v0.md`](https://github.com/Prometheus-Frameworks/TIBER-Harness/blob/eac4b0968ff4645582743421fc8bb2f6a1c2aa8b/docs/design/tiber-researcher-v0.md).
Stage 0 authority is recorded in
[`TIBER-Ops#53`](https://github.com/Prometheus-Frameworks/TIBER-Ops/issues/53).
Stage 1 preflight authority is recorded in
[`TIBER-Ops#54`](https://github.com/Prometheus-Frameworks/TIBER-Ops/issues/54).

## 2026 draft-value pilot preparation

[Draft-value pilot readiness and public Week 1 accounting](docs/preparation/draft-value-2026-v0/README.md)
continues [Research #37](https://github.com/Prometheus-Frameworks/TIBER-Research/issues/37)
and the [Strategy #12 field-note bridge](https://github.com/Prometheus-Frameworks/TIBER-Strategy/issues/12).
It is a manual, partial descriptive candidate, not a governed Research run or
an accepted Weeks 1-5 draft-value study. Exact FFC market rows and private
evidence are excluded from this public packet.

## Boundary

- **TIBER-Ops owns authority:** activation, amendment, cancellation, promotion,
  revocation, and supersession.
- **TIBER Research owns custody:** exact contracts, admitted inputs, evidence
  lineage, attempt state, candidate packets, reviews, and seals.
- **Executors and reviewers are roles:** Codex, Claude Code, local models, or
  future providers may fill a declared role but own neither custody nor authority.
- **TIBER-Harness remains separate:** it may later evaluate synthetic conformance
  under separate authority; it does not own live research.
- **Consumers pull:** no Research artifact grants Strategy, Forecast, product,
  publication, merge, or real-world action authority.

## Weekly DFS notebook

[Weekly DFS research arena](docs/weekly-dfs/codex/README.md) preserves
operator-requested hypothetical lineups, independent and collaborative drafts,
dated evidence, pregame freezes, research journals and later results across
Weeks 6–10. Historical records retain their original cutoffs, missing stages
and corrections. These are manual conversational research notes, not activated
or sealed governed Research runs; publication does not enter a real contest.

## Technical reference

<details>
<summary>Expand protocols, local commands, custody rules, and activation requirements</summary>

The following sections document the offline toolchain, its synthetic fixture,
specific preflight candidates, and related research interfaces. Statements about
an inactive fixture or a blocked candidate apply to that named scope; the
repository also contains the manual football investigations linked above.

## Universe D research design

[`docs/universe-d/`](docs/universe-d/README.md) retains the original design for a
controlled synthetic football research track connected to Universe C. Experiment
001 specifies a route/coverage target-allocation recovery test. The isolated
[runner](experiments/universe-d/001-target-allocation/README.md) is also on `main`;
its [validation receipt](experiments/universe-d/001-target-allocation/VALIDATION.md)
records implementation checks and their limits. The design packet retains its
original design-only scope. Neither implementation availability nor those checks
establish a completed final evaluation, NFL realism, governed Research activation
or production integration.

## Stage 0 surface

```text
schemas/v0/                         JSON Schema 2020-12 contracts
src/                                offline deterministic tools
fixtures/synthetic-complete/        fictional end-to-end fixture
preflight/                           hash-bound live-pilot activation candidates
test/                               positive and adversarial tests
```

The synthetic fixture is deliberately non-football-authoritative. Its entities and
observations are invented only to exercise the protocol.

## Experimental matchup-preview skill

[`tiber-matchup-preview`](.agents/skills/tiber-matchup-preview/SKILL.md) is a
repository-local, experimental method for researching an NFL team matchup. It
provides a question-selection log, evidence and preview templates, source and
metric checks, and a small evaluation procedure. Codex can discover repository
skills under `.agents/skills/`; another compatible agent can read the skill file
and its linked references directly.

The skill is not an installed personal skill, a governed Research attempt, or an
activation of the researcher. It does not itself publish issues, schedule work,
change a model or service, or authorize a roster action. A preview created with
it is a manual research record unless separately admitted under the Research
authority and lifecycle described below.

## Game-study closeout pilot

The [shared article format](docs/research-articles/README.md) and templates are on
`main` through merged [PR #74](https://github.com/Prometheus-Frameworks/TIBER-Research/pull/74).
The [prepared collection](docs/research-articles/prepared/README.md) preserves the
finite existing-record preparation and separate editions; formatting does not
upgrade evidence, review, ownership or downstream authority.

The [game-study notebook](docs/game-studies/README.md) connects bounded manual
research issues to preserved pregame records, postgame assessments and reviewed
closeout PRs. Its machine-readable registry starts with Cardinals at Cowboys,
2026 Week 8. Completion, question-level evidential support and downstream admission
remain separate; these records grant no activation or promotion authority.

## Agent entry (draft)

`docs/agent-entry/` holds a separate, run-independent surface: one public,
provider-neutral document an operator can hand to any capable external agent that
has never seen TIBER, and the `agent-thesis-proposal/v0` contract that agent
returns. It turns an informal operator take into an inspectable structure while
keeping Shared Reality, external evidence, agent inference, agent recall, and the
operator's own position distinct — including whether the operator asserted the
take at all, or was merely exploring it.

```text
docs/agent-entry/                    the public entry protocol and pilot procedure
docs/contracts/agent-thesis-proposal-v0.md   contract decisions and contamination register
schemas/v0/agent-thesis-proposal.schema.json the proposal contract
fixtures/agent-entry/                validating contract and football-first examples
```

An agent proposal is pre-freeze and authority-inert: `freeze_state` is always
`not_frozen`, evidence is always `promotable: false`, and freezing requires the
operator. It is deliberately smaller than the `CausalThesisLineageV0` primitive
sketched in [`#9`](https://github.com/Prometheus-Frameworks/TIBER-Research/issues/9),
which does not exist yet. Validate a returned proposal with
`npm run cli -- agent-entry . <path>`. The surface is a draft: not adopted, not
activated, and it runs no pilot.

## Research Gateway v0 (intake/read scaffold)

The bounded Research Gateway v0 gives an operator three local, provider-neutral
entry points over the existing contracts:

```bash
npm run cli -- gateway:intake . <proposal-relative-path>
npm run cli -- gateway:status . <run-id> <attempt-id>
npm run cli -- gateway:packet . <run-id> <attempt-id>
```

The default output is concise Markdown intended for an operator or a connected
agent. Add `--format=json` after the positional arguments for the full
structured gateway report. Intake accepts one ordinary proposal file of at most
1 MiB whose opened identity and canonical path revalidate inside the workspace,
checks an external agent's `agent-thesis-proposal/v0` for
schema and cross-field consistency, and renders its declarations. Passing that
check does not authenticate the provider or operator, retrieve a source, compare
source bytes, or establish empirical truth. It neither confirms the
interpretation nor creates a full preregistration. Default Markdown applies
presentation-only neutralization and redaction; explicit JSON retains the
structured audit values and can contain sensitive untrusted prose. Status and
packet access are deterministic reads of one exact repository run and attempt.
Invalid custody fails closed: the gateway withholds the packet, suppresses
inferred actions, and does not repeat positive review or lifecycle labels from
inconsistent bytes.

This is an access scaffold, not an autonomous researcher. It performs no model
call, browsing, source acquisition, durable or canonical persistence,
activation, execution, review, seal, promotion, publication, or downstream
write. A conversational agent can prepare the intake object and explain the
returned view; the existing Research validator remains the source of truth for
custody state. See
[`docs/gateway/research-gateway-v0.md`](docs/gateway/research-gateway-v0.md) for
the capability boundary and documented Tunsil/Allen lifecycle cases.

The checked-in examples can be inspected directly:

```bash
npm run cli -- gateway:intake . fixtures/agent-entry/example-football-minimal.json
npm run cli -- gateway:status . tunsil-absence-shock-v0 attempt-001
npm run cli -- gateway:packet . tunsil-absence-shock-v0 attempt-001
```

The repository pins ordinary source text to LF and marks retained/governed
artifact trees as non-text so Git preserves their committed bytes exactly. This
makes the same status and packet reads work when a Windows user has
`core.autocrlf=true`. A clone made before those attributes existed can fail
closed with `gateway.snapshot_noncanonical`; re-clone after updating rather than
normalizing retained artifacts in place.

When Windows PowerShell pipes a native program's UTF-8 JSON into
`ConvertFrom-Json`, its console output encoding must also be UTF-8. Set that
display boundary before extracting the explicit packet audit body:

```powershell
npm run build --silent
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
node dist/src/cli.js gateway:packet . <run-id> <attempt-id> --format=json |
  ConvertFrom-Json |
  ForEach-Object { $_.body.markdown }
```

This setting affects terminal decoding only. It does not rewrite retained
artifacts or change Gateway validation, custody, or authority.

## Identity model

| Identity | Meaning | Change rule |
|---|---|---|
| `job_id` | Durable bounded question | New question gets a new ID |
| `job_version` | Immutable job specification | Material contract change creates a successor version |
| `run_id` | One activation against frozen inputs, cutoff, authority, and budget | Any change to those pins creates a new run |
| `attempt_id` | One frozen executor submission | Review rework with unchanged run inputs creates a successor attempt |

An attempt ledger is single-writer at append time and hash-chained. A cold
resume may change `actor_session_ref` only immediately after a checkpoint;
session identifiers record attribution but do not replace exclusive write
authority. The ledger freezes when `submission.json` is created. A reviewer
writes only `review.json`; any candidate repair creates another attempt. Every
terminal attempt receives `seal.json`. Promotion is always external to the
sealed run.

## Digest rules

Stage 0 pins two procedures:

- `tiber-raw-sha256-v1`: hash the exact file bytes and identify them as
  `sha256:<lowercase-hex>`. YAML, Markdown, JSONL, and retained source content use
  this procedure.
- `tiber-canonical-json-v1`: accept only JSON values; recursively sort object keys
  in ascending UTF-16 code-unit order; preserve array order; serialize primitives
  with ECMAScript `JSON.stringify`; normalize negative zero to `0`; reject
  non-finite numbers, sparse arrays, `undefined`, non-plain objects, and cycles;
  encode the result as UTF-8; then hash it with SHA-256.
- `tiber-json-file-v1`: governed JSON files recursively sort object keys by the
  same UTF-16 ordering, preserve array order, serialize with
  `JSON.stringify(value, null, 2)`, and end with exactly one LF. Canonical hashes
  bind JSON meaning; this required file form makes whitespace and member-order
  rewrites fail validation too.

The procedure is intentionally named rather than described as generic
“canonical JSON.” Changing it requires a new version.

## Commands

Requires Node.js 20 or newer.

```bash
npm ci
npm run typecheck
npm test
npm run fixture:check
npm run preflight:check
npm run agent-entry:check
```

The CLI also exposes the individual offline operations:

```bash
npm run cli -- start <workspace> <run-id> <attempt-id> <metadata-relative-path>
npm run cli -- preflight <workspace> <manifest-relative-path> [--require-ready]
npm run cli -- render <workspace> <run-id> <attempt-id>
npm run cli -- submit <workspace> <run-id> <attempt-id> <metadata-relative-path>
npm run cli -- review <workspace> <run-id> <attempt-id> <metadata-relative-path>
npm run cli -- seal <workspace> <run-id> <attempt-id> <metadata-relative-path>
npm run cli -- validate <workspace> <run-id> <attempt-id> --phase=sealed --require-end-to-end
npm run cli -- resume <workspace> <run-id> <attempt-id>
npm run cli -- agent-entry <workspace> <proposal-relative-path>
npm run cli -- gateway:intake <workspace> <proposal-relative-path> [--format=markdown|json]
npm run cli -- gateway:status <workspace> <run-id> <attempt-id> [--format=markdown|json]
npm run cli -- gateway:packet <workspace> <run-id> <attempt-id> [--format=markdown|json]
```

`agent-entry` validates an `agent-thesis-proposal/v0` object returned by an
external agent: schema conformance, reference integrity, an acyclic causal graph,
and the anti-fabrication couplings (an assessed element must cite evidence; Shared
Reality evidence requires a declared live TIBER tool, a locator, and a retrieval
path; the agent's own recall can never be verified or be the sole support for an
assessment; `operator_belief` requires the operator to have actually asserted the
take, so belief attribution fails closed; and a quote digest is permitted only
where byte identity with the operator's source was genuinely established). It
reads the proposal with `readJson` rather than
`readNormalizedJson`: agent output arrives from an arbitrary provider, so its byte
form is not governed and only its meaning is checked.

`fixture:build` verifies the existing synthetic ledger and deterministically
creates or verifies its rendered packet, submission, independent review
receipt, seal, and run-event bindings. It uses fixed fixture metadata; it
performs no network or model call.

`preflight` validates a normalized Stage 1 manifest, every recursively referenced
artifact, exact digest modes, package completeness, privacy ceiling, candidate-run
identity, the full Stage 0 job/input/authority schemas, source and governed-artifact
receipt coverage, cutoff chronology, network policy versus observed enforcement,
and fixed provider-neutral actor-session reservations. A valid preflight may still
report `activation_ready: false`; that means its blocked or operator-input-required
disposition is honest and internally consistent. Add `--require-ready` when the
command is being used as an activation gate. That gate injects the runner's
canonical UTC time, rejects preflights prepared in the future, and rechecks
the network receipt validity window at time of use. Historical validation
without a trusted evaluation time never grants activation readiness.
Chronology fields fail closed above millisecond precision so the runtime never
silently truncates otherwise schema-valid RFC 3339 instants.

## Stage 1 preflight

The `opportunity-clusters-2026-v0` package freezes the exact captured body bytes
from #51, #52, and Strategy #8 and contains:

- a closed 30-subject identity proposal, including
  `Ferguson → Terrance Ferguson` and `Higgins → Jayden Higgins`;
- a deliberately blank operator-baseline template;
- a research-context proposal with unconfirmed assumptions kept distinct from
  activated inputs;
- an internal-artifact capability and source-envelope audit;
- a proposed exact denied-network policy;
- a proposed two-actor-session cost ceiling with per-role limits of one
  executor and one reviewer; and
- a hash-bound preflight manifest that inventories every package file.

The package currently validates as `requires_operator_inputs`, not
`ready_for_activation`. It creates no `job.yaml`, input manifest, activation
receipt, evidence ledger, packet, review, archive, or promotion record. In
particular, a proposed network policy is not treated as an effective enforcement
receipt, and zero external-source receipts are recorded because the admitted
external source set is empty.

Referenced egress, observation, freshness, governing-manifest, and cost-rate
objects are schema-validated as well as hash-bound. Observation policy admits
exact boundary, actor identity, role, method, and trust-basis tuples; an
activation direction must approve the exact policy used by every receipt. A
future activation-ready bundle must also quarantine the pre-activation run
root to frozen inputs and their declared source objects; a promotion or any
other unbound run file fails closed.

Metadata paths are workspace-relative normalized JSON files. `start`, `submit`,
`review`, and `seal` are create-only operations with exact-byte idempotent
recovery: repeating the same operation is safe, while conflicting replacement
content is rejected. `render` is likewise create-only. Invalid contracts fail
with a non-zero exit status; a valid but non-ready preflight does so only when
`--require-ready` is requested. Validation reports every detected protocol error
but never repairs reviewed material.

## Lifecycle and governance

The activation binds a normalized Ops authority receipt to the exact job,
inputs, cutoff, capability allowlist, budget, authority ceiling, branch, and
write path. The same frozen research context is carried through admitted source
metadata and every scoped claim. Source observations retain distinct event,
publication, availability, retrieval, and cutoff times.

Run-level events authorize attempt starts and record submission, review, seal,
successor, and closure transitions. A `rework_required` seal does not invent its
successor or close the run: a later successor link must identify a separate Ops
decision, after which the named attempt may begin. A new start requires an empty
attempt path and validates the frozen run plus any sealed predecessor before it
appends authorization. Predecessor bundles are validated recursively before
their pins are trusted.

A packet-free `resume` validates the frozen authority, inputs, source objects,
run-event history, hash-chained ledger, and final checkpoint before deriving a
closed set of safe next actions. It does not surface executor-authored prose as
authority or depend on prior session memory.

A submission freezes its attempt. Review and seal files bind the submitted
bytes by hash. The seal remains immutable, so later successor authorization is
recorded in the run event stream rather than patched into `seal.json`.

## What validation establishes

The Stage 0 validator establishes schema conformance, identity and authority
pinning, path containment, admitted-source linkage, cutoff handling, ledger
integrity, claim traceability, deterministic rendering, submission/review
binding, and seal integrity.

It does **not** establish empirical truth, source rights, reviewer competence,
or the intellectual correctness of a synthesis. End-to-end readiness is a
protocol result, not a positive finding: a governed inconclusive result may
pass. Those remain substantive research and operator-review questions.

The validator also does not authenticate the human named in an authority
receipt, enforce operating-system access controls, or replace protected Git
history and branch rules. Those are repository/host trust assumptions outside
this offline file validator. The activation-facing time-of-use check trusts the
runner's system clock. Its private-data check detects structural policy
violations and obvious secret markers; it is not semantic DLP.

## Explicitly inactive

Stage 0 contains no:

- `#52` player research or real football evidence;
- external browsing, source acquisition, or source admission;
- hosted-provider execution or permanent agent state;
- scheduler or recurring campaign;
- private league, roster, scoring, user, or credential context;
- promotion record or Strategy/Forecast/product integration;
- ranking, lineup, waiver, trade, or draft action;
- database, vector store, knowledge graph, or UI.

Passing Stage 0 or a Stage 1 preflight does not activate a live research run.

## Required before live Stage 1 activation

The successor preflight contracts now define and test:

- an availability-evidence receipt that binds an external source's exact
  revision and content identity to its claimed pre-cutoff availability;
- observed/effective timestamps and provenance for pinned governed artifacts,
  rather than relying on a bare `current` label;
- a concrete destination/source allowlist and enforcement boundary for any
  network-enabled execution; and
- a provider-neutral cost unit, ceiling, trusted usage observation, and
  checkpoint reconciliation rule.

The #52 candidate does not yet satisfy those interfaces. Activation still requires
a machine-readable operator baseline, confirmed research context and cutoff,
current source-backed 2026 role evidence (or an explicitly narrower job), governed
provenance receipts, a trusted network-enforcement receipt, resolution of the two
rookie cross-namespace identities, explicit retention and reportability treatment,
a named independent reviewer boundary, exact branch and write-path authority, and
a separate Ops activation decision binding the precise job, inputs, network, and
cost artifacts.
Market claims also require an admitted market snapshot; otherwise those questions
must terminate blocked or remain out of scope.

</details>
