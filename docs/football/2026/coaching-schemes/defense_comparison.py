"""Reproduce the Rams/Cardinals third-down defensive comparison from nflverse CSVs."""
import argparse
import csv
import gzip
from collections import defaultdict
from pathlib import Path


def read_rows(path):
    opener = gzip.open if path.suffix == ".gz" else open
    with opener(path, "rt", encoding="utf-8") as stream:
        yield from csv.DictReader(stream)


def rush_bin(raw):
    if not raw or not raw.isdecimal():
        return "unknown"
    rushers = int(raw)
    if not 1 <= rushers <= 11:
        return "unknown"
    if rushers == 4:
        return "four"
    if rushers >= 5:
        return "five-plus"
    return "under four"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="Directory with ftn26.csv, pbp26.csv.gz and rosters26.csv")
    parser.add_argument("--close-medium", action="store_true", help="Restrict to 5–9 yards to go and a margin of at most eight at the snap")
    args = parser.parse_args()
    directory = args.directory
    positions = defaultdict(set)
    for row in read_rows(directory / "rosters26.csv"):
        if row["gsis_id"] and row["position"]:
            positions[row["gsis_id"]].add(row["position"])
    rush_counts = {}
    for row in read_rows(directory / "ftn26.csv"):
        key = row["nflverse_game_id"], row["nflverse_play_id"]
        if key in rush_counts:
            raise ValueError(f"Duplicate FTN key {key}")
        rush_counts[key] = row["n_pass_rushers"]
    # Only completed, competitive pass/run plays. Scrambles and sacks count as dropbacks.
    groups = defaultdict(list)
    seen = set()
    for row in read_rows(directory / "pbp26.csv.gz"):
        if (row["season"] != "2026" or row["season_type"] != "REG"
            or not 1 <= int(row["week"]) <= 10 or row["defteam"] not in {"ARI", "LA"}
            or row["down"] != "3" or float(row["ydstogo"]) < 5 or row["qb_dropback"] != "1"
            or row["play_type"] not in {"pass", "run"} or row["play_deleted"] == "1"
            or row["qb_spike"] == "1" or row["two_point_attempt"] == "1"):
            continue
        if args.close_medium and (float(row["ydstogo"]) > 9 or abs(float(row["score_differential"])) > 8):
            continue
        key = row["game_id"], row["play_id"]
        if key in seen:
            raise ValueError(f"Duplicate PBP key {key}")
        seen.add(key)
        rushers = rush_bin(rush_counts.get(key))
        target_id = row["receiver_player_id"]
        position = positions.get(target_id, set())
        if target_id and len(position) != 1:
            raise ValueError(f"Unresolved position for target {target_id} on {key}")
        phase = "head-to-head W" + row["week"] if row["posteam"] in {"ARI", "LA"} else "other opponents"
        groups[row["defteam"], phase, rushers].append((
            row["game_id"], bool(target_id), position == {"RB"}, position == {"TE"},
            row["sack"] == "1" or row["qb_scramble"] == "1"
        ))
    print("defense,window,rush,dropbacks,games,identified_targets,rb_targets,te_targets,sacks_or_scrambles")
    for (defense, phase, category), plays in sorted(groups.items()):
        fields = [defense, phase, category, len(plays), len({p[0] for p in plays})]
        fields.extend(sum(p[i] for p in plays) for i in range(1, 5))
        print(",".join(map(str, fields)))


if __name__ == "__main__":
    main()
