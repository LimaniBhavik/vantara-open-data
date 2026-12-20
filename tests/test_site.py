"""Exercise the public build offline. All writes happen in temporary copies."""

import csv
import hashlib
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
DATA = Path("data/v0.2.0")
ARCHIVE = Path("downloads/vantara-gzrrc-wildlife-studies-v0.2.0.zip")
PREVIOUS_DATA = Path("data/v0.1.0")
PREVIOUS_ARCHIVE = Path("downloads/vantara-gzrrc-tiger-study-v0.1.0.zip")
RELEASES = ((DATA, ARCHIVE, "files"), (PREVIOUS_DATA, PREVIOUS_ARCHIVE, "previous_files"))
OBSERVATIONS = {f"OBS{n:03d}" for n in (*range(11, 16), *range(101, 130))}
FILES = {"observations.csv", "sources.csv", "CHANGELOG.md", "DATA_DICTIONARY.md",
         "LICENSE.md", "README.md"}
OUTPUTS = {folder / name for folder, _, _ in RELEASES for name in FILES} | {
    ARCHIVE, PREVIOUS_ARCHIVE, Path("index.html"), Path("_headers"), Path("assets/app.js"),
    Path("assets/style.css"), Path("assets/tiger.svg"),
}


class Page(HTMLParser):
    """Collect visible text and links separately for each evidence row and footer."""

    def __init__(self, html):
        super().__init__()
        self.ids = []
        self.links = []
        self.main = []
        self.rows = []
        self.footer_links = []
        self.footer = []
        self.in_main = self.in_footer = self.in_body_rows = False
        self.row = None
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "main":
            self.in_main = True
        if tag == "footer":
            self.in_footer = True
        if tag == "tbody" and attrs.get("id") == "observation-rows":
            self.in_body_rows = True
        if tag == "tr" and self.in_body_rows:
            self.row = {"text": [], "links": [], "type": attrs.get("data-value-type")}
            self.rows.append(self.row)
        for attr in ("href", "src"):
            if attr in attrs:
                self.links.append(attrs[attr])
                if self.in_footer:
                    self.footer_links.append(attrs[attr])
                if self.row is not None:
                    self.row["links"].append(attrs[attr])

    def handle_endtag(self, tag):
        if tag == "tr":
            self.row = None
        elif tag == "tbody":
            self.in_body_rows = False
        elif tag == "main":
            self.in_main = False
        elif tag == "footer":
            self.in_footer = False

    def handle_data(self, data):
        if self.in_main:
            self.main.append(data)
        if self.in_footer:
            self.footer.append(data)
        if self.row is not None:
            self.row["text"].append(data)


class SiteTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory(prefix="vantara-site-")
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.dist = self.root / "dist"
        for folder in ("site", "data", "scripts"):
            shutil.copytree(ROOT / folder, self.root / folder)
        (self.root / "monitor").mkdir()
        shutil.copy2(ROOT / "monitor/latest.json", self.root / "monitor")
        shutil.copy2(ROOT / "publication.json", self.root)
        self.publication = json.loads((self.root / "publication.json").read_text())

    def build(self, *args, succeeds=True):
        result = subprocess.run(
            [sys.executable, "-B", "scripts/build.py", *args], cwd=self.root,
            capture_output=True, text=True, timeout=30,
        )
        self.assertEqual(result.returncode == 0, succeeds, result.stdout + result.stderr)

    def read_csv(self, name):
        with (self.root / DATA / name).open(encoding="utf-8", newline="") as stream:
            return list(csv.DictReader(stream))

    def test_public_download_matches_reviewed_files(self):
        self.build()
        self.build("--check")
        self.assertEqual({p.relative_to(self.dist) for p in self.dist.rglob("*") if p.is_file()}, OUTPUTS)
        self.assertEqual(self.publication["version"], "0.2.0")
        for folder, download, key in RELEASES:
            with self.subTest(release=folder):
                hashes = self.publication[key]
                self.assertEqual(set(hashes), FILES | {"dataset-metadata.json"})
                for name, digest in hashes.items():
                    raw = (self.root / folder / name).read_bytes()
                    self.assertEqual(hashlib.sha256(raw).hexdigest(), digest, name)
                with ZipFile(self.dist / download) as archive:
                    self.assertCountEqual(archive.namelist(), FILES)
                    for name in FILES:
                        expected = (self.root / folder / name).read_bytes()
                        self.assertEqual((self.dist / folder / name).read_bytes(), expected)
                        self.assertEqual(archive.read(name), expected)
        for name in ("_headers", "assets/style.css", "assets/app.js", "assets/tiger.svg"):
            self.assertEqual((self.dist / name).read_bytes(), (self.root / "site" / name).read_bytes())

    def test_evidence_and_credits_are_visible_without_javascript(self):
        self.build()
        page = Page((self.dist / "index.html").read_text(encoding="utf-8"))
        observations = self.read_csv("observations.csv")
        source_rows = self.read_csv("sources.csv")
        sources = {source["source_id"]: source for source in source_rows}
        self.assertEqual(len(source_rows), 5)
        self.assertEqual(len({source["url"] for source in source_rows}), 5)
        self.assertEqual(len(sources), 5)
        self.assertEqual(set(sources), {row["source_id"] for row in observations})
        self.assertCountEqual([row["observation_id"] for row in observations], OBSERVATIONS)
        self.assertEqual(len(page.rows), len(observations))
        for record in observations:
            with self.subTest(observation=record["observation_id"]):
                matching = [row for row in page.rows if record["observation_id"] in " ".join(row["text"])]
                self.assertEqual(len(matching), 1)
                row = matching[0]
                self.assertEqual(row["type"], record["value_type"])
                self.assertIn(record["value"], " ".join(row["text"]))
                self.assertIn(record["source_locator"], " ".join(row["text"]))
                source = sources[record["source_id"]]
                self.assertEqual(record["source_url"], source["url"])
                self.assertIn(source["url"], row["links"])
        for source in source_rows:
            with self.subTest(source=source["source_id"]):
                self.assertTrue(source["attribution_text"].strip())
                self.assertIn(source["attribution_text"], " ".join(page.main))
                self.assertIn(source["url"], page.footer_links)
        self.assertIn("https://creativecommons.org/licenses/by/4.0/", page.footer_links)
        self.assertIn("CC BY 4.0", " ".join(page.footer))
        self.assertIn(self.publication["kaggle_url"], page.links)

    def test_local_link_targets_exist(self):
        self.build()
        html = (self.dist / "index.html").read_text(encoding="utf-8")
        self.assertNotRegex(html, r"\$[A-Z][A-Z_]*")
        page = Page(html)
        self.assertEqual(len(page.ids), len(set(page.ids)))
        self.assertIn(ARCHIVE.as_posix(), page.links)
        for name in ("observations.csv", "sources.csv"):
            self.assertIn((DATA / name).as_posix(), page.links)
        for link in page.links:
            with self.subTest(link=link):
                parts = urlsplit(link)
                if parts.scheme or parts.netloc:
                    continue
                path = unquote(parts.path).lstrip("/") or "index.html"
                target = (self.dist / path).resolve()
                self.assertIn(self.dist.resolve(), target.parents)
                self.assertTrue(target.is_file())
                if parts.fragment and target.name == "index.html":
                    self.assertIn(unquote(parts.fragment), page.ids)

    def test_unexpected_inputs_never_reach_public_files(self):
        for path in (DATA / "private.csv", PREVIOUS_DATA / "private.csv",
                     Path("site/assets/notes.txt"), Path("site/.env")):
            (self.root / path).write_text("unpublished-notes")
        result = subprocess.run([sys.executable, "-B", "scripts/build.py"], cwd=self.root,
                                capture_output=True, timeout=30)
        # Both refusing the build and selecting only approved inputs are safe.
        actual = {p.relative_to(self.dist) for p in self.dist.rglob("*") if p.is_file()}
        self.assertLessEqual(actual, OUTPUTS)
        if result.returncode == 0:
            self.assertEqual(actual, OUTPUTS)
        for _, download, _ in RELEASES:
            if (self.dist / download).exists():
                with ZipFile(self.dist / download) as archive:
                    self.assertCountEqual(archive.namelist(), FILES)

    def test_tampered_release_is_rejected(self):
        self.build()
        for folder, _, _ in RELEASES:
            for name in ("observations.csv", "dataset-metadata.json"):
                with self.subTest(release=folder, name=name):
                    path = self.root / folder / name
                    original = path.read_bytes()
                    path.write_bytes(original + b"\n")
                    self.build(succeeds=False)
                    path.write_bytes(original)

    def test_duplicate_or_misattributed_observation_fails_even_with_updated_hash(self):
        self.build()
        observations = self.read_csv("observations.csv")
        path = self.root / DATA / "observations.csv"
        first = observations[0]
        other = next(row for row in observations if row["source_id"] != first["source_id"])
        for field in ("observation_id", "source_id"):
            with self.subTest(field=field):
                changed = dict(first, **{field: other[field]})
                with path.open("w", encoding="utf-8", newline="") as stream:
                    writer = csv.DictWriter(stream, fieldnames=list(first), lineterminator="\n")
                    writer.writeheader()
                    writer.writerows([changed, *observations[1:]])
                self.publication["files"][path.name] = hashlib.sha256(path.read_bytes()).hexdigest()
                (self.root / "publication.json").write_text(json.dumps(self.publication))
                self.build(succeeds=False)

    def test_check_rejects_changed_or_extra_output_without_repairing_it(self):
        self.build()
        self.build("--check")
        for path in (self.dist / "index.html", self.dist / ARCHIVE,
                     self.dist / PREVIOUS_ARCHIVE, self.dist / "unexpected.txt"):
            with self.subTest(path=path):
                original = path.read_bytes() if path.exists() else None
                path.write_bytes(b"changed")
                self.build("--check", succeeds=False)
                self.assertEqual(path.read_bytes(), b"changed")
                if original is not None:
                    path.write_bytes(original)
                else:
                    path.unlink()


if __name__ == "__main__":
    unittest.main()
