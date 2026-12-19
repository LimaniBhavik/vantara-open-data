"""Render only the reviewed public release. Run from a checkout with Python 3.9+."""
import argparse
import csv
import hashlib
import io
import json
import re
from datetime import date, datetime
from html import escape
from pathlib import Path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
DIST = ROOT / "dist"
FILES = {"observations.csv", "sources.csv", "LICENSE.md", "DATA_DICTIONARY.md",
         "README.md", "CHANGELOG.md"}
UPLOAD_ONLY = "dataset-metadata.json"
STATIC = ("assets/app.js", "assets/style.css", "assets/tiger.svg", "_headers")
# The narrative and validation below are specific to the reviewed cohort.
FIELDS = {
    "study_sample_size": ("OBS011", "Study sample", "All adult tigers included in this study."),
    "male_sample_size": ("OBS012", "Male tigers", "Part of the study sample."),
    "female_sample_size": ("OBS013", "Female tigers", "Part of the study sample."),
    "scientific_name_as_reported": ("OBS014", "Species", "Scientific name as reported by the authors."),
    "clinical_context": ("OBS015", "Clinical context", "Purpose of the assessment. No treatment guidance is provided."),
}


def read_release(config):
    version = config["version"]
    if not re.fullmatch(r"\d+\.\d+\.\d+", version):
        raise ValueError("Invalid release version")
    folder = ROOT / "data" / ("v" + version)
    hashes = config["files"]
    if set(hashes) != FILES | {UPLOAD_ONLY}:
        raise ValueError("Unexpected release manifest")
    checked = {}
    for name, digest in hashes.items():
        path = folder / name
        if path.is_symlink() or path.resolve().parent != folder:
            raise ValueError("Release inputs must be local files")
        raw = path.read_bytes()
        if hashlib.sha256(raw).hexdigest() != digest:
            raise ValueError(f"Reviewed checksum mismatch for {name}")
        checked[name] = raw
    metadata = json.loads(checked.pop(UPLOAD_ONLY))
    dataset = "https://www.kaggle.com/datasets/" + metadata["id"] + "/versions/"
    if not config["kaggle_published"] or not config["kaggle_url"].startswith(dataset):
        raise ValueError("Check the published Kaggle version")
    return checked


def parse_csv(data):
    reader = csv.DictReader(io.StringIO(data.decode("utf-8-sig"), newline=""))
    if not reader.fieldnames or len(set(reader.fieldnames)) != len(reader.fieldnames):
        raise ValueError("Empty or duplicate column name")
    return list(reader)


def validate(payload):
    source, = parse_csv(payload["sources.csv"])
    if (source["reuse_status"] != "open_license_identified"
            or source["license_url"] != "https://creativecommons.org/licenses/by/4.0/"
            or source["license_label"] != "CC BY 4.0" or not source["attribution_text"]
            or not source["url"].startswith("https://www.frontiersin.org/")):
        raise ValueError("Check source, license and attribution")
    rows = parse_csv(payload["observations.csv"])
    metrics = {row["metric"]: row for row in rows}
    if len(rows) != len(FIELDS) or metrics.keys() != FIELDS.keys():
        raise ValueError("Missing, duplicate or unapproved metric")
    for metric, row in metrics.items():
        if (row["observation_id"] != FIELDS[metric][0] or row["source_id"] != source["source_id"]
                or row["source_url"] != source["url"] or not row["source_locator"]
                or row["review_status"] != "release_reviewed"
                or row["subject_id"] != "study:allwin-tigers-2026"
                or row["evidence_status"] != "source_reported"
                or row["value_type"] != ("number" if metric.endswith("_size") else "text")):
            raise ValueError(f"Review provenance and scope for {metric}")
    period, = {row["period_label"] for row in rows}
    start, end = (datetime.strptime(s, "%Y-%m") for s in period.split(" to "))
    total, male, female = (int(metrics[k + "_sample_size"]["value"]) for k in ("study", "male", "female"))
    if total <= 0 or min(male, female) < 0 or total != male + female or start > end:
        raise ValueError("Inconsistent cohort or period")
    return source, metrics, {
        "TOTAL": total, "MALE": male, "FEMALE": female,
        "PERIOD_LABEL": f"{start:%B %Y} – {end:%B %Y}",
        "SPECIES": metrics["scientific_name_as_reported"]["value"],
    }


def render_row(row):
    key = row["metric"]
    ident, title, context = FIELDS[key]
    value = escape(row["value"])
    if key == "scientific_name_as_reported":
        value = f"<i>{value}</i>"
    unit = f' <span class="row-unit">{escape(row["unit"])}</span>' if row["unit"] else ""
    return f"""<tr id="{ident}" data-value-type="{escape(row['value_type'])}">
        <td><span class="row-label">{title}</span> <span class="row-id">{ident}</span></td>
        <td><span class="row-value">{value}</span>{unit}</td>
        <td>{escape(context)}</td>
        <td><a class="evidence-link" href="{escape(row['source_url'])}">Allwin et al. (2026) ↗</a>
        <span class="row-locator">{escape(row['source_locator'])}</span></td>
      </tr>"""


def archive(payload, prepared):
    buf = io.BytesIO()
    with ZipFile(buf, "w") as bundle:
        for name, raw in sorted(payload.items()):
            item = ZipInfo(name, (prepared.year, prepared.month, prepared.day, 0, 0, 0))
            item.create_system = 3
            item.compress_type = ZIP_DEFLATED
            item.external_attr = 0o644 << 16
            bundle.writestr(item, raw)
    return buf.getvalue()


def outputs():
    config = json.loads((ROOT / "publication.json").read_text(encoding="utf-8"))
    payload = read_release(config)
    source, metrics, values = validate(payload)
    version = config["version"]
    values.update(
        VERSION=version, REVIEW_DATE=config["reviewed_on"],
        REVIEW_LABEL=date.fromisoformat(config["reviewed_on"]).strftime("%d %B %Y"),
        PUBLICATION_LABEL=date.fromisoformat(source["published_on"]).strftime("%d %B %Y"),
        SOURCE_URL=source["url"], LICENSE_URL=source["license_url"],
        ATTRIBUTION=source["attribution_text"], GITHUB=config["github_repository"],
        KAGGLE=config["kaggle_url"], PROFILE=config["github_profile"],
    )
    page = Template((SITE / "index.template.html").read_text(encoding="utf-8"))
    safe = {key: escape(str(value)) for key, value in values.items()}
    safe["ROWS"] = "\n".join(render_row(metrics[key]) for key in FIELDS)
    result = {"index.html": page.substitute(safe).encode("utf-8")}
    for name in STATIC:
        path = SITE / name
        if path.resolve() != path:
            raise ValueError(f"Unexpected symlink at {name}")
        result[name] = path.read_bytes()
    result.update({f"data/v{version}/{name}": raw for name, raw in payload.items()})
    result[f"downloads/vantara-gzrrc-tiger-study-v{version}.zip"] = archive(
        payload, date.fromisoformat(config["prepared_on"]))
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Compare dist to the approved build without writing")
    args = parser.parse_args()
    expected = outputs()
    if DIST.is_symlink() or any(p.is_symlink() for p in DIST.rglob("*")):
        raise SystemExit("Refusing symlinks in dist")
    existing = {p.relative_to(DIST).as_posix() for p in DIST.rglob("*") if p.is_file()}
    extra = existing - expected.keys()
    if extra:
        raise SystemExit(f"Unrecognized files in dist. Review before rebuilding: {sorted(extra)}")
    for name, data in expected.items():
        path = DIST / name
        if args.check:
            if not path.is_file() or path.read_bytes() != data:
                raise SystemExit(f"Missing or changed: {name}")
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
    print(f"{'Verified' if args.check else 'Built'} {len(expected)} public files in dist")


if __name__ == "__main__":
    main()
