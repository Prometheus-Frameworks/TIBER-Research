# Fourth-down decisions across 32 coaching staffs

On fourth-and-1 or fourth-and-2 between their own 40 and the opponent's 30, teams went for it **79 times in 108 qualifying decisions (73.1%)**. They punted 22 times and attempted seven field goals. The 79 attempts yielded 60 conversions and 19 failures. The observed choice measures game management even for a head coach who delegates the offensive play call. The play record identifies the head coach present, but it cannot tell who recommended or authorized an individual decision. [Counts for all 32 head coaches](coach-decisions.csv) · [Dated staff register](staff.md)

| Team and head coach | Go | Punt | Field goal | Converted when going |
| --- | ---: | ---: | ---: | ---: |
| NYG · John Harbaugh | 5 | 0 | 0 | 5/5 |
| BUF · Joe Brady | 5 | 0 | 0 | 4/5 |
| IND · Shane Steichen | 4 | 0 | 4 | 4/4 |
| LAR · Sean McVay | 2 | 2 | 0 | 2/2 |
| ARI · Mike LaFleur | 1 | 3 | 0 | 1/1 |
| TB · Todd Bowles | 0 | 0 | 0 | No opportunities |

Indianapolis went for four and attempted four field goals, converting each of its four attempts. The Giants went for all five. The Rams and Cardinals contribute only eight decisions combined. Tampa Bay had no qualifying plays. Field position varies substantially even within this range, and fourth-and-1 differs from fourth-and-2. Individual teams contributed zero to eight qualifying decisions. These counts cannot establish an enduring preference, optimality, or a conversion bonus for a fictional coach.

## Eligible decisions

Use the 2026 regular season, Weeks 1–10, quarters 1–4. Require fourth down, exactly one or two yards to go, 30–60 yards to the opponent's goal line inclusive, absolute pre-snap score margin of eight points or fewer, and strictly more than 120 seconds left in the half. Regulation alone makes the half-clock rule comparable and excludes a Denver overtime field goal. Team and head coach come from the possession side's game record. Each team had one listed head coach in the sampled games.

The 127 matching rows include 19 nullified plays recorded as penalties and 108 completed, classifiable decisions. Exclude deleted or no-play rows, kneels, spikes, two-point attempts and aborted or unclassifiable actions. This avoids giving the same possession credit for an erased action and its re-played down. Some nullified rows reveal a run or kick that was called. The measure counts actions that stood in the play record. Retain a live play with a penalty if the play stands. For example, LAC's Week 10 fourth-down run at Baltimore was recorded as a conversion and a subsequent unnecessary-roughness penalty was enforced at the end of the run. The only accepted-penalty flag among counted decisions was that Chargers play.

A punt or field goal requires the corresponding recorded play type and kick-attempt flag. A run or pass with neither kick flag counts as going. The conversion columns use the play-by-play fourth-down flags separately. A zero-opportunity team's rate is blank in the CSV. Compare more narrowly by distance, field position, score, kicker availability and win probability before attributing differences to individual coaches.

## Reproduction

Run `python3 coach_decisions.py play_by_play_2026.csv.gz coach-decisions.csv`. The script uses Python's standard library. The 2026 compressed play-by-play file used here has SHA-256 `126dfeb34a3a29c2b520d5c7ea989d86cbf8c2f86fd0fd0586f382c11a6acf49`. Later source corrections can change counts. [Reproduction script](coach_decisions.py) · [nflverse play-by-play release](https://github.com/nflverse/nflverse-data/releases/tag/pbp) · [nflverse field definitions](https://nflreadr.nflverse.com/articles/dictionary_pbp.html)
