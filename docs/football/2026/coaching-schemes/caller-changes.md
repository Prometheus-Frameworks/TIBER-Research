# What changed when the caller changed?

Five teams in the dated staff register changed their offensive or defensive caller during the 2026 season. Four of those changes produced at least one game in the Weeks 1–10 data window. The samples below are first- and second-down dropbacks, which limits differences in obvious passing situations. The percentages describe the observed game plans. Opponent, score, injuries and package selection can still explain differences between stints.

| Unit | First game with the new caller | What changed |
| --- | --- | --- |
| Denver offense | Week 5 at LAC, October 11 | Sean Payton resumed calls from OC Davis Webb. [Broncos announcement](https://www.denverbroncos.com/news/we-ll-do-what-s-best-for-the-team-hc-sean-payton-to-reassume-play-calling-responsibilities-in-broncos-week-5-game-vs-chargers) |
| Houston defense | Week 5 at TEN, October 11 | After four games, HC DeMeco Ryans took the defensive calls from DC Matt Burke. [NFL report of Ryans's announcement](https://amp.nfl.com/news/demeco-ryans-taking-over-defensive-play-calling-duties-from-dc-matt-burke-amid-texans-0-4-start) |
| Carolina defense | Week 9 vs. DEN, November 8 | Carolina dismissed Ejiro Evero after Week 8. Interim DC Todd Wash called the Week 9 game. [Club announcement](https://www.panthers.com/news/panthers-announce-changes-to-defensive-coaching-staff) · [First game recap](https://www.panthers.com/news/panthers-defense-showed-aggression-but-targeting-third-down-improvement) |
| New York Jets defense | Week 10 vs. BUF, November 15 | DC Brian Duker took the lead after nine games called by HC Aaron Glenn. Glenn continued to give input over the headset. [Jets announcement](https://www.newyorkjets.com/news/jets-defensive-coordinator-brian-duker-had-playcalling-lead-against-buffalo-bills-11-16-2026) |
| Dallas defense | Week 11 vs. TEN, November 22 | Senior defensive assistant Mike Pettine took the call sheet. Christian Parker retained the DC title and continued helping plan the defense. Week 11 is outside the quantitative cutoff. [Club announcement](https://www.dallascowboys.com/news/mike-pettine-to-take-over-as-cowboys-defensive-play-caller-christian-parker-remains-dc) · [First game recap](https://www.dallascowboys.com/news/brian-schottenheimer-very-proud-of-cowboys-defense-in-mike-pettine-s-first-game-as-play-caller) |

## Denver offense

Both percentages in a row use the same charted early-down dropbacks. Motion is a pre-snap or at-snap movement tag. Play action indicates a run fake.

| Caller | Weeks | Games | Charted / eligible | Motion | Play action |
| --- | --- | ---: | ---: | ---: | ---: |
| Davis Webb | 1–4 | 4 | 98/98 | 50/98 (51.0%) | 30/98 (30.6%) |
| Sean Payton | 5–10 | 5 | 114/114 | 65/114 (57.0%) | 34/114 (29.8%) |

Motion increased six percentage points while the share of dropbacks using a run fake stayed within one point. A handoff in calling duties can preserve a recognizable part of the offense. The next useful split is by score and opposing front before assigning the motion difference to Payton.

## Defense

The first measure counts at least seven defenders in the box at the snap. The second counts at least five who actually rushed. Both use the same denominator within each row. A defense can add bodies to the box and drop them into coverage.

| Team and caller | Weeks | Games | Charted / eligible | Seven-plus box | Five-plus rush |
| --- | --- | ---: | ---: | ---: | ---: |
| HOU · Matt Burke | 1–4 | 4 | 113/113 | 40/113 (35.4%) | 25/113 (22.1%) |
| HOU · DeMeco Ryans | 5–10 | 5 | 140/141 | 68/140 (48.6%) | 38/140 (27.1%) |
| CAR · Ejiro Evero | 1–8 | 7 | 184/185 | 54/184 (29.3%) | 69/184 (37.5%) |
| CAR · Todd Wash | 9–10 | 2 | 61/61 | 19/61 (31.1%) | 9/61 (14.8%) |
| NYJ · Aaron Glenn | 1–9 | 9 | 221/221 | 73/221 (33.0%) | 86/221 (38.9%) |
| NYJ · Brian Duker | 10 | 1 | 16/16 | 5/16 (31.3%) | 3/16 (18.8%) |
| DAL · Christian Parker | 1–10 | 10 | 260/261 | 75/260 (28.8%) | 58/260 (22.3%) |
| DAL · Mike Pettine | Starts 11 | 0 | 0/0 | — | — |

Houston showed seven-plus boxes more often in Ryans's first five games than in Burke's four. Carolina's early-down five-plus rush rate dropped from 37.5% to 14.8% over Wash's first two games, even as players described more aggressive press coverage against Denver. That distinction matters for opposing receivers and backs. A WR can face press while the defense rushes four. Film could test which backs released versus stayed to protect under each presentation. The Jets comparison currently measures Duker against Buffalo alone. Dallas contributes a Parker baseline until a later dated update adds Pettine's games. [Carolina postgame on press coverage](https://www.panthers.com/news/panthers-defense-showed-aggression-but-targeting-third-down-improvement)

## Reproduction

Run `python3 caller_changes.py PATH/TO/play_by_play_2026.csv.gz PATH/TO/ftn_charting_2026.csv`. File extensions may be `.csv` or `.csv.gz`. The script prints raw event counts and denominators. For offense the two events are motion and play action. For defense they are seven-plus box and five-plus rush. Both releases can acquire corrections. Use the same input versions as the accompanying league comparison. [nflverse play-by-play release](https://github.com/nflverse/nflverse-data/releases/tag/pbp) · [FTN Data via nflverse](https://github.com/nflverse/nflverse-data/releases/tag/ftn_charting) · [FTN chart definitions](https://nflreadr.nflverse.com/articles/dictionary_ftn_charting.html)

Join on nflverse game ID and play ID. Eligible plays are 2026 regular-season Weeks 1–10, first or second down, a completed run/pass play record and a QB dropback flag, including sacks and scrambles. Exclude deleted plays, spikes, kneels and two-point attempts. Charted plays must match FTN, carry a known QB location (under center, shotgun or pistol), and have both relevant tags. For defense require an integer from 1 through 11 for both box and rush count. Zeros and impossible values contribute to the coverage gap. A five-plus rush is an observed head count, distinct from an official blitz classification. Some teams had a bye in their stint. Games counts refer to observed games with eligible dropbacks.
