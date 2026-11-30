# What both defenses actually sent on third-and-five or longer

The team profiles emphasize different starting points. The Rams rank first in dime usage (43%) and third in press coverage (69%) at the displayed 6–4 snapshot. The Cardinals rank second in split-safety (59%) and fourth in base personnel (51%) at 3–8. These are separate season rates. The narrower comparison below counts actual rushers through Week 10, before Arizona's eleventh game. [Los Angeles team tendencies](https://www.nfl.com/stats/ngs/trends/teams/los-angeles-rams) · [Arizona team tendencies](https://www.nfl.com/stats/ngs/trends/teams/arizona-cardinals)

| Defense | Week 6 against the other club, five-plus rushers / eligible dropbacks | Week 10 rematch | All eight other games, Weeks 1–10 |
| --- | ---: | ---: | ---: |
| Rams, Shula | 1/8 | 1/4 | 28/58 (48.3%) |
| Cardinals, Rallis | 1/4 | 1/5 | 24/57 (42.1%) |

Both defenses sent five or more less frequently in the two head-to-head games than against the rest of their schedules on these downs. The Rams–Cardinals samples are small. Down and distance narrow the comparison, while quarterback, score, protection and opponent personnel still differ.

| Opposing opportunity, eight other games | Four rushers, RB / TE targets per dropback | Five-plus rushers, RB / TE targets per dropback |
| --- | --- | --- |
| Against Los Angeles | 4 RB and 7 TE targets on 27 dropbacks | 1 RB and 4 TE targets on 28 dropbacks |
| Against Arizona | 2 RB and 6 TE targets on 32 dropbacks | 2 RB and 3 TE targets on 24 dropbacks |

Against Los Angeles, opposing backs were targeted on 4/27 four-man rushes and 1/28 five-plus rushes. Restrict the comparison to third-and-5–9 with the pre-snap margin within eight points and that difference falls to 1/11 versus 0/11. Against Arizona, the restricted comparison yields 1/8 versus 1/10. That is too little evidence to give either staff a persistent effect on back targets. Film can test whether a back stayed in, chipped before releasing, ran a route the quarterback passed over, or saw the play end before a throw. No targets or routes were imputed for unobserved players.

**Reproduction.** Join nflverse regular-season play-by-play and FTN Data charting on game and play ID. For Weeks 1–10 of 2026, select third-down QB dropbacks with at least five yards to go, including sacks and QB scrambles. Exclude deleted plays, spikes, two-point attempts and no-plays. Accept FTN rush counts from 1 through 11 on eligible dropbacks. Count 5 through 11 as five-plus and mark missing or out-of-range values unknown. A four-man simulated pressure stays in the four-rusher bin. Match PBP's identified receiver ID to the season roster's position. Count targets over **all** dropbacks in the bin, including sacks, scrambles and plays without an identified target. Three Rams and one Cardinals dropbacks against other opponents had fewer than four rushers and appear only in the totals in the first table. All 136 eligible plays had a charted rush count from 3 through 7. The latest FTN pull timestamp among those rows was November 18, 2026 at 18:01:36 UTC. Raw fields do not identify protection assignments or coverage on these plays. [FTN Data via nflverse, play charting and attribution](https://nflreadr.nflverse.com/reference/load_ftn_charting.html) · [Play-by-play](https://nflreadr.nflverse.com/reference/load_pbp.html) · [Rosters](https://nflreadr.nflverse.com/reference/load_rosters.html)

Replay with `python3 defense_comparison.py INPUT_DIR` and add `--close-medium` for the one-score sensitivity comparison. Place the PBP, FTN and season-roster releases in that directory as `pbp26.csv.gz`, `ftn26.csv` and `rosters26.csv`. See the [source versions](README.md#8-sources-review-and-amendment-history).
