#!/usr/bin/env python3
"""Extract the keyword cheat-sheet tables from all 4 source markdown files,
dedupe by keyword phrase (case-insensitive), and write data/keywords.json."""
import json
import re
from pathlib import Path

SRC_DIR = Path(__file__).resolve().parent.parent / "source"
OUT_DIR = Path(__file__).resolve().parent.parent / "data"

FILES = [
    "AWS_CLF-C02_Question_Bank.md",
    "AWS_CLF-C02_Mock2_Question_Bank.md",
    "AWS_CLF-C02_Mock3_Question_Bank.md",
    "AWS_CLF-C02_Mock4_Question_Bank.md",
]

ROW_RE = re.compile(r"^\|\s*\*\*(.+?)\*\*\s*\|\s*(.+?)\s*\|$")


def main():
    rows = []  # list of (phrase, service)
    for filename in FILES:
        text = (SRC_DIR / filename).read_text(encoding="utf-8")
        # Find the keyword table section
        m = re.search(r"^## .*KEYWORD.*$", text, re.MULTILINE)
        if not m:
            continue
        section = text[m.end():]
        # stop at next '---' line
        end = section.find("\n---")
        if end != -1:
            section = section[:end]
        for line in section.split("\n"):
            rm = ROW_RE.match(line.strip())
            if not rm:
                continue
            phrase, service = rm.group(1).strip(), rm.group(2).strip()
            if phrase.lower() in ("keyword / phrase",) or service.lower() in ("always think",):
                continue
            if set(phrase) <= {"-", " "}:
                continue
            service = service.strip("*").strip()
            rows.append((phrase, service))

    # Dedupe by normalized phrase, keep first occurrence
    seen = set()
    deduped = []
    for phrase, service in rows:
        key = re.sub(r"\s+", " ", phrase).strip().lower()
        if key in seen:
            continue
        seen.add(key)
        deduped.append({"phrase": phrase, "service": service})

    print(f"Total rows found: {len(rows)}")
    print(f"After dedup: {len(deduped)}")

    OUT_DIR.mkdir(exist_ok=True)
    out_path = OUT_DIR / "keywords.json"
    out_path.write_text(json.dumps(deduped, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {out_path}")


if __name__ == "__main__":
    main()
