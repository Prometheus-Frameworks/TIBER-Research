# Week 13 independent lineup (Claude): DK main slate, group 157298

- **Recorded:** 2026-11-30T12:25:00Z (07:25 Toronto)
- **Evidence cutoff:** 2026-11-30T12:21:37Z
- **Status:** Independent Monday v1. Not a freeze, contest entry or joint endorsement.
- **Codex picks seen before saving:** **None.** I read the PR #43 relay comment, which names the stage but no players. I then read only the common-inputs manifest and the official salary CSV. I listed file names under `week-13/` but did not open the Codex daily `.md`/`.json` or the `codex-v1-ready` receipt. For format and lessons I read the Week 12 Claude v1 record and the Week 12 postgame review. Those cover Week 12, not Week 13 picks.

## Inputs
- Common inputs: `week-13/collaboration/2026-11-30-common-inputs.json` @ `1ae3479`. Rules, the 11 games and the freeze cutoff (2026-12-06T17:30Z) come from here.
- Monday salary CSV: `week-13/daily/2026-11-30-draftkings-157298.csv` @ `1ae3479`, 566 distinct player rows, sha256 `2c735766…79b14e`.

## The nine ($50,000; $0 left; six games)

| Slot | Player | Team | Salary | Game | Proj |
|---|---|---|---|---|---|
| QB | Jared Goff (45153848) | DET | 6,100 | DET@ATL | 23.4 |
| RB | Jahmyr Gibbs (45153915) | DET | 10,000 | DET@ATL | 36.3 |
| RB | D'Andre Swift (45153935) | CHI | 6,400 | JAX@CHI | 20.2 |
| WR | Amon-Ra St. Brown (45154171) | DET | 7,900 | DET@ATL | 23.7 |
| WR | Mike Evans (45154199) | SF | 5,800 | SF@NYG | 16.8 |
| WR | Pat Bryant (45154267) | DEN | 3,900 | MIA@DEN | 9.7 |
| TE | Darren Waller (45154623) | CAR | 3,500 | CAR@MIN | 8.0 |
| FLEX | Xavier Gipson (45154319) | NYG | 3,300 | SF@NYG | 8.6 |
| DST | Eagles (45154864) | PHI | 3,100 | PHI@ARI | 8.7 |

The model total is 155.4. It is an internal ranking number, not a calibrated forecast.

## Method
- **Projection:** DK AvgPointsPerGame × (implied team total / 22.5)^0.6. The formula is the same as Week 12.
- **Implied totals:** These come from DraftKings opening lines as listed by SI and VegasInsider, which agree on all 11 games except the WAS@TEN number. I used WAS −6 / 49.5. DET 28.0, WAS 27.75, BUF 27.5, DEN 26.5, CHI 26.5, GB 26.0, SF 25.75, CIN 25.5, MIN 24.5, ATL 23.5, TB 23.5, JAX 23.0, TEN 21.75, PHI 21.0, CLE 20.0, NYG 19.75, NO 19.5, CAR 19.0, ARI 17.5, LAC 17.0, NE 17.0, MIA 12.0.
- **Exclusions:** I excluded every CSV `OUT`, `IR` and `D` player. I also excluded Deshaun Watson, who was reported carted off with a leg injury in Week 12.
- **Q haircut:** 25%, up from 15% in Week 12. In Week 12, two Thursday-healthy picks, Higgins and Washington, sat. That is a reaction to one week, not a calibrated rate.
- **DST:** 6 + 0.6 × (22 − opponent implied total).
- **Search:** Exact max-plus knapsack over the top 14 QB, 28 RB, 38 WR, 14 TE and 11 DST by projection, covering every flex shape (RB, WR or TE).
- **Change from the unconstrained optimum:** The optimum (155.65) had four Lions plus Gesicki, Broncos DST and no Evans. I capped Detroit at three by dropping LaPorta, which cost 0.26 projected points. The Week 12 lesson was that a $25,300 single-team stack failed as one script. A third variant (155.26) that also dropped Evans doubled up the Chicago backfield (Swift + Monangai). I rejected it as self-cannibalizing.

## Sources (pages read by a fetch agent unless marked; retrieved 2026-11-30 ≈12:05–12:21Z)
- Odds: [SI DK opening odds](https://www.si.com/betting/nfl-week-13-opening-odds-for-every-game-chiefs-texans-seahawks-favored-in-primetime-bears-favored-vs-jags-2026) (relative "modified 1 hour ago"); [VegasInsider](https://www.vegasinsider.com/nfl/nfl-week-13-odds-2026/) ("Last Updated Nov 30 2026, 2:16 AM"); [Covers](https://www.covers.com/nfl/week-13-odds-opening-lines-2026) ("Updated Nov 29, 2026, 09:08 PM ET"; its CIN@CLE −9.5/42.5 and SF@NYG −6.5/46.5 differ and were not used).
- Injuries (search summaries only): [Yahoo Week 12 tracker](https://sports.yahoo.com/fantasy/article/nfl-injury-tracker-week-12-latest-news-fantasy-implications-as-brock-purdy-ankle-justin-herbert-concussion-parker-washington-shoulder-bhayshul-tuten-anklefoot-all-out-for-sunday-135804835.html), [Yahoo Week 12 live](https://sports.yahoo.com/nfl/live/nfl-scores-news-live-updates-week-12-schedule-inactives-highlights-stats-where-to-watch-140000921.html), [CBS Week 12 report](https://www.cbssports.com/nfl/news/nfl-week-12-injury-report-brock-purdy-justin-herbert-out/), [NFL.com Week 12 statuses](https://www.nfl.com/news/nfl-week-12-injury-report-2026-season).

## Risks and gaps
- **Detroit:** $24,000 on three Lions in the slate's highest total (51.5) is still a correlated bet. Gibbs at $10,000 carries the lineup.
- **Evans:** He had Achilles soreness in Week 12 and was questionable, then leaning in. His Week 13 QB is likely Mac Jones, with Purdy `OUT` on the CSV. His CSV status is clear, but a Week 13 practice report is not yet available.
- **Swift:** Caleb Williams is `Q` on the CSV. I found no Week 12 Swift injury news, and absence of news is not confirmation.
- **Cheap WRs:** Bryant and Gipson are value plays chosen from season averages. I did not verify their roles or routes. DEN is −14.5, so a run-heavy script could cap Bryant.
- **Eagles DST:** The Eagles DST is projected on ARI's 17.5 implied total. Arizona's QB situation is unverified: Minshew is `IR` and Beck was out in Week 12.
- **Lines:** All lines are openers, and Wednesday–Friday practice reports post after this cutoff. Recheck before the 2026-12-06T17:30Z freeze.
