"""Print 2026 regular-season Weeks 1–10 early-down dropback counts by documented caller stint."""
import argparse
import csv
import gzip
from collections import Counter, defaultdict
from pathlib import Path


# First game week under the later caller. A later start past Week 10 has no observations.
CHANGES = [
    ("DEN", "offense", 5, "Davis Webb", "Sean Payton"),
    ("HOU", "defense", 5, "Matt Burke", "DeMeco Ryans"),
    ("CAR", "defense", 9, "Ejiro Evero", "Todd Wash"),
    ("DAL", "defense", 11, "Christian Parker", "Mike Pettine"),
    ("NYJ", "defense", 10, "Aaron Glenn", "Brian Duker"),
]


def read_csv(path):
    opener = gzip.open if path.suffix == ".gz" else open
    with opener(path, "rt", encoding="utf-8", newline="") as stream:
        yield from csv.DictReader(stream)


def event_pair(side, chart):
    if chart is None or chart["qb_location"] not in {"U", "S", "P"}:
        return None
    if side == "offense":
        values = (chart["is_motion"], chart["is_play_action"])
        if all(v in {"TRUE", "FALSE"} for v in values):
            return tuple(v == "TRUE" for v in values)
        return None
    box = int(chart["n_defense_box"] or 0)
    rush = int(chart["n_pass_rushers"] or 0)
    if 1 <= box <= 11 and 1 <= rush <= 11:
        return box >= 7, rush >= 5
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pbp", type=Path, help="nflverse play_by_play_2026 CSV or CSV.GZ")
    parser.add_argument("ftn", type=Path, help="FTN ftn_charting_2026 CSV or CSV.GZ")
    args = parser.parse_args()
    chart = {}
    for row in read_csv(args.ftn):
        if row["season"] == "2026" and 1 <= int(row["week"]) <= 10:
            key = row["nflverse_game_id"], row["nflverse_play_id"]
            if key in chart:
                raise ValueError(f"duplicate FTN key {key}")
            chart[key] = row

    counts = defaultdict(Counter)
    known_games = defaultdict(set)
    seen = set()
    for row in read_csv(args.pbp):
        week = int(row["week"])
        if (row["season"] != "2026" or row["season_type"] != "REG" or not 1 <= week <= 10
                or row["down"] not in {"1", "2"} or row["play_type"] not in {"pass", "run"}
                or row["qb_dropback"] != "1" or row["play_deleted"] == "1"
                or any(row[k] == "1" for k in ("qb_kneel", "qb_spike", "two_point_attempt"))):
            continue
        key = row["game_id"], row["play_id"]
        if key in seen:
            raise ValueError(f"duplicate PBP key {key}")
        seen.add(key)
        for team, side, switch, before, after in CHANGES:
            if row["posteam" if side == "offense" else "defteam"] != team:
                continue
            stint = team, before if week < switch else after
            c = counts[stint]
            known_games[stint].add(row["game_id"])
            c["eligible"] += 1
            pair = event_pair(side, chart.get(key))
            if pair is not None:
                c["chartable"] += 1
                c["first"] += pair[0]
                c["second"] += pair[1]

    print("team,side,caller,games,eligible_dropbacks,chartable_dropbacks,first_event,second_event")
    for team, side, switch, before, after in CHANGES:
        for caller in (before, after):
            stint = team, caller
            c = counts[stint]
            print(team, side, caller, len(known_games[stint]), c["eligible"], c["chartable"],
                  c["first"], c["second"], sep=",")


if __name__ == "__main__":
    main()
