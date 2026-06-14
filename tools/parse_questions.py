#!/usr/bin/env python3
"""Parse the 4 source markdown question banks into data/questions.raw.json.

Splits each file on '### Qn' headers, extracts question text, options A-D,
the correct answer letter (normalizing non-letter '✅ Answer: <Service>' lines
by matching against option text), explanation and keyword trick. Tags each
question with its exam domain (from the enclosing '## DOMAIN n' header) and
source file, then dedupes across files by normalized question text.
"""
import json
import re
from pathlib import Path

SRC_DIR = Path(__file__).resolve().parent.parent / "source"
OUT_DIR = Path(__file__).resolve().parent.parent / "data"

FILES = [
    ("AWS_CLF-C02_Question_Bank.md", "base"),
    ("AWS_CLF-C02_Mock2_Question_Bank.md", "mock2"),
    ("AWS_CLF-C02_Mock3_Question_Bank.md", "mock3"),
    ("AWS_CLF-C02_Mock4_Question_Bank.md", "mock4"),
]

DOMAIN_RE = re.compile(r"^##\s*DOMAIN\s*(\d)\b")
QUESTION_RE = re.compile(r"^###\s*Q\d+", re.MULTILINE)
OPTION_RE = re.compile(r"^-\s*([A-D])\.\s*(.+)$", re.MULTILINE)
ANSWER_RE = re.compile(r"\*\*✅\s*Answer:\s*(.+?)\*\*")
KEYWORD_RE = re.compile(r"\*\*🔑\s*Keyword trick:\*\*\s*(.+?)(?:\n\n|\n---|\Z)", re.DOTALL)
EXPLANATION_RE = re.compile(r"\*\*Explanation:\*\*\s*(.+?)(?:\n\n\*\*🔑|\n\n---|\Z)", re.DOTALL)


def normalize(text):
    return re.sub(r"\s+", " ", text).strip().lower()


def parse_file(path, source_tag):
    text = path.read_text(encoding="utf-8")
    lines = text.split("\n")

    # Walk lines, tracking current domain, and split into question blocks
    current_domain = None
    blocks = []  # list of (domain, block_text)
    block_lines = []
    in_block = False

    for line in lines:
        m = DOMAIN_RE.match(line)
        if m:
            current_domain = int(m.group(1))
            continue
        if QUESTION_RE.match(line):
            if in_block and block_lines:
                blocks.append((current_domain, "\n".join(block_lines)))
            block_lines = [line]
            in_block = True
            continue
        if in_block:
            block_lines.append(line)
    if in_block and block_lines:
        blocks.append((current_domain, "\n".join(block_lines)))

    questions = []
    for domain, block in blocks:
        # Question text: everything between the Q header and the first option
        q_header_end = QUESTION_RE.match(block).end()
        first_option_match = OPTION_RE.search(block)
        if not first_option_match:
            continue
        q_text = block[q_header_end:first_option_match.start()].strip()
        # remove leading markdown bold markers/newlines
        q_text = re.sub(r"^\*+|\*+$", "", q_text).strip()
        q_text = q_text.strip("*").strip()

        options = {}
        for om in OPTION_RE.finditer(block):
            options[om.group(1)] = om.group(2).strip()

        if len(options) != 4:
            continue

        am = ANSWER_RE.search(block)
        if not am:
            continue
        answer_raw = am.group(1).strip()
        answer_letter = None
        lm = re.match(r"^([A-D])\.\s*(.*)$", answer_raw)
        if lm:
            answer_letter = lm.group(1)
        else:
            # match by text similarity against options
            norm_answer = normalize(answer_raw)
            for letter, opt_text in options.items():
                norm_opt = normalize(opt_text)
                if norm_answer == norm_opt or norm_answer in norm_opt or norm_opt in norm_answer:
                    answer_letter = letter
                    break
        if not answer_letter:
            print(f"  WARNING: could not resolve answer '{answer_raw}' in: {q_text[:60]}")
            continue

        em = EXPLANATION_RE.search(block)
        explanation = em.group(1).strip() if em else ""
        explanation = re.sub(r"\s+", " ", explanation).strip()

        km = KEYWORD_RE.search(block)
        keyword_trick = km.group(1).strip() if km else ""
        keyword_trick = re.sub(r"\s+", " ", keyword_trick).strip()
        keyword_trick = keyword_trick.rstrip("-").strip()

        questions.append({
            "domain": domain,
            "question": re.sub(r"\s+", " ", q_text).strip(),
            "options": options,
            "answer": answer_letter,
            "explanation": explanation,
            "keywordTrick": keyword_trick,
            "source": source_tag,
        })
    return questions


def main():
    all_questions = []
    for filename, tag in FILES:
        path = SRC_DIR / filename
        qs = parse_file(path, tag)
        print(f"{filename}: parsed {len(qs)} questions")
        all_questions.append(qs)

    total_before = sum(len(qs) for qs in all_questions)

    # Dedupe across files by normalized question text, keep first occurrence
    seen = {}
    deduped = []
    for qs in all_questions:
        for q in qs:
            key = normalize(q["question"])
            if key in seen:
                continue
            seen[key] = True
            deduped.append(q)

    # Assign ids
    for i, q in enumerate(deduped, start=1):
        q["id"] = f"q{i:04d}"

    domain_counts = {}
    for q in deduped:
        domain_counts[q["domain"]] = domain_counts.get(q["domain"], 0) + 1

    print(f"\nTotal before dedup: {total_before}")
    print(f"Total after dedup:  {len(deduped)}")
    print("Per-domain counts after dedup:")
    for d in sorted(domain_counts, key=lambda x: (x is None, x)):
        print(f"  Domain {d}: {domain_counts[d]}")

    OUT_DIR.mkdir(exist_ok=True)
    out_path = OUT_DIR / "questions.raw.json"
    out_path.write_text(json.dumps(deduped, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nWrote {out_path}")


if __name__ == "__main__":
    main()
