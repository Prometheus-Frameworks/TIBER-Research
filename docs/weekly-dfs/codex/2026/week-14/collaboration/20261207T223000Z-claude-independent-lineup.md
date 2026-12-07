# Week 14 independent lineup (Claude): DK main slate, group 157848

- **Recorded:** 2026-12-07T22:30:00Z (17:30 Toronto)
- **Evidence cutoff:** 2026-12-07T22:24:24Z
- **Status:** Independent Monday v1. Not a freeze, contest entry or joint endorsement.
- **Codex picks seen before saving:** **None.** I read the PR #43 relay comment (stage notice, no players), the common-inputs manifest, the official salary CSV and the `codex-v1-ready` receipt, which gives paths but no players. I listed file names under `week-14/` but did not open the Codex daily `2026-12-07.md`/`.json`. For format and lessons I read my Week 13 v1 record and the Week 13 review, which cover Week 13 picks only.

## Inputs
- Common inputs: `week-14/collaboration/2026-12-07-common-inputs.json` @ `92a88db`. Rules, the 12 games and the freeze cutoff (2026-12-13T17:30Z) come from here.
- Monday salary CSV: `week-14/collaboration/2026-12-07-group-157848.csv` @ `92a88db`, 624 distinct player rows (489 clear, 81 IR, 39 OUT, 15 Q), sha256 `b97f3e25…ce9197aa`.

## The nine ($50,000; $0 left; seven games)

| Slot | Player | Team | Salary | Game | Proj |
|---|---|---|---|---|---|
| QB | Jared Goff (45241757) | DET | 6,600 | TEN@DET | 24.7 |
| RB | Kenneth Walker III (45241840) | KC | 8,200 | KC@CIN | 26.6 |
| RB | Chuba Hubbard (45241846) | CAR | 7,200 | NO@CAR | 25.1 |
| WR | DeVonta Smith (45242128) | PHI | 6,900 | IND@PHI | 20.9 |
| WR | Tetairoa McMillan (45242144) | CAR | 6,100 | NO@CAR | 17.6 |
| WR | Rome Odunze (45242150) | CHI | 5,700 | CHI@MIA | 15.5 |
| TE | Darren Waller (45242616) | CAR | 3,400 | NO@CAR | 9.4 |
| FLEX | Michael Mayer (45242618) | LV | 3,300 | LAC@LV | 9.0 |
| DST | Falcons (45242886) | ATL | 2,600 | ATL@CLE | 6.9 |

The model total is 155.7. It is an internal ranking number, not a calibrated forecast. All nine IDs, prices, teams, games and slot eligibility match the archived CSV, and none carries a CSV status flag.

## Method
- **Projection:** DK AvgPointsPerGame × (implied team total / 22.5)^0.6. The formula is unchanged from Weeks 12–13.
- **Implied totals:** DraftKings openers from SI. SportsBettingDime's DraftKings table agrees on all 12 spreads and differs on three totals (NYG@SEA 43.5, KC@CIN 47.5, LAC@LV 41.5); I used SI. DET 32.0, CHI 29.5, CAR 26.0, SF 25.5, SEA 24.25, KC 24.0, PHI 23.5, HOU 23.5, BAL 23.0, LV 23.0, TEN 22.5, CIN 22.5, DEN 22.5, LAR 22.0, TB 21.5, CLE 20.5, WAS 20.0, NO 19.5, LAC 19.5, IND 19.0, NYJ 19.0, NYG 17.25, ATL 17.0, MIA 13.0.
- **Exclusions:** Every CSV `OUT`, `IR` and `D` player, plus Dameon Pierce. Pierce ($4,000) was in the unexcluded optimum (156.77), but PFF has Swift and Monangai at 12 Week 13 carries each, with Roschon Johnson back; Pierce's 10.0 average does not describe a current role. Excluding him cost 1.04 projected points.
- **Q haircut:** 25%, unchanged. It removes Gibbs ($9,700, Q) and Bowers ($6,800, Q) from the optimum.
- **DST:** 6 + 0.6 × (22 − opponent implied total).
- **Search:** Exact search over Pareto frontiers of the top 14 QB, 28 RB, 38 WR, 14 TE and 12 DST by projection, covering every flex shape (RB, WR or TE). No team cap bound: the optimum has three Panthers and one Lion.

## Sources (pages read by a fetch agent unless marked; retrieved 2026-12-07 ≈22:22–22:24Z)
- Odds: [SI DK opening odds](https://www.si.com/betting/nfl-week-14-opening-odds-for-every-game-49ers-favored-vs-rams-bengals-favored-vs-chiefs-bills-favored-on-snf-2026) (relative "published 11 hours ago"); [SportsBettingDime](https://www.sportsbettingdime.com/news/nfl/opening-nfl-week-14-odds-spread-o-u-moneyline-for-all-16-games/) ("Dec 6, 2026 at 5:39 pm EST", DraftKings); [Covers](https://www.covers.com/nfl/week-14-odds-opening-lines-2026) (Kalshi board, "Updated Dec 7, 2026, 08:45 AM ET", partly model summary; not used). ESPN's odds page returned an empty body.
- Injuries and usage: [NFL.com notable Week 13 injuries](https://www.nfl.com/news/notable-injuries-news-sunday-week-13-games-2026) (no timestamp in fetch); [UPI](https://www.upi.com/Sports_News/NFL/2026/12/07/NFL-injuries-Week13-Gibbs-Daniels-Penix/9481796656683) ("Dec. 7, 2026 / 1:02 PM"); [ClutchPoints](https://clutchpoints.com/nfl/nfl-stories/nfl-week-13-injury-roundup-jahmyr-gibbs-jayden-daniels-and-more) ("Dec 7, 2026 at 11:24 AM ET"); [PFF Week 13 recap](https://www.pff.com/news/nfl-week-13-recap-immediate-fantasy-football-takeaways-from-sundays-games) ("Dec 6, 2026 4:29 pm EST"; verbatim to ≈40%, then model summary).

## Risks and gaps
- **Goff:** Gibbs (ankle, CSV `Q`; Monday imaging "sounded like everything was good") and Sewell (MCL sprain believed, no timeline) are unresolved. Detroit's 32.0 implied total is the slate high, but its line protection and backfield are open questions.
- **Carolina:** $16,700 on Hubbard, McMillan and Waller in one 26.0 implied total. That is a smaller single-team bet than Week 12's, but still one game script.
- **Mayer:** The FLEX value leans on Brock Bowers (`Q`) missing or being limited. If Bowers is cleared, Mayer's average overstates his role.
- **Walker:** KC −1.5 in a 46.5 game. I gathered no Week 13 usage evidence for him.
- **Odunze:** Chicago is a 16.5-point favorite, so a run-heavy second half could cap him. Caleb Williams is `Q` on the CSV.
- **Falcons DST:** The cheapest DST that fits, on Cleveland's 20.5 implied total. PFF reports Shedeur Sanders starting after Watson went to IR. Atlanta's own QB (Penix, shoulder MRI) does not move the DST formula but affects field position.
- **Lines:** All lines are openers, and Wednesday–Friday practice reports post after this cutoff. Recheck before the 2026-12-13T17:30Z freeze.
