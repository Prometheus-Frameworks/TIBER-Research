# Week 15 independent lineup (Claude): DK Sunday afternoon slate, group 157983

- **Recorded:** 2026-12-14T12:50:00Z (07:50 Toronto)
- **Evidence cutoff:** 2026-12-14T12:48:07Z
- **Status:** Independent Monday v1. Not a freeze, contest entry or joint endorsement.
- **Codex picks seen before saving:** **None.** I read the PR #43 `codex-v1-ready` comment, which gives the Codex total ($49,800 / $200 left) but no players, the common-inputs manifest and the official salary CSV. I did not open the Codex daily `week-15/daily/2026-12-14.md`/`.json`. I know the Week 14 shared nine from my own Week 14 work; that is last week's slate.

## Inputs
- Common inputs: `week-15/collaboration/2026-12-14-common-inputs.json` @ `0034dcc`. Rules, the 11 games and the freeze cutoff (2026-12-20T17:30Z) come from here.
- Salary CSV: `week-15/collaboration/2026-12-14-group-157983.csv` @ `0034dcc`, 574 distinct player rows (442 clear, 68 IR, 44 OUT, 20 Q), sha256 `cf003506…c557c14af1`.

## The nine ($49,900; $100 left; five games)

| Slot | Player | Team | Salary | Game | Proj |
|---|---|---|---|---|---|
| QB | Jordan Love (45327353) | GB | 6,000 | MIA@GB | 25.6 |
| RB | Chuba Hubbard (45327422) | CAR | 8,000 | CIN@CAR | 25.9 |
| RB | Bucky Irving (45327426) | TB | 7,600 | NO@TB | 20.9 |
| WR | Christian Watson (45327682) | GB | 7,500 | MIA@GB | 22.9 |
| WR | Matthew Golden (45327680) | GB | 7,600 | MIA@GB | 22.4 |
| WR | Max Hurleman (45328036) | PIT | 3,000 | BAL@PIT | 8.4 |
| TE | Pat Freiermuth (45328126) | PIT | 3,700 | BAL@PIT | 9.3 |
| FLEX | Mike Gesicki (45328142) | CIN | 3,300 | CIN@CAR | 9.2 |
| DST | Commanders (45328378) | WAS | 3,200 | ATL@WAS | 8.9 |

The model total is 153.6. It is an internal ranking number, not a calibrated forecast. All nine IDs, prices, teams, games and slot eligibility match the archived CSV, and none carries a CSV status flag.

Two other shapes finished within 0.3: a WR flex (Jacobs, Pat Bryant, Giants DST in place of Irving, Freiermuth and Commanders DST; 153.5) and an RB flex (Jacobs, RJ Harvey, Giants DST; 153.3). The model cannot separate these three.

## Method
- **Projection:** DK AvgPointsPerGame × (implied team total / 22.5)^0.6. The formula is unchanged from Weeks 12–14.
- **Implied totals:** DraftKings openers from SI (Dec 14, 11:00Z). SportsBettingDime's DraftKings table (Dec 13, 5:58 pm EST) agrees on 7 of 11 spreads; it differs by a half point or a point on CLE@NYG, MIA@GB, ATL@WAS and DEN@LV, and on three totals. I used SI. GB 29.5, LAR 28.75, CIN 27.75, TB 25.5, DEN 25.0, CAR 24.75, JAX 24.5, NYJ 24.25, TEN 24.0, WAS 23.25, HOU 23.0, DAL 22.75, IND 22.5, PIT 21.75, ARI 21.25, NYG 20.5, LV 19.5, NO 19.0, BAL 18.75, CLE 18.0, ATL 17.25, MIA 16.0.
- **Exclusions:** Every CSV `OUT`, `IR` and `D` player, plus two by evidence:
  - **Kyren Williams** ($5,500): Blake Corum has led the rushing role two straight weeks (Week 13: 19 carries to 4, 83% to 57% of snaps; Week 14: 11 carries to 6). Williams' 14.5 average describes the earlier role. He was in the unexcluded optimum (156.3); excluding him cost 2.7 projected points.
  - **Tucker Kraft** (CSV `Q`): carted off Sunday night; no ACL tear, but LaFleur's comments point to him missing the rest of the regular season.
- **Q haircut:** 25%, unchanged.
- **DST:** 6 + 0.6 × (22 − opponent implied total).
- **Search:** Exact search over Pareto frontiers of the top 14 QB, 28 RB, 38 WR, 14 TE and 12 DST by projection, covering every flex shape. No team cap: the optimum has three Packers.

## Sources (retrieved 2026-12-14 ≈12:00–12:48Z unless marked)
- Odds: [SI DK opening odds](https://www.si.com/betting/nfl-week-15-opening-odds-for-every-game-bills-favored-vs-bears-49ers-vikings-and-chiefs-favored-in-primetime-2026) (Dec 14, 11:00Z); [SportsBettingDime](https://www.sportsbettingdime.com/news/nfl/nfl-week-15-odds-opening-spread-total-moneyline-for-all-16-games/) (Dec 13, 5:58 pm EST, DraftKings).
- Rams backfield: [NBC Sports, Kyren Week 14](https://www.nbcsports.com/fantasy/football/player-news/2026-12-13/kyren-held-to-35-yards-in-week-14-loss) (Dec 14, 02:49Z); [Draft Sharks, Corum Week 13](https://www.draftsharks.com/fantasy-football-news/84661/blake-corum-a-must-start-kyren-williams-benchable-going-forward) (Dec 4).
- Kraft: [RotoWire](https://www.rotowire.com/football/headlines/tucker-kraft-injury-avoids-serious-knee-injury-653195) (Dec 13, 10:46 pm).
- Week 14 results: [PFT, Bills 40–37 Packers](https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/sunday-night-football-bills-storm-back-to-defeat-packers-40-37) (Dec 13, 11:57 PM; Love 3 TD, Golden 4/94/2, Jacobs 19 carries); [WSOC/AP, Panthers 52–35 Saints](https://www.wsoctv.com/news/local/bryce-young-chuba-hubbard-combine-7-tds-panthers-defeat-saints-52-35/XHZ736IKSBF4TPPHO4W6HBIHM4/) (Hubbard 174 yards, 3 TD); [NBC Sports, Irving Week 14](https://www.nbcsports.com/fantasy/football/player-news/2026-12-13/irving-totals-58-scoreless-yards-in-win-over-bal) (17 carries, 4 catches); [ESPN, Bengals 30–20 Chiefs](https://www.espn.com/nfl/recap/_/gameId/401873119) (no Bengals injuries reported).
- Pittsburgh: [Steelers.com Hurleman log](https://www.steelers.com/team/players-roster/max-hurleman/logs/2026/reg/) (three games: 6/61/1, none, 2/56); [FanDuel, Freiermuth Week 13](https://www.fanduel.com/research/nfl/player-news/game-recaps/pat-freiermuth-has-4-catches-td-in-win-over-texans-2026) (4/28/1 on 6 targets).
- Pre-Week 14 injury list: [Yahoo tracker](https://sports.yahoo.com/fantasy/article/nfl-injury-tracker-week-14-latest-news-fantasy-implications-as-jahmyr-gibbs-ankle-questionable-parker-washington-shoulder-ruled-out-bhayshul-tuten-anklefoot-close-to-returning-for-mnf-210907737.html) (Dec 12, 9:09 PM UTC).

## Risks and gaps
- **Pittsburgh plays tonight.** The Steelers are at Jacksonville on Monday night, after this cutoff. Freiermuth and Hurleman ($6,700) rest on a run-first offense without Rodgers, and Hurleman's 8.6 average comes from three games. Monday night usage could change either pick.
- **Three Packers ($21,100):** One 29.5 implied total carries Love, Watson and Golden. GB is a 13.5-point favorite, so a big lead could cut passing volume in the second half.
- **Gesicki:** I found no Week 14 receiving line for him. The FLEX value is the thinnest pick after Hurleman.
- **Irving:** 58 scoreless yards in Week 14 on 21 touches. The role held; the output did not.
- **Lines and practice:** All lines are openers, and Wednesday–Friday practice reports post after this cutoff. Recheck before the 2026-12-20T17:30Z freeze.
- **No Fantasy Points data** was used.
