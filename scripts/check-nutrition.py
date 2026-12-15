"""Check the menu data against the August 2026 guide. Needs pypdf and Node with TS support."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
from pypdf import PdfReader


def normalized(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


def source_rows(path):
    pdf = PdfReader(path)
    for page in pdf.pages:
        text = page.extract_text()
        if "AUGUST 2026" not in text:
            raise ValueError("Verify the guide edition and layout before comparing a new PDF")
        for line in text.splitlines():
            tokens = re.sub(r"<\s*([15])(?:\s*m?g)?", r"<\1", line).strip().split()
            if len(tokens) > 11 and all(
                re.fullmatch(r"<?\d+(\.\d+)?", value) for value in tokens[-11:-1]
            ):
                yield tokens


def main(path):
    data = json.loads(subprocess.check_output([
        "node", "-e", "console.log(JSON.stringify(require('./src/data/menu.ts').nutritionItems))"
    ]))
    fields = ("calories totalFat saturatedFat transFat cholesterol sodium carbs "
              "dietaryFiber sugar protein allergen").split()
    rows = list(source_rows(path))
    if len(data) != len(rows) or len(rows) != 117:
        raise ValueError(f"Expected 117 rows, found {len(data)} app and {len(rows)} PDF rows")
    errors = []
    for item, row in zip(data, rows):
        if normalized(item["name"] + item["serving"]) != normalized(" ".join(row[:-11])):
            errors.append((item["id"], "name/serving", " ".join(row[:-11])))
        for key, value in zip(fields, row[-11:]):
            if str(item[key]).replace(" ", "") != value:
                errors.append((item["id"], key, item[key], value))
    print("Guide SHA256", hashlib.sha256(path.read_bytes()).hexdigest())
    print("Rows", len(rows), "Nutrient and allergen fields", len(rows)*len(fields))
    print("Differences", len(errors))
    for error in errors:
        print(error)
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(main(Path(sys.argv[1])))
