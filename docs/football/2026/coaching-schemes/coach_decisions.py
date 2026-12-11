"""Count completed fourth-and-short decisions by team and head coach from nflverse PBP."""
import argparse
import csv
import gzip
from collections import Counter, defaultdict
from pathlib import Path


def is_candidate(play):
    if play["down"] != "4" or play["ydstogo"] not in {"1", "2"} or play["qtr"] not in {"1", "2", "3", "4"}:
        return False
    needed = ("yardline_100", "score_differential", "half_seconds_remaining")
    if any(play[k] == "" for k in needed):
        return False
    return (30 <= int(play["yardline_100"]) <= 60
            and abs(float(play["score_differential"])) <= 8
            and int(play["half_seconds_remaining"]) > 120)


def classify(play):
    if play["play_deleted"] == "1" or play["play_type"] == "no_play":
        return "nullified"
    if any(play[k] == "1" for k in ("two_point_attempt", "qb_spike", "qb_kneel", "aborted_play")):
        return "other_excluded"
    if play["play_type"] == "punt" and play["punt_attempt"] == "1":
        return "punt"
    if play["play_type"] == "field_goal" and play["field_goal_attempt"] == "1":
        return "field_goal"
    if play["play_type"] in {"run", "pass"} and play["punt_attempt"] != "1" and play["field_goal_attempt"] != "1":
        return "go"
    return "other_excluded"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pbp", type=Path)
    parser.add_argument("output_csv", type=Path)
    args = parser.parse_args()
    counts = defaultdict(Counter)
    games = defaultdict(set)
    seen = set()
    opener = gzip.open if args.pbp.suffix == ".gz" else open
    with opener(args.pbp, "rt", encoding="utf-8", newline="") as stream:
        for play in csv.DictReader(stream):
            if play["season"] != "2026" or play["season_type"] != "REG" or not 1 <= int(play["week"]) <= 10:
                continue
            for side in ("home", "away"):
                key = play[side + "_team"], play[side + "_coach"]
                games[key].add(play["game_id"])
            if not is_candidate(play):
                continue
            play_id = play["game_id"], play["play_id"]
            if play_id in seen:
                raise ValueError(f"Duplicate candidate play {play_id}")
            seen.add(play_id)
            if play["posteam"] == play["home_team"]:
                side = "home"
            elif play["posteam"] == play["away_team"]:
                side = "away"
            else:
                raise ValueError(f"Possession team missing or inconsistent on {play_id}")
            c = counts[play["posteam"], play[side + "_coach"]]
            decision = classify(play)
            c[decision] += 1
            if decision == "go":
                if play["fourth_down_converted"] == "1":
                    c["converted"] += 1
                elif play["fourth_down_failed"] == "1":
                    c["failed"] += 1
                else:
                    c["unresolved"] += 1

    with args.output_csv.open("w", encoding="utf-8", newline="") as stream:
        out = csv.writer(stream, lineterminator="\n")
        out.writerow(["team", "head_coach", "games", "candidate_rows", "nullified_rows",
                      "other_excluded", "decisions", "go", "punt", "field_goal", "go_rate",
                      "go_converted", "go_failed", "go_unresolved"])
        for key in sorted(games):
            team, coach = key
            c = counts[key]
            n = sum(c[option] for option in ("go", "punt", "field_goal"))
            total_rows = n + c["nullified"] + c["other_excluded"]
            out.writerow(["LAR" if team == "LA" else team, coach, len(games[key]), total_rows,
                          c["nullified"], c["other_excluded"], n, c["go"], c["punt"], c["field_goal"],
                          f'{c["go"] / n:.4f}' if n else "", c["converted"], c["failed"], c["unresolved"]])


if __name__ == "__main__":
    main()
