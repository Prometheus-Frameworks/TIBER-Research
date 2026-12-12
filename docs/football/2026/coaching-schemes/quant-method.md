# What the league-wide groupings explain

Across 150 games in Weeks 1–10 of 2026, early-down **motion** remained on the same side of its baseline cutoff for 23 of 32 offenses. **Sending five or more rushers** did so for 22 of 32 defenses. Combining two tendencies produced less stable labels. Just 12 offenses and 13 defenses kept their complete family in a later block of games. A peer family's previous RB or TE targets per early-down dropback produced larger errors than the league baseline in all four tests.

## Two views of the league

The November 22 NFL Next Gen Trends team pages supply 13 complementary measurements for 32 teams in [quant-ngs.csv](quant-ngs.csv). All numeric tendency fields are displayed usage percentages, rounded by the provider. Offensive fields cover 11, 12, 13 and 21 personnel, called passes, early-down play action, motion and outside-zone runs. Defensive fields cover dime, man coverage, press, blitz and split-safety coverage. Each row links its source. The NFL league page describes these traits and its own team similarity measure. [NFL Next Gen Trends](https://www.nfl.com/stats/ngs/trends)

Illustrative screening rules applied to this snapshot yield actual groups. They overlap. The conjunctions describe team-level averages and do not establish that the traits occurred together on a snap.

| Side | Rule, in displayed percentages | Teams |
| --- | --- | --- |
| Offense | 13 personnel ≥20% | ARI, BUF, LAR |
| Offense | 11 personnel ≥65% and called passes ≥60% | CLE, DAL, HOU, NO, PHI, TEN |
| Offense | Motion ≥70% and outside zone ≥35% | IND, SF |
| Defense | Man coverage ≥30% and blitz ≥35% | CHI, NE, NYG, NYJ |
| Defense | Split-safety coverage ≥50% and dime ≥10% | LAR, SEA |

The same three-TE grouping contains very different offenses. Arizona and Buffalo each used 13 personnel on 29% of plays, but their overall called-pass rates were 65% and 52%. Los Angeles showed 40% 13 personnel and a 59% called-pass rate. A pass rate specifically from 13 personnel requires a play-level cross-tabulation. Likewise Minnesota's 72% blitz rate paired with only 11% man coverage overall, an example of why a pressure tendency alone cannot select a defensive coverage family. [Arizona](https://www.nfl.com/stats/ngs/trends/teams/arizona-cardinals) · [Buffalo](https://www.nfl.com/stats/ngs/trends/teams/buffalo-bills) · [Los Angeles](https://www.nfl.com/stats/ngs/trends/teams/los-angeles-rams) · [Minnesota](https://www.nfl.com/stats/ngs/trends/teams/minnesota-vikings)

The NFL pages can update individual components at different times. The CSV preserves the W–L header of the edition used for each club, which can differ from the latest standings and can omit ties. NGS does not specify an exact cutoff or eligible-play counts for each percentage. The fixed-window comparison below uses a separate play-level source.

## Fixed-window study

We joined FTN Data via nflverse to nflverse play-by-play on game and play IDs. All 14,119 regular-season first- and second-down run/pass plays, excluding spikes and kneels, matched FTN. Six lacked a valid QB location (shotgun, pistol or under center). The remaining sample spans 14,113 snaps and 7,766 QB dropbacks, including sacks and scrambles. One box count was unusable. Ten zero rusher counts and one out-of-range count were omitted only from the rush fraction. All recorded receiver IDs on the 7,766 dropbacks matched that week's team roster. A receiver's listed position can differ from his actual alignment.

| Axis | Numerator | Denominator | Weeks 1–6 median across the 32 team rates |
| --- | --- | --- | ---: |
| Offensive motion | FTN charts motion | Valid early-down snaps with a motion indicator | 58.836% |
| Offensive play action | FTN charts a play-action pass | Valid early-down QB dropbacks with the indicator | 30.217% |
| Defensive box | Seven or more defenders in the box at the snap | Valid opposing early-down snaps with a 1–11 box count | 43.894% |
| Defensive rush | Five or more pass rushers | Valid opposing early-down QB dropbacks with 1–11 rushers charted | 29.094% |

“More” means at or above that axis's **unrounded** Weeks 1–6 median. Apply the same cutoffs to Weeks 7–10. Byes leave five or six games per team in the first window and three or four in the second. These are team-unit observations. They mix the opponents and score states actually faced. Coordinator changes, substitutions and quarterback adjustments can contribute. Box count does not identify the front or actual coverage. Rush count does not measure pressure generated or a simulated pressure.

| Baseline family | Weeks 1–6 members | Members retaining both traits in Weeks 7–10 |
| --- | --- | --- |
| More motion, more play action | BAL, BUF, CAR, DEN, LAC, LV, MIA | BUF, LAC, LV, MIA (4/7) |
| More motion, less play action | ARI, ATL, GB, JAX, LAR, NO, PHI, SF, TB | NO (1/9) |
| Less motion, more play action | CHI, DET, IND, KC, MIN, NE, SEA, TEN, WAS | CHI, IND, MIN, SEA, TEN (5/9) |
| Less motion, less play action | CIN, CLE, DAL, HOU, NYG, NYJ, PIT | CIN, PIT (2/7) |
| More seven-plus boxes, more five-plus rushes | BUF, CHI, DET, JAX, MIN, NE, NYG, NYJ, TB, WAS | CHI, MIN, NE, NYJ, TB (5/10) |
| More seven-plus boxes, fewer five-plus rushes | ARI, DAL, HOU, IND, MIA, PIT | HOU, IND (2/6) |
| Fewer seven-plus boxes, more five-plus rushes | BAL, CAR, DEN, GB, NO, SF | BAL (1/6) |
| Fewer seven-plus boxes, fewer five-plus rushes | ATL, CIN, CLE, KC, LAC, LAR, LV, PHI, SEA, TEN | ATL, CIN, LAC, SEA, TEN (5/10) |

The single axes retained their label for 23/32 offenses on motion, 21/32 on play action, 18/32 defenses on box counts and 22/32 on rush counts. Minnesota's early-down five-plus rush rates were 86/117 (73.5%) and 69/88 (78.4%). Los Angeles illustrates threshold sensitivity. Rams play action went from 60/200 (30.0%) to 29/95 (30.5%), enough to change the binary family even though its behavior on this axis barely moved. Arizona and the Rams began in the same offensive family, yet Arizona directed 60/171 dropbacks to a roster TE (35.1%) against Los Angeles's 51/200 (25.5%). Preserve the measurements beside the label. [Counts for every team, side and period](quant-holdout.csv)

## Does a family tell us where targets go?

For each team, predict its later RB and TE targets per early-down QB dropback from three earlier rates. The first is its own Weeks 1–6 rate. The second pools the other 31 teams. The third pools the *other* members of its Weeks 1–6 family. The latter two pool counts and denominators. Test once on Weeks 7–10 and average absolute error across 32 equally weighted team-units. Defensive rates count the opposing targets allowed by the unit. Named-position target frequency measures recorded opportunity and includes non-target dropbacks in the denominator.

| Prediction target | Own recent rate | Other 31 teams | Same-family peers |
| --- | ---: | ---: | ---: |
| Offensive RB targets per dropback | **3.42** | 4.05 | 4.38 |
| Offensive TE targets per dropback | **4.13** | 4.70 | 5.02 |
| Opposing RB targets per dropback | 4.68 | **4.24** | 4.38 |
| Opposing TE targets per dropback | 5.80 | **4.26** | 4.31 |

Errors are percentage points. The team's own history was most accurate on offense, while the league baseline was most accurate on defense. There is no demonstrated predictive gain here from assigning an RB or TE the peer family's opportunity rate. A more specific claim, such as a receiving back replacing an injured slot receiver within a named package, warrants its own player-level test. This is a retrospective single split with choices made after the games were played. It supplies a descriptive check and leaves prospective validation open.

## Reproduction and attribution

Download the three source releases. Set the three input paths to those files and run the adjacent Python script. It needs only the standard library. It prints coverage, cutoffs, membership, retention and mean absolute errors, and writes the 128 rows of counts. Later releases can revise plays or assignments. The published counts preserve the observed cut. The script normalizes nflverse `LA` to `LAR` in the CSV.

```sh
python quant-reproduce.py --ftn ftn_charting_2026.csv --pbp play_by_play_2026.csv.gz --rosters roster_weekly_2026.csv --output reproduced.csv
```

| Source | SHA-256 of downloaded file |
| --- | --- |
| [FTN Data via nflverse, 2026 charting CSV](https://github.com/nflverse/nflverse-data/releases/download/ftn_charting/ftn_charting_2026.csv) | `140674ecd52dfe0ee035acfe6c3e2ffcc9bd7f62c444182325686b95bfb8faa0` |
| [nflverse, 2026 play-by-play CSV.GZ](https://github.com/nflverse/nflverse-data/releases/download/pbp/play_by_play_2026.csv.gz) | `126dfeb34a3a29c2b520d5c7ea989d86cbf8c2f86fd0fd0586f382c11a6acf49` |
| [nflverse, 2026 weekly roster CSV](https://github.com/nflverse/nflverse-data/releases/download/weekly_rosters/roster_weekly_2026.csv) | `f3783732136d0c3538e1ccec7b1f89a63d259bc3a2944cf869062eb506742ce8` |

The FTN-derived aggregation in this comparison and its count table is attributed to FTN Data via nflverse and shared under CC BY-SA 4.0. Changes made here include joining to play-by-play, filtering situations, aggregating and calculating retrospective comparisons. The NFL team snapshot is separately sourced. [FTN definitions](https://nflreadr.nflverse.com/articles/dictionary_ftn_charting.html) · [FTN attribution and release terms](https://nflreadr.nflverse.com/reference/load_ftn_charting.html) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
