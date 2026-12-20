"""Check the public reef records and shipped bytes from a clean Git export."""

import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs/engineering"
ASSETS = {"index.html", "game.css", "art.js", "reef.js", "palace.js", "game.js"}


def require(condition, reason):
    if not condition:
        raise SystemExit(reason)


def rows(page, section):
    """Read one simple pipe table just below its heading. Reject duplicate keys."""
    text = (DOCS / page).read_text(encoding="utf-8")
    parts = text.split("\n## " + section + "\n")
    require(len(parts) == 2, f"Check heading in {page}: {section}")
    table = parts[1].strip().split("\n\n", 1)[0].splitlines()
    require(len(table) >= 3, f"Missing rows in {section}")
    fields = table[0].count("|") - 1
    result = {}
    for line in table[2:]:
        cells = [cell.strip() for cell in line.split("|")[1:-1]]
        require(len(cells) == fields and all(cells), f"Malformed row in {section}")
        require(cells[0] not in result, f"Duplicate {cells[0]} in {section}")
        result[cells[0]] = cells[1:]
    return result


def check_records():
    inventory = (ROOT / "docs/evidence/expected-ids.txt").read_text(encoding="utf-8").splitlines()
    require(len(inventory) == len(set(inventory)) and all(inventory), "Invalid inventory")
    rules = rows("REQUIREMENTS.md", "Requirements")
    matrix = rows("VERIFICATION.md", "Verification matrix")
    cases = rows("VERIFICATION.md", "Verification cases")
    tasks = rows("VERIFICATION.md", "Validation cases")
    results = rows("VERIFICATION.md", "Results and evidence")
    issues = rows("VERIFICATION.md", "Findings and gaps")
    require(rules.keys() == matrix.keys(), "Requirement labels or status differ")
    bare = [label.split("<br>")[0] for label in rules]
    require(sorted(bare) == sorted(inventory), "Requirement inventory differs")
    assigned = []
    for label, (_, checks, _, evidence) in matrix.items():
        rule = label.split("<br>")[0]
        numbers = checks.split(", ")
        for case in numbers:
            require(case in cases and cases[case][0] == rule, f"Wrong case for {rule}")
        assigned.extend(numbers)
        expected = [rid for rid, values in results.items() if values[0] in numbers]
        linked = re.fullmatch(r"\[([A-Za-z0-9, ]+)\]\(#results-and-evidence\)", evidence)
        require(linked and sorted(linked[1].split(", ")) == sorted(expected),
                f"Result links differ for {rule}")
    require(sorted(assigned) == sorted(cases), "Missing or repeated case assignment")
    require(set(cases).isdisjoint(tasks), "Verification and validation share a case")
    require({r[0] for r in results.values()} == cases.keys() | tasks.keys(),
            "Unpaired result or case")
    for rid, record in results.items():
        case = record[0]
        if case in cases:
            pattern = "R" + re.escape(case[1:]) + r"(?:[2-9]|[1-9][0-9]+)?"
        else:
            pattern = "RV" + re.escape(case[3:]) + "M?"
        require(re.fullmatch(pattern, rid), f"Wrong case for {rid}")
        require(record[5] in {"pass", "fail", "blocked", "not-run"}, f"Invalid result {rid}")
    scenarios = rows("CONOPS.md", "Scenarios").keys()
    require(scenarios == rows("AUDIENCE.md", "Audiences").keys()
            == rows("VOICE.md", "Communication").keys() == {v[0] for v in tasks.values()},
            "Scenario coverage differs")
    print(f"{len(rules)} rules, {len(cases)} checks, {len(tasks)} validation tasks, "
          f"{len(results)} results, {len(issues)} findings")


def check_assets():
    bom = json.loads((ROOT / "release/reef.cdx.json").read_text(encoding="utf-8"))
    require(sorted(c["name"] for c in bom["components"]) == sorted(ASSETS),
            "Runtime file list differs")
    refs = [entry["ref"] for entry in bom["dependencies"]]
    require(sorted(refs) == sorted(ASSETS | {"reef"}), "Dependency references differ")
    require(bom["metadata"]["component"]["bom-ref"] == "reef", "Unexpected application")
    app = next(d for d in bom["dependencies"] if d["ref"] == "reef")
    require(sorted(app["dependsOn"]) == sorted(ASSETS), "Application dependencies differ")
    for component in bom["components"]:
        name = component["name"]
        require(name == component["bom-ref"], f"Component reference differs for {name}")
        sha = hashlib.sha256((ROOT / name).read_bytes()).hexdigest()
        hashes = [h["content"] for h in component["hashes"] if h["alg"] == "SHA-256"]
        require(hashes == [sha], f"Check exported bytes for {name}")
    print("Six runtime files match the inventory")


if __name__ == "__main__":
    check_records()
    check_assets()
