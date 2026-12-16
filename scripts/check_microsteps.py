#!/usr/bin/env python3
"""Check stable IDs and micro-step coverage in both content languages."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def load(language):
    data = json.loads((ROOT / f"content/data.{language}.json").read_text(encoding="utf-8"))
    extra = json.loads((ROOT / f"content/extras.{language}.json").read_text(encoding="utf-8"))
    ids = {f"{p['id']}/s{s['n']}" for p in data["projects"] for phase in p["phases"] for s in phase["steps"]}
    coverage = {}
    for key in ids:
        ticket = extra[key]
        assert len(ticket["micro"]) == len(ticket["sub"]), key
        for group in ticket["micro"]:
            assert len(group) >= 2 and all(isinstance(line, str) and line.strip() for line in group), key
        coverage[key] = [len(group) for group in ticket["micro"]]
    return coverage

ro, en = load("ro"), load("en")
assert ro == en, "Micro-step IDs must remain aligned between languages"
assert len(ro) == 53
assert sum(len(groups) for groups in ro.values()) == 232
assert sum(sum(groups) for groups in ro.values()) == 464
print("OK: 53 tickets, 232 substeps, 464 microsteps in both languages.")
