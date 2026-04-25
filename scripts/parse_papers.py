"""
Parses all Edexcel AS Chemistry Paper 1 PDFs (QP + MS) for 2016-2024.
Outputs public/questions.json used by the Next.js app.
"""

import pdfplumber
import json
import re
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

BASE = r"C:\Users\hanim\OneDrive\Desktop\sabrin\sabrin123\public\papers"
OUT  = r"C:\Users\hanim\OneDrive\Desktop\sabrin\sabrin123\lib\questions.json"
YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024]

# ── Topic classification ──────────────────────────────────────────────────────
TOPIC_KEYWORDS = {
    1: [  # Formulae, Equations & Amount of Substance
        "mole", "mol ", "n = m", "n=m", "concentration", "titration", "titre",
        "yield", "atom economy", "ideal gas", "pv = nrt", "pv=nrt",
        "empirical formula", "molecular formula", "avogadro", "dm3", "dm−3",
        "volumetric flask", "burette", "pipette", "relative molecular mass",
        "relative formula mass", "stoichiom", "molar mass", "molar volume",
        "percentage yield", "amount of substance", "formulae", "equation",
        "ionic equation", "half equation", "balanced", "ions in", "number of moles",
        "calculate the mass", "calculate the number", "mass of",
    ],
    2: [  # Atomic Structure & Periodic Table
        "isotope", "electron configuration", "electronic configuration",
        "ionisation energy", "first ionisation", "successive ionisation",
        "atomic radius", "atomic number", "mass number", "subshell",
        "orbital", "periodic trend", "flame test", "electronic transition",
        "mass spectrometer", "mass spectrometry", "relative atomic mass",
        "nucleus", "proton", "neutron", "shell", "period ", "group ",
        "atomic structure", "absorption spectrum", "emission spectrum",
        "periodic table", "electronegativity trend",
    ],
    3: [  # Bonding & Structure
        "ionic bond", "covalent bond", "metallic bond", "vsepr",
        "bond angle", "molecular shape", "polar", "electronegativity",
        "london force", "van der waals", "hydrogen bond", "intermolecular",
        "giant ionic", "giant covalent", "giant metallic", "delocalised",
        "dot-and-cross", "dot and cross", "dative", "coordinate bond",
        "tetrahedral", "trigonal", "linear bond", "octahedral", "bent shape",
        "bond length", "lattice", "structure and bonding", "simple molecular",
        "simple covalent", "bonding in", "type of bonding",
    ],
    4: [  # Introductory Organic Chemistry: Alkanes & Alkenes
        "alkane", "alkene", "organic", "isomer", "isomerism",
        "free radical", "electrophilic addition", "polymer", "polymerisation",
        "hydrocarbon", "methane", "ethane", "propane", "butane",
        "ethene", "propene", "bromine water", "e/z", "homologous",
        "functional group", "iupac", "mechanism", "halogenoalkane",
        "structural formula", "displayed formula", "skeletal formula",
        "combustion of", "complete combustion", "incomplete combustion",
        "curly arrow", "initiation", "propagation", "termination",
    ],
}

def classify_topic(text: str) -> int:
    """Return topic ID (1–4) with highest keyword score. Default 1."""
    low = text.lower()
    scores = {}
    for tid, kws in TOPIC_KEYWORDS.items():
        scores[tid] = sum(1 for kw in kws if kw in low)
    best = max(scores, key=scores.get)
    return best if scores[best] > 0 else 1


# ── Text cleaning ─────────────────────────────────────────────────────────────
NOISE = re.compile(
    r"(PhysicsAndMathsTutor\.com"
    r"|DO\s+NOT\s+WRITE\s+IN\s+THIS\s+AREA"
    r"|AERA\s+SIHT\s+NI\s+ETIRW\s+TON\s+OD"
    r"|Turn over"
    r"|\*P\d+[A-Z]\d+\*"
    r"|P\d+[A-Z]\d+"
    r"|BLANK PAGE"
    r"|\(cid:\d+\))"
    , re.IGNORECASE,
)
DOTLINE = re.compile(r"\.{5,}")

def strip_private(t: str) -> str:
    return "".join(c for c in t if not (0xE000 <= ord(c) <= 0xF8FF))

def clean(text: str) -> str:
    text = NOISE.sub("", text)
    text = DOTLINE.sub("", text)
    text = strip_private(text)
    # Remove lone page numbers at start of line
    text = re.sub(r"^\s*\d{1,2}\s*$", "", text, flags=re.MULTILINE)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


# ── QP parsing ────────────────────────────────────────────────────────────────
def extract_qp_text(year: int) -> str:
    path = os.path.join(BASE, f"{year}-qp.pdf")
    pages = []
    with pdfplumber.open(path) as pdf:
        for page in pdf.pages:
            t = page.extract_text()
            if t:
                pages.append(clean(t))
    return "\n\n".join(pages)


def parse_questions_from_qp(text: str, year: int) -> list[dict]:
    """
    Split QP text into individual question objects.
    Returns list of {year, questionNumber, partLabel, fullText, marks, topicId}
    """
    results = []
    _seq = [0]  # mutable counter for unique IDs

    def next_id():
        _seq[0] += 1
        return f"{year}-{_seq[0]}"

    # ── Find top-level question boundaries ────────────────────────────────────
    # Pattern: line starting with a lone digit (1–15) followed by text
    # We match "1 " or "1\n" at start of a line
    q_split = re.split(r"\n(?=(\d{1,2})\s+(?![\d\)]))", text)

    # Rebuild blocks
    blocks = []
    i = 0
    while i < len(q_split):
        chunk = q_split[i]
        # Check if chunk starts with a question number
        m = re.match(r"^(\d{1,2})\s+", chunk)
        if m:
            qnum = int(m.group(1))
            if 1 <= qnum <= 15:
                blocks.append((qnum, chunk))
        i += 1

    if not blocks:
        # fallback: treat whole text as one block
        blocks = [(0, text)]

    for qnum, block in blocks:
        block = block.strip()
        # Remove leading question number
        block = re.sub(r"^\d{1,2}\s+", "", block, count=1)

        # Extract intro line (before first sub-part)
        intro_match = re.match(r"^(.+?)(?=\n\((?:a|b|i)\)|\nA\s|\Z)", block, re.DOTALL)
        intro = intro_match.group(1).strip() if intro_match else block[:200]

        # Try to find sub-parts
        # Pattern: (a), (b), ..., (a)(i), (a)(ii), etc.
        sub_pattern = re.compile(
            r"\n\(([a-z])\)(?:\s*\(([ivxlc]+)\))?\s*(.+?)(?=\n\([a-z]\)|\n\(Total|\Z)",
            re.DOTALL,
        )
        parts = sub_pattern.findall(block)

        if parts:
            for part_idx, (letter, roman, sub_text) in enumerate(parts):
                sub_text = sub_text.strip()
                marks_m = re.search(r"\((\d+)\)\s*$", sub_text)
                marks = int(marks_m.group(1)) if marks_m else 1
                sub_text = re.sub(r"\(\d+\)\s*$", "", sub_text).strip()

                part_label = f"({letter})" + (f"({roman})" if roman else "")
                full_text = f"{intro}\n\n{part_label} {sub_text}".strip()

                results.append({
                    "id": next_id(),
                    "year": year,
                    "questionNumber": qnum,
                    "partLabel": part_label,
                    "questionText": full_text,
                    "marks": marks,
                    "topicId": classify_topic(full_text),
                    "markScheme": "",
                    "guidance": "",
                })
        else:
            # Whole question as one entry
            marks_m = re.search(r"Total.*?=\s*(\d+)\s*marks", block, re.IGNORECASE)
            marks = int(marks_m.group(1)) if marks_m else 0
            full_text = intro.strip()
            results.append({
                "id": next_id(),
                "year": year,
                "questionNumber": qnum,
                "partLabel": "",
                "questionText": full_text,
                "marks": marks,
                "topicId": classify_topic(full_text),
                "markScheme": "",
                "guidance": "",
            })

    return [r for r in results if r["questionText"] and len(r["questionText"]) > 15]


# ── MS parsing ────────────────────────────────────────────────────────────────
BULLET = re.compile(r"[•·\-]\s*")

def ms_key(label: str) -> str:
    """Convert '1(a)(i)' → '1ai', '3(a)(iii)' → '3aiii', '2(b)' → '2b'."""
    m = re.match(r"(\d{1,2})\s*\(?([a-z]?)\)?\s*\(?([ivxlc]*)\)?", label.strip())
    if not m:
        return ""
    return (m.group(1) + m.group(2) + m.group(3)).strip()

def extract_ms_answers(year: int) -> dict[str, dict]:
    """
    Returns dict keyed by question label e.g. '1ai', '2b', '3aiii'
    with {"answer": str, "guidance": str, "marks": int}
    """
    path = os.path.join(BASE, f"{year}-ms.pdf")
    answers = {}

    with pdfplumber.open(path) as pdf:
        for page in pdf.pages:
            tables = page.extract_tables()
            for table in tables:
                for row in table:
                    if not row:
                        continue
                    cells = [str(c).strip() if c else "" for c in row]

                    # First cell must look like a question label: '1(a)(i)', '2(b)', etc.
                    label = cells[0]
                    if not re.match(r"\d{1,2}\s*\(", label):
                        continue

                    key = ms_key(label)
                    if not key or key in answers:
                        continue

                    # Column layout: [label, empty, empty, answer, guidance?, marks]
                    # or:            [label, empty, empty, answer, marks]
                    mark_cell = cells[-1]
                    mark_m = re.search(r"\((\d+)\)", mark_cell)
                    marks = int(mark_m.group(1)) if mark_m else 1

                    # Answer is typically index 3; guidance index 4 (if 6 cols)
                    answer_raw = cells[3] if len(cells) > 3 else ""
                    guidance_raw = cells[4] if len(cells) > 4 and cells[4] != mark_cell else ""

                    # Clean bullet characters from answer
                    answer = BULLET.sub("", answer_raw).replace("\n", " ").strip()
                    guidance = BULLET.sub("", guidance_raw).replace("\n", " ").strip()

                    answers[key] = {
                        "answer": answer,
                        "guidance": guidance,
                        "marks": marks,
                    }

    return answers


def match_ms_to_qp(questions: list[dict], ms: dict[str, dict]) -> list[dict]:
    """Attach mark scheme answers to question objects."""
    for q in questions:
        qn = str(q["questionNumber"])
        part = q["partLabel"]
        # Build lookup key: "1ai", "2b", "3", etc.
        letter = ""
        roman = ""
        m = re.match(r"\(([a-z])\)(?:\(([ivxlc]+)\))?", part)
        if m:
            letter = m.group(1) or ""
            roman = m.group(2) or ""

        key = f"{qn}{letter}{roman}".strip()
        if key in ms:
            q["markScheme"] = ms[key]["answer"]
            q["guidance"] = ms[key]["guidance"]
            if ms[key]["marks"] and q["marks"] == 0:
                q["marks"] = ms[key]["marks"]
    return questions


# ── Main ──────────────────────────────────────────────────────────────────────
def main():
    all_questions = []
    for year in YEARS:
        qp_path = os.path.join(BASE, f"{year}-qp.pdf")
        ms_path = os.path.join(BASE, f"{year}-ms.pdf")

        if not os.path.exists(qp_path):
            print(f"  SKIP {year} — QP not found")
            continue

        print(f"Processing {year}...", end=" ")
        try:
            qp_text = extract_qp_text(year)
            questions = parse_questions_from_qp(qp_text, year)
        except Exception as e:
            print(f"QP ERROR: {e}")
            continue

        if os.path.exists(ms_path):
            try:
                ms = extract_ms_answers(year)
                questions = match_ms_to_qp(questions, ms)
            except Exception as e:
                print(f"MS ERROR: {e}", end=" ")

        print(f"{len(questions)} questions extracted")
        all_questions.extend(questions)

    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(all_questions, f, ensure_ascii=False, indent=2)

    print(f"\nDone. {len(all_questions)} total questions → {OUT}")

    # Summary by topic
    from collections import Counter
    topic_counts = Counter(q["topicId"] for q in all_questions)
    topic_names = {
        1: "Formulae & Moles",
        2: "Atomic Structure",
        3: "Bonding & Structure",
        4: "Alkanes & Alkenes",
    }
    print("\nBy topic:")
    for tid in sorted(topic_counts):
        print(f"  T{tid} {topic_names.get(tid,'?')}: {topic_counts[tid]} questions")


if __name__ == "__main__":
    main()
