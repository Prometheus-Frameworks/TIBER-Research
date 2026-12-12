"""Replay the two weekly target-allocation comparisons using standard-library Python."""
import argparse
import csv
import gzip
from collections import Counter, defaultdict
from pathlib import Path


def read_rows(path):
    opener = gzip.open if path.suffix == ".gz" else open
    with opener(path, "rt", newline="", encoding="utf-8-sig") as stream:
        yield from csv.DictReader(stream)


def window(week):
    return "W1-6" if int(week) <= 6 else "W7-10"


def indexed_charts(path):
    chart = {}
    for row in read_rows(path):
        if row["season"] != "2026" or not 1 <= int(row["week"]) <= 10:
            continue
        key = (row["nflverse_game_id"], row["nflverse_play_id"])
        if key in chart:
            raise ValueError(f"Ambiguous FTN play: {key}")
        chart[key] = row
    return chart


def team_targets(chart_path, pbp_path):
    chart = indexed_charts(chart_path)
    targets = []
    seen = set()
    for p in read_rows(pbp_path):
        if p["season_type"] != "REG" or p["season"] != "2026" or not 1 <= int(p["week"]) <= 10:
            continue
        if p["play_type"] != "pass" or p["pass_attempt"] != "1" or not p["receiver_player_id"]:
            continue
        if p["play_deleted"] == "1" or p["two_point_attempt"] == "1" or p["down"] not in {"1", "2", "3", "4"}:
            continue
        key = (p["game_id"], p["play_id"])
        if key in seen:
            raise ValueError(f"Duplicated target: {key}")
        seen.add(key)
        distance = int(p["ydstogo"])
        context = (min(int(p["down"]), 3), "short" if distance <= 3 else "medium" if distance <= 9 else "long")
        targets.append((p, chart.get(key, {}), context))
    return targets


def assignments(targets):
    player_counts = defaultdict(Counter)
    names = defaultdict(Counter)
    for p, _, _ in targets:
        if window(p["week"]) == "W1-6":
            player_counts[p["posteam"]][p["receiver_player_id"]] += 1
            names[p["receiver_player_id"]][p["receiver_player_name"]] += 1
    leaders = {team: min(counts, key=lambda pid: (-counts[pid], pid)) for team, counts in player_counts.items()}
    trials = defaultdict(list)
    for p, chart, context in targets:
        motion = chart.get("is_motion")
        group = window(p["week"])
        if motion in ("FALSE", "TRUE"):
            team = p["posteam"]
            trials["offense", team].append((group, context, motion == "TRUE", p["receiver_player_id"] == leaders[team]))
        rushers = chart.get("n_pass_rushers", "")
        if rushers.isdigit() and 1 <= int(rushers) <= 11 and p["air_yards"] not in ("", "NA"):
            trials["defense", p["defteam"]].append((group, context, int(rushers) >= 5, float(p["air_yards"]) < 5))
    return leaders, names, trials


def smoothed(hits, total, prior):
    return (hits + 10 * prior) / (total + 10)


def evaluate(events):
    counts, totals = Counter(), Counter()
    exposures, hits = Counter(), Counter()
    for period, context, tag, result in events:
        exposures[period, tag] += 1
        hits[period, tag] += result
        if period == "W1-6":
            for band in [(), (context,), (context, tag)]:
                totals[band] += 1
                counts[band] += result
    base = counts[()] / totals[()]
    errors = [0.0, 0.0, 0.0]
    for period, context, tag, result in events:
        if period == "W7-10":
            situational = smoothed(counts[(context,)], totals[(context,)], base)
            conditional = smoothed(counts[context, tag], totals[context, tag], situational)
            for index, probability in enumerate([base, situational, conditional]):
                errors[index] += (probability - result) ** 2
    return exposures, hits, errors


def compare(chart_path, pbp_path, output):
    targets = team_targets(chart_path, pbp_path)
    leaders, names, trials = assignments(targets)
    assert len(leaders) == 32 and len(trials) == 64
    totals, error_sums = Counter(), defaultdict(lambda: [0.0] * 3)
    print(f"Named intended-target passes meeting PBP filters before chart join: {len(targets)}")
    with output.open("w", newline="", encoding="utf-8") as stream:
        fields = ["team", "side", "period", "condition", "player_id", "player", "events", "eligible_targets"]
        writer = csv.DictWriter(stream, fieldnames=fields, lineterminator="\n")
        writer.writeheader()
        for (side, team), events in sorted(trials.items()):
            exposures, hits, errors = evaluate(events)
            player_id = leaders[team] if side == "offense" else ""
            for period in ("W1-6", "W7-10"):
                for tag in (False, True):
                    conditions = ("no_motion", "motion") if side == "offense" else ("1_to_4_rushers", "5_to_11_rushers")
                    writer.writerow(dict(team="LAR" if team == "LA" else team, side=side, period=period, condition=conditions[int(tag)],
                                         player_id=player_id, player=names[player_id].most_common(1)[0][0] if player_id else "",
                                         events=hits[period, tag], eligible_targets=exposures[period, tag]))
                    totals[side, period] += exposures[period, tag]
            for i, error in enumerate(errors):
                error_sums[side][i] += error
    for side in ("offense", "defense"):
        holdout = totals[side, "W7-10"]
        scores = [round(value / holdout, 7) for value in error_sums[side]]
        print(f"{side}: fit {totals[side, 'W1-6']}, holdout {holdout}, Brier [team, situation, situation + trait] {scores}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for arg in ["ftn_charting", "play_by_play", "output_csv"]:
        parser.add_argument(arg, type=Path)
    args = parser.parse_args()
    compare(args.ftn_charting, args.play_by_play, args.output_csv)
