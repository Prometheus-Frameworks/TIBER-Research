# Does the additional scheme detail help on an individual target?

The league family comparison tests targets to positions per early-down dropback. This second calculation follows a named player on each team and the depth of the opponent's intended target. The later period contains 3,458 named targets. In both tests, adding the charted tendency increased the error of the situation-only estimate.

| Weeks 7–10 event | Earlier unit average | Down and distance | Down, distance and tendency | Eligible earlier / later targets |
| --- | ---: | ---: | ---: | ---: |
| Offense targets its Weeks 1–6 leader | 0.16668 | 0.16869 | 0.17160 | 5,958 / 3,458 |
| Opponent targets a player fewer than 5 air yards downfield | 0.25171 | 0.25069 | 0.25254 | 5,950 / 3,452 |

Numbers are mean squared probability errors (Brier scores). Lower is better. The unit of evaluation is one eligible intended target. Sacks, scrambles, unnamed throwaways and routes without a target cannot answer these questions. A player's injury or change in availability counts against the historical estimate if the team keeps throwing the ball.

## Two players behind the league average

| Player | Weeks 1–6 with motion | Weeks 1–6 without motion | Weeks 7–10 with motion | Weeks 7–10 without motion |
| --- | ---: | ---: | ---: | ---: |
| Zay Flowers, Baltimore | 34/111 (30.6%) | 8/53 (15.1%) | 18/72 (25.0%) | 11/51 (21.6%) |
| Trey McBride, Arizona | 34/123 (27.6%) | 31/105 (29.5%) | 25/69 (36.2%) | 9/63 (14.3%) |

Flowers earned a larger share of named targets on plays with motion in both periods, but the gap narrowed. For McBride the direction changed. FTN's motion flag describes the offense. Another player may have gone in motion on the play. Quarterback, health, opponent, game plan and alignment can all move a player's share. These results guide film review without establishing that either player's own movement got him open. [All 32 teams and both sides](target-opportunity.csv)

## Replay

1. Keep 2026 regular-season Weeks 1–10 PBP pass plays with a credited receiver ID, pass attempt and known down. Exclude deleted plays and two-point attempts. Join FTN on game and play ID. Select each offense's leading target by Weeks 1–6 count alone. Break an exact tie by GSIS ID. Keep that player fixed through Weeks 7–10, including games missed. Use all four downs.
2. For the offensive comparison, require a reported motion flag. The event is a target to the chosen player. For the defensive comparison, require air yards and an FTN rush count of 1–11. The event is a target with fewer than five air yards, including throws at or behind the line of scrimmage. Compare one to four rushers with five or more. Fourteen named targets were excluded from this second test.
3. Fit rates on Weeks 1–6 for each unit. The simple baseline is its event count divided by eligible targets. For the situation baseline, use down (first, second, third/fourth) and distance (up to 3, 4–9, at least 10). Add 10 pseudo-observations at the unit's overall rate to each situation. For the final estimate, split each situation by motion on offense or actual rush group on defense and add 10 pseudo-observations at that situation's baseline rate. Ten is a design choice. Evaluate once on later targets. This is a retrospective comparison without tuning or uncertainty intervals.

Run the following from the study directory using the source versions in the [quantitative methods](quant-method.md#reproduction-and-attribution).

```sh
python3 opportunity.py ftn_charting_2026.csv play_by_play_2026.csv.gz reproduced-target-opportunity.csv
```

Each CSV row gives the team, side, weeks, condition, event count and eligible target count. The offense also carries the player's GSIS ID. FTN Data via nflverse provides the motion and pass-rusher fields. The joined and summarized counts are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
