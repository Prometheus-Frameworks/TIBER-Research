"""Summarize 2026 early downs from FTN Data via nflverse and nflverse PBP/weekly rosters."""
import argparse
import csv
import gzip
from collections import Counter, defaultdict
from pathlib import Path
from statistics import mean, median

TRAITS = {
    "offense": ("motion", "play_action"),
    "defense": ("box7", "rush5"),
}
FAMILY = {
    "offense": {
        (True, True): "More motion / more play action",
        (True, False): "More motion / less play action",
        (False, True): "Less motion / more play action",
        (False, False): "Less motion / less play action",
    },
    "defense": {
        (True, True): "More seven-plus boxes / more five-plus rushes",
        (True, False): "More seven-plus boxes / fewer five-plus rushes",
        (False, True): "Fewer seven-plus boxes / more five-plus rushes",
        (False, False): "Fewer seven-plus boxes / fewer five-plus rushes",
    },
}


def read_csv(path):
    opener = gzip.open if path.suffix == ".gz" else open
    with opener(path, "rt", encoding="utf-8", newline="") as stream:
        yield from csv.DictReader(stream)


def window(row):
    week = int(row["week"])
    if 1 <= week <= 6:
        return "W01-06"
    if 7 <= week <= 10:
        return "W07-10"
    return None


def add(counter, metric, event):
    counter[metric + "_n"] += int(event)
    counter[metric + "_d"] += 1


def rate(counter, metric):
    return counter[metric + "_n"] / counter[metric + "_d"]


def collect(paths):
    chart = {}
    for row in read_csv(paths.ftn):
        if window(row):
            key = (row["nflverse_game_id"], row["nflverse_play_id"])
            if key in chart:
                raise ValueError(f"Duplicate FTN play {key}")
            chart[key] = row
    positions = {
        (r["team"], r["week"], r["gsis_id"]): r["position"]
        for r in read_csv(paths.rosters) if window(r) and r["gsis_id"]
    }
    counts = defaultdict(Counter)
    games = defaultdict(set)
    audit = Counter()
    for play in read_csv(paths.pbp):
        period = window(play)
        if not period or play["season_type"] != "REG":
            continue
        if play["play_type"] not in {"run", "pass"} or play["down"] not in {"1", "2"}:
            continue
        if play["qb_kneel"] == "1" or play["qb_spike"] == "1":
            continue
        audit["eligible_pbp"] += 1
        tagged = chart.get((play["game_id"], play["play_id"]))
        if tagged is None:
            audit["missing_ftn"] += 1
            continue
        audit["matched"] += 1
        if tagged["qb_location"] not in {"U", "S", "P"}:
            audit["unusable_qb_location"] += 1
            continue
        off_key = (play["posteam"], "offense", period)
        def_key = (play["defteam"], "defense", period)
        offense, defense = counts[off_key], counts[def_key]
        for key in (off_key, def_key):
            games[key].add(play["game_id"])
        if tagged["is_motion"] in {"TRUE", "FALSE"}:
            add(offense, "motion", tagged["is_motion"] == "TRUE")
        else:
            audit["invalid_motion"] += 1
        box = int(tagged["n_defense_box"] or 0)
        if 1 <= box <= 11:
            add(defense, "box7", box >= 7)
        else:
            audit["invalid_box"] += 1
        if play["qb_dropback"] != "1":
            continue
        audit["dropbacks"] += 1
        if tagged["is_play_action"] in {"TRUE", "FALSE"}:
            add(offense, "play_action", tagged["is_play_action"] == "TRUE")
        else:
            audit["invalid_play_action"] += 1
        rush = int(tagged["n_pass_rushers"] or 0)
        if 1 <= rush <= 11:
            add(defense, "rush5", rush >= 5)
        else:
            audit["zero_rush" if rush == 0 else "out_of_range_rush"] += 1
        rid = play["receiver_player_id"]
        pos = positions.get((play["posteam"], play["week"], rid))
        if rid and not pos:
            audit["receiver_id_without_weekly_position"] += 1
        for unit in (offense, defense):
            add(unit, "rb_target", pos == "RB")
            add(unit, "te_target", pos == "TE")
    print("Coverage", dict(audit))
    return counts, games


def summarize(counts):
    cutoffs = {}
    assigned = {}
    for side, metrics in TRAITS.items():
        teams = sorted(k[0] for k in counts if k[1:] == (side, "W01-06"))
        if len(teams) != 32:
            raise ValueError(f"Expected 32 teams for {side}, found {len(teams)}")
        for metric in metrics:
            cutoffs[side, metric] = median(rate(counts[t, side, "W01-06"], metric) for t in teams)
        for t in teams:
            for period in ("W01-06", "W07-10"):
                key = t, side, period
                flags = tuple(rate(counts[key], m) >= cutoffs[side, m] for m in metrics)
                assigned[key] = FAMILY[side][flags]
        print(side, "medians", {m: cutoffs[side, m] for m in metrics})
        print(side, "full family retained", sum(assigned[t, side, "W01-06"] == assigned[t, side, "W07-10"] for t in teams))
        for metric in metrics:
            cutoff = cutoffs[side, metric]
            same = sum((rate(counts[t, side, "W01-06"], metric) >= cutoff) ==
                       (rate(counts[t, side, "W07-10"], metric) >= cutoff) for t in teams)
            print(side, metric, "same half", same)
        for label in FAMILY[side].values():
            members = [t for t in teams if assigned[t, side, "W01-06"] == label]
            stayed = [t for t in members if assigned[t, side, "W07-10"] == label]
            print(label, members, "retained", stayed)
        for metric in ("rb_target", "te_target"):
            errors = defaultdict(list)
            for t in teams:
                obs = rate(counts[t, side, "W07-10"], metric)
                peers = [u for u in teams if u != t]
                family = [u for u in peers if assigned[u, side, "W01-06"] == assigned[t, side, "W01-06"]]
                estimates = {"own": rate(counts[t, side, "W01-06"], metric)}
                for name, members in (("league", peers), ("family", family)):
                    pool = sum((counts[u, side, "W01-06"] for u in members), Counter())
                    estimates[name] = rate(pool, metric)
                for name, estimate in estimates.items():
                    errors[name].append(abs(estimate - obs))
            print(side, metric, "MAE in percentage points", {name: round(100 * mean(v), 3) for name, v in errors.items()})
    return assigned


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for flag in ("ftn", "pbp", "rosters", "output"):
        parser.add_argument("--" + flag, required=True, type=Path)
    args = parser.parse_args()
    counts, games = collect(args)
    assigned = summarize(counts)
    fields = ["team", "side", "period", "games", "family"]
    metrics = ("motion", "play_action", "box7", "rush5", "rb_target", "te_target")
    fields.extend(m + s for m in metrics for s in ("_n", "_d"))
    with args.output.open("w", encoding="utf-8", newline="") as stream:
        writer = csv.DictWriter(stream, fields, lineterminator="\n")
        writer.writeheader()
        for key in sorted(counts):
            t, side, period = key
            row = {"team": "LAR" if t == "LA" else t, "side": side, "period": period,
                   "games": len(games[key]), "family": assigned[key]}
            for m in (*TRAITS[side], "rb_target", "te_target"):
                row[m + "_n"] = counts[key][m + "_n"]
                row[m + "_d"] = counts[key][m + "_d"]
            writer.writerow(row)


if __name__ == "__main__":
    main()
