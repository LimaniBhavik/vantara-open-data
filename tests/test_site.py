"""Exercise the public build offline. All writes happen in temporary copies."""

import csv
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
DATA = Path("data/v2.8.0")
ARCHIVE = Path("downloads/vantara-gzrrc-open-data-v2.8.0.zip")
V04_DATA = Path("data/v0.4.0")
V04_ARCHIVE = Path("downloads/vantara-gzrrc-open-data-v0.4.0.zip")
V03_DATA = Path("data/v0.3.0")
V03_ARCHIVE = Path("downloads/vantara-gzrrc-open-data-v0.3.0.zip")
V02_DATA = Path("data/v0.2.0")
V02_ARCHIVE = Path("downloads/vantara-gzrrc-wildlife-studies-v0.2.0.zip")
PREVIOUS_DATA = Path("data/v0.1.0")
PREVIOUS_ARCHIVE = Path("downloads/vantara-gzrrc-tiger-study-v0.1.0.zip")
OBSERVATIONS = {f"OBS{n:03d}" for n in (*range(11, 16), *range(101, 130))}
STUDY_FILES = {"observations.csv", "sources.csv", "CHANGELOG.md", "DATA_DICTIONARY.md",
               "LICENSE.md", "README.md"}
V03_TABLES = {"species_year.csv", "annual_reports.csv", "care.csv", "rescues.csv", "transfers.csv"}
V04_TABLES = V03_TABLES | {"country_labels.csv", "care_intervals.csv"}
NEW_TABLES = V04_TABLES | {"feeding.csv", "enclosures.csv"}
RELEASES = (
    (Path("data/v0.9.0"), Path("downloads/vantara-gzrrc-open-data-v0.9.0.zip"), "v09_files", STUDY_FILES | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.0.0"), Path("downloads/vantara-gzrrc-open-data-v1.0.0.zip"), "v10_files", STUDY_FILES | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.1.0"), Path("downloads/vantara-gzrrc-open-data-v1.1.0.zip"), "v11_files", STUDY_FILES | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.2.0"), Path("downloads/vantara-gzrrc-open-data-v1.2.0.zip"), "v12_files", STUDY_FILES | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.2.1"), Path("downloads/vantara-gzrrc-open-data-v1.2.1.zip"), "v13_files", STUDY_FILES | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.3.0"), Path("downloads/vantara-gzrrc-open-data-v1.3.0.zip"), "v14_files", STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.4.0"), Path("downloads/vantara-gzrrc-open-data-v1.4.0.zip"), "v15_files", STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.5.0"), Path("downloads/vantara-gzrrc-open-data-v1.5.0.zip"), "v16_files", STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.6.0"), Path("downloads/vantara-gzrrc-open-data-v1.6.0.zip"), "v17_files", STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.7.0"), Path("downloads/vantara-gzrrc-open-data-v1.7.0.zip"), "v18_files", STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.8.0"), Path("downloads/vantara-gzrrc-open-data-v1.8.0.zip"), "v19_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v1.9.0"), Path("downloads/vantara-gzrrc-open-data-v1.9.0.zip"), "v20_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v2.0.0"), Path("downloads/vantara-gzrrc-open-data-v2.0.0.zip"), "v21_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v2.1.0"), Path("downloads/vantara-gzrrc-open-data-v2.1.0.zip"), "v22_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v2.2.0"), Path("downloads/vantara-gzrrc-open-data-v2.2.0.zip"), "v23_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v2.3.0"), Path("downloads/vantara-gzrrc-open-data-v2.3.0.zip"), "v24_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v2.4.0"), Path("downloads/vantara-gzrrc-open-data-v2.4.0.zip"), "v25_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v2.5.0"), Path("downloads/vantara-gzrrc-open-data-v2.5.0.zip"), "v26_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v2.6.0"), Path("downloads/vantara-gzrrc-open-data-v2.6.0.zip"), "v27_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v2.7.0"), Path("downloads/vantara-gzrrc-open-data-v2.7.0.zip"), "v28_files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (DATA, ARCHIVE, "files", {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"} | STUDY_FILES | {"photo_index.csv"} | NEW_TABLES | {"feeding_matches.csv","weekday_feeding.csv","institutions.csv"}),
    (Path("data/v0.8.0"), Path("downloads/vantara-gzrrc-open-data-v0.8.0.zip"), "v08_files", STUDY_FILES | NEW_TABLES | {"feeding_matches.csv"}),
    (Path("data/v0.7.0"), Path("downloads/vantara-gzrrc-open-data-v0.7.0.zip"), "v07_files", STUDY_FILES | NEW_TABLES),
    (Path("data/v0.6.0"), Path("downloads/vantara-gzrrc-open-data-v0.6.0.zip"), "v06_files", STUDY_FILES | NEW_TABLES),
    (Path("data/v0.5.0"), Path("downloads/vantara-gzrrc-open-data-v0.5.0.zip"), "v05_files", STUDY_FILES | NEW_TABLES),
    (V04_DATA, V04_ARCHIVE, "v04_files", STUDY_FILES | V04_TABLES),
    (V03_DATA, V03_ARCHIVE, "v03_files", STUDY_FILES | V03_TABLES),
    (V02_DATA, V02_ARCHIVE, "v02_files", STUDY_FILES),
    (PREVIOUS_DATA, PREVIOUS_ARCHIVE, "previous_files", STUDY_FILES),
)
STATIC = {"_headers", "assets/land.svg", "assets/style.css", "assets/app.js", "assets/tiger.svg",
          "assets/charts.js", "assets/charts.css"}
EXPLORER = Path("assets/explorer.json")
OUTPUTS = {folder / name for folder, _, _, files in RELEASES for name in files} | {
    *(download for _, download, _, _ in RELEASES), Path("index.html"), Path("organizations.html"), EXPLORER, *map(Path, STATIC),
}


with (ROOT/DATA/"species_year.csv").open() as stream:
    OUTPUTS.update(Path("species/"+r["series_id"]+".html") for r in csv.DictReader(stream))
photos=json.loads((ROOT/'site/images.json').read_text())
OUTPUTS.update(Path('art/'+p.stem+'.svg') for p in list(OUTPUTS) if p.parent==Path('species') and p.stem not in photos)
OUTPUTS.update(map(Path, ["atlas.css","atlas.js","species.html","profiles.json","_routes.json"]))

sys.path.insert(0,str(ROOT/"scripts"))
import evidence
def subject_outputs():
    tables={}
    for table in evidence.TABLES:
        with (ROOT/DATA/(table+'.csv')).open() as stream:
            tables[table]=list(csv.DictReader(stream))
    return {Path('subjects/'+evidence.key(label)+'.html') for label in evidence.evidence(tables)}
OUTPUTS.update(subject_outputs())
OUTPUTS.add(Path("countries.html"))
OUTPUTS.update(map(Path, ["studio.js","studio.html"]))
OUTPUTS.update(map(Path, ["care.js","care.html"]))
OUTPUTS.update(map(Path, ["library.js","library.html"]))
OUTPUTS.update(map(Path, ["developers.js","developers.html","api/v2.8.0/manifest.json"]))
OUTPUTS.update(Path("api/v2.8.0") / (f.stem+"."+ext) for f in (ROOT/DATA).glob("*.csv") for ext in ("csv","json","parquet"))
with (ROOT/DATA/"country_labels.csv").open() as stream:
    OUTPUTS.update(Path("countries/"+r["iso3"].lower()+".html") for r in csv.DictReader(stream))
OUTPUTS.add(Path('subjects.html'))
OUTPUTS.update(map(Path, ['evidence.html','evidence.css','evidence.js','evidence.json','downloads/evidence-v4.1.zip','portal.js','portal.css','portal.json','downloads/portal-v4.0.zip','observatory.html','observatory.js','observatory.css','maps38.json','maps39.json','monitoring.json','downloads/monitoring-v3.9.zip','forecasts38.json','downloads/observatory-v3.8.zip','downloads/workspace-v3.7.zip','discovery.html','network.css','network.js','network.json','downloads/discovery-v3.6.zip','research.html','research.css','research.js','events35.json','downloads/research-v3.5.zip','intelligence.html','intelligence.css','intelligence.js','aliases34.json','years34.json','conservation.html','conservation.js','conservation.css','records33.json','borders33.json','downloads/conservation-v3.3.zip','hub.html','hub.js','hub.css','knowledge.json','languages.js','global.html','global.js','global.css','quality.html','quality.js','search-index.json','discovery.js','discovery.css']))

for prefix in ['api/v2.6.0','api/v2.7.0','api/latest']:
    OUTPUTS.update(Path(prefix)/f.name for f in list(OUTPUTS) if str(f).startswith('api/v2.8.0/'))
OUTPUTS.update(map(Path,['lab.html','lab.js','query.js','sqlite.js','sql-license.txt','starter.ipynb','api/v2.7.0/quality.json','api/latest/quality.json','api/v2.8.0/quality.json','sitemap.xml']))

OUTPUTS.update(map(Path, ["notebooks.html","vantara-care-evidence.ipynb","vantara-inventory-and-rescues.ipynb"]))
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

    def read_csv(self, name, folder=DATA):
        with (self.root / folder / name).open(encoding="utf-8-sig", newline="") as stream:
            return list(csv.DictReader(stream))

    def replace_table(self, name, rows):
        """Refresh the test manifest so a rejected edit exercises semantic validation."""
        path = self.root / DATA / name
        with path.open("w", encoding="utf-8", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=list(rows[0]), lineterminator="\n")
            writer.writeheader()
            writer.writerows(rows)
        self.publication["files"][name] = hashlib.sha256(path.read_bytes()).hexdigest()
        (self.root / "publication.json").write_text(json.dumps(self.publication))

    def test_latest_and_quality(self):
        self.build()
        latest = self.dist/'api/latest'
        pinned = self.dist/'api/v2.8.0'
        for path in pinned.iterdir():
            self.assertEqual(path.read_bytes(), (latest/path.name).read_bytes())
        report = json.loads((latest/'quality.json').read_text())
        self.assertEqual(report['version'], 'v2.8.0')
        self.assertEqual(len(report['tables']),19)
        for row in report['tables'].values():
            self.assertEqual(row['duplicate_keys'],0)
            self.assertLessEqual(row['missing_check_dates'],row['rows'])
        old = json.loads((self.dist/'api/v2.6.0/manifest.json').read_text())
        self.assertEqual(old['version'],'v2.6.0')

    def test_platform_files(self):
        self.build()
        directory = self.dist / 'api/v2.8.0'
        manifest = json.loads((directory/'manifest.json').read_text())
        self.assertEqual(set(manifest['tables']), {f.stem for f in (ROOT/DATA).glob('*.csv')})
        for slug, table in manifest['tables'].items():
            with (ROOT/DATA/(slug+'.csv')).open(newline='') as stream:
                rows = list(csv.DictReader(stream))
            self.assertEqual(rows, json.loads((directory/(slug+'.json')).read_text()))
            self.assertEqual(len({r[table['key']] for r in rows}), table['rows'])
            self.assertEqual(set(table['formats']), {'csv','json','parquet'})
            for ext, info in table['formats'].items():
                raw = (directory/(slug+'.'+ext)).read_bytes()
                self.assertEqual(len(raw),info['bytes'])
                self.assertEqual(hashlib.sha256(raw).hexdigest(),info['sha256'])
                self.assertTrue(info['url'].endswith('/api/v2.8.0/'+slug+'.'+ext))

    def test_public_download_matches_reviewed_files(self):
        self.build()
        self.build("--check")
        self.assertEqual({p.relative_to(self.dist) for p in self.dist.rglob("*") if p.is_file()}, OUTPUTS)
        self.assertEqual(self.publication["version"], "2.8.0")
        results = json.loads((self.dist / "search-index.json").read_text())
        self.assertEqual(sum("CARE131" in r[2] for r in results), 1)
        for _, _, _, url in results:
            if url.startswith("/"):
                path, _, anchor = url.partition("#")
                target = self.dist / (path[1:] + ".html")
                self.assertTrue(target.is_file(), url)
                if anchor:
                    self.assertIn('id="' + anchor + '"', target.read_text(), url)
            else:
                self.assertTrue(url.startswith("https://"), url)
        for folder, download, key, files in RELEASES:
            with self.subTest(release=folder):
                hashes = self.publication[key]
                self.assertEqual(set(hashes), files | {"dataset-metadata.json"})
                for name, digest in hashes.items():
                    raw = (self.root / folder / name).read_bytes()
                    self.assertEqual(hashlib.sha256(raw).hexdigest(), digest, name)
                with ZipFile(self.dist / download) as archive:
                    self.assertCountEqual(archive.namelist(), files)
                    for name in files:
                        expected = (self.root / folder / name).read_bytes()
                        self.assertEqual((self.dist / folder / name).read_bytes(), expected)
                        self.assertEqual(archive.read(name), expected)
        for name in STATIC:
            self.assertEqual((self.dist / name).read_bytes(), (self.root / "site" / name).read_bytes())

    def test_explorer_matches_each_reviewed_table(self):
        self.build()
        explorer = json.loads((self.dist / EXPLORER).read_text(encoding="utf-8"))
        expected = {Path(name).stem: self.read_csv(name)
                    for name in NEW_TABLES | {"observations.csv","feeding_matches.csv","weekday_feeding.csv"}}
        self.assertEqual(set(explorer), set(expected))
        for key, rows in expected.items():
            with self.subTest(table=key):
                self.assertTrue(rows)
                self.assertEqual(len(explorer[key]), len(rows))
                for index, row in enumerate(rows):
                    self.assertEqual(explorer[key][index], row, f"{key} row {index + 1}")
        page = Page((self.dist / "index.html").read_text(encoding="utf-8"))
        for section in ("inventory", "countries", "map", "care", "timing", "feeding", "enclosures"):
            self.assertIn(section, page.ids)
        for asset in ("assets/charts.js", "assets/charts.css"):
            self.assertIn(asset, [urlsplit(link).path.lstrip("/") for link in page.links])

    def test_inventory_series_and_reconciled_years(self):
        inventory = self.read_csv("species_year.csv")
        reports = {r["source_id"]: r for r in self.read_csv("annual_reports.csv")}
        self.assertEqual(set(reports) - {"AR2025"}, {r["source_id"] for r in inventory})
        self.assertIn("cross-check only", reports["AR2025"]["report_scope"])
        current = [r for r in inventory if r["year"] == "2024-25"]
        self.assertEqual(len(current), 881)
        self.assertEqual(len(inventory), 1381)
        self.assertEqual(sum(int(r["closing"]) for r in current), 34355)
        self.assertIn("web.archive.org/", reports["CZA2025"]["archive_url"])
        self.assertEqual({r["source_id"] for r in current}, {"CZA2025"})
        serials = Counter(int(re.search(r"row (\d+)", r["locator"])[1]) for r in current)
        self.assertNotIn(468, serials)
        self.assertEqual(serials[451], 1)
        self.assertEqual({n: v for n, v in serials.items() if v > 1}, {540: 3, 788: 2})
        self.assertEqual(sum("Same closing count in AR2025" in r["review_note"] for r in current), 416)
        for row in inventory:
            report = reports[row["source_id"]]
            self.assertEqual((row["year"], row["coverage"]), (report["year"], report["coverage"]))
        self.assertEqual(len(inventory), len({r["record_id"] for r in inventory}))
        self.assertEqual(len(inventory), len({(r["year"], r["series_id"]) for r in inventory}))
        self.assertEqual({r["coverage"] for r in inventory if r["year"] == "2020-21"}, {"date_conflict"})
        self.assertEqual({r["coverage"] for r in inventory if r["year"] == "2024-25"}, {"reviewed_with_exclusion"})
        for year, expected in (("2021-22", 1873), ("2022-23", 3889), ("2023-24", 10360)):
            with self.subTest(year=year):
                group = [row for row in inventory if row["year"] == year]
                self.assertEqual({row["coverage"] for row in group}, {"reconciled"})
                self.assertTrue(all(row["closing"].isdigit() for row in group))
                self.assertEqual(sum(int(row["closing"]) for row in group), expected)

    def test_recovered_pages_fill_the_inventory_gaps(self):
        rows = [r for r in self.read_csv("species_year.csv") if r["source_id"] == "CZA2025"]
        birds = [r for r in rows if ", Aves," in r["locator"]]
        self.assertEqual(len(birds), 213)
        self.assertEqual(sum(int(r["closing"]) for r in birds), 12916)
        for page, expected, total in (("343", range(116, 128), 828), ("347", range(166, 179), 453)):
            with self.subTest(printed_page=page):
                recovered = [r for r in birds if r["page"] == page]
                self.assertCountEqual([int(r["locator"].split()[-1]) for r in recovered], expected)
                self.assertTrue(all(r["page_type"] == "printed" for r in recovered))
                self.assertEqual(sum(int(r["closing"]) for r in recovered), total)
        previous = {r["record_id"]: r["closing"] for r in self.read_csv("species_year.csv", V03_DATA)}
        latest = {r["record_id"]: r["closing"] for r in self.read_csv("species_year.csv")}
        self.assertEqual(len(latest.keys() - previous.keys()), 25)
        self.assertEqual({k: latest[k] for k in previous}, previous)

    def test_previous_case_and_interval_evidence_is_preserved(self):
        for table in ("rescues.csv", "care.csv", "care_intervals.csv"):
            with self.subTest(table=table):
                old = self.read_csv(table, V04_DATA)
                current = {r["record_id"]: r for r in self.read_csv(table)}
                self.assertGreater(len(current), len(old))
                for row in old:
                    self.assertEqual(current[row["record_id"]], row, row["record_id"])

    def test_new_sources_and_scopes(self):
        from datetime import date
        rescue = {r["record_id"]:r for r in self.read_csv("rescues.csv")}
        self.assertEqual(rescue["RES016"]["rescue_country"], "Venezuela")
        self.assertFalse(rescue["RES016"]["transfer_from"])
        timing = next(r for r in self.read_csv("care_intervals.csv") if r["record_id"]=="CARE107")
        self.assertEqual(timing["time_type"],"rescue_to_repatriation")
        self.assertEqual(int(timing["amount"]),(date(2026,10,19)-date.fromisoformat(rescue["RES001"]["event_date"])).days)
        spaces = self.read_csv("enclosures.csv")
        self.assertEqual(sum(r["space_type"]=="plan_average" for r in spaces),40)
        self.assertEqual(sum(r["status"]=="planned" for r in spaces),11)
        for r in spaces[24:]:
            if r["record_id"]=="SPACE071":
                self.assertEqual(int(r["area_low_sqft"]),6*43560)
                continue
            if r["record_id"]=="SPACE052":
                self.assertEqual([int(r["area_"+side+"_sqft"]) for side in ("low","high")],
                                 [round(n/0.09290304) for n in (800,1200)])
                continue
            self.assertEqual(round(float(r["reported_measurement"].split()[0].replace(",",""))/0.09290304),int(r["area_low_sqft"]))

    def test_field_interventions(self):
        cases = {r["record_id"]:r for r in self.read_csv("rescues.csv")}
        intervals = {r["record_id"]:r for r in self.read_csv("care_intervals.csv")}
        for key in ("RES017","RES018"):
            self.assertFalse(cases[key]["transfer_from"] or cases[key]["duration_days"])
        for key, case, amount, unit in [("CARE108","RES017","9","days"),("CARE109","RES006","7","weeks")]:
            row = intervals[key]
            self.assertEqual((row["rescue_id"],row["amount"],row["unit"]),(case,amount,unit))
            self.assertNotEqual(row["time_type"],"reported_stay")

    def test_indian_leopard_cohort_and_group_housing(self):
        cases = self.read_csv("rescues.csv")
        self.assertEqual(sum(bool(r["rescue_country"]) for r in cases), 28)
        cohort, = [r for r in cases if r["record_id"] == "RES035"]
        self.assertEqual(cohort["rescue_country"], "India")
        phase, = [r for r in self.read_csv("care_intervals.csv") if r["rescue_id"] == "RES035"]
        self.assertEqual((phase["time_type"], phase["amount"], phase["unit"]),
                         ("platform_habituation_duration", "15", "days"))
        groups = [r for r in self.read_csv("care.csv") if r["metric"] == "housing_group_members"]
        self.assertEqual(len(groups), 6)
        animals = []
        for i, row in enumerate(groups, 1):
            animals.extend(row["value"].replace(" and ", ", ").split(", "))
            self.assertIn("SPACE009" if i in (1, 3) else "SPACE010", row["context"])
            self.assertIn("SPACE011" if i in (1, 3, 4) else "SPACE012", row["context"])
        self.assertEqual(len(animals), 12)
        self.assertEqual(len(set(animals)), 12)

    def test_country_gaps_and_repeated_feeds(self):
        cases = self.read_csv("rescues.csv")
        self.assertEqual([r["subject"] for r in cases if not r["rescue_country"]],["David","Anna","Rosie","Ari","Pedro","Bahadur","Leelavati"])
        feeds = {r["record_id"]:r for r in self.read_csv("feeding.csv")}
        matches = self.read_csv("feeding_matches.csv")
        self.assertEqual(len(set(r["feeding_id"] for r in matches)),16)
        for r in matches:
            self.assertEqual(r["species"],feeds[r["feeding_id"]]["species"])
            self.assertIn("2022–23",r["subject"])
            self.assertIn("2023–24",feeds[r["feeding_id"]]["subject"])

    def test_weekdays_and_bounds(self):
        week = self.read_csv("weekday_feeding.csv")
        self.assertEqual(len({(r["species"],r["weekday"]) for r in week}),40)
        self.assertEqual([(r["species"],r["weekday"]) for r in week if r["component"]=="fast"],[("Leopard","Saturday")])
        self.assertFalse(any(r["weekday"]=="Sunday" and r["species"] in ("Golden jackal","Indian fox") for r in week))
        times = {r["record_id"]:r for r in self.read_csv("care_intervals.csv")}
        self.assertEqual(times["CARE112"]["precision"],"lower_bound")
        self.assertEqual(times["CARE111"]["amount"],"")

    def test_organisation_sources(self):
        self.build()
        page = Page((self.dist/"organizations.html").read_text())
        rows = self.read_csv("institutions.csv")
        self.assertEqual(len(rows),46)
        for row in rows:
            self.assertIn(row["record_id"], page.ids)
            self.assertIn(row["source_url"], page.links)

    def test_map_country_labels_cover_each_role(self):
        points = self.read_csv("country_labels.csv")
        self.assertEqual(len({p["iso3"] for p in points}), len(points))
        for p in points:
            self.assertRegex(p["iso3"], "^[A-Z]{3}$")
            self.assertTrue(-90 <= float(p["latitude"]) <= 90)
            self.assertTrue(-180 <= float(p["longitude"]) <= 180)
            self.assertTrue(p["source_url"].startswith("https://") and p["locator"])
        cases = self.read_csv("rescues.csv")
        self.assertLessEqual({"India", "Tunisia", "Slovakia", "Mexico", "Bahrain", "South Africa"},
                             {r["rescue_country"] for r in cases})
        bahrain, = [r for r in cases if r["record_id"] == "RES010"]
        self.assertEqual((bahrain["rescue_country"], bahrain["transfer_from"]),
                         ("Bahrain", "United Arab Emirates"))
        self.assertLessEqual({"India", "Indonesia"}, {r["return_country"] for r in cases})
        roles = {r[field] for r in cases for field in ("rescue_country", "transfer_from", "return_country")
                 if r[field]}
        origins = {r["country_of_origin"] for r in self.read_csv("transfers.csv")}
        self.assertEqual(len(origins), 15)
        self.assertCountEqual([p["country"] for p in points], roles | origins)

    def test_intervals_keep_stays_distinct_from_rehabilitation_and_follow_up(self):
        cases = {r["record_id"]: r for r in self.read_csv("rescues.csv")}
        self.assertFalse(any(r["duration_days"] or r["duration_context"] for r in cases.values()))
        intervals = self.read_csv("care_intervals.csv")
        self.assertEqual(len({r["record_id"] for r in intervals}), len(intervals))
        sources = {r["record_id"]: r for r in self.read_csv("care.csv")}
        sources.update({r["observation_id"]: r for r in self.read_csv("observations.csv")})
        for r in intervals:
            evidence = sources[r["record_id"]]
            self.assertEqual(r["source_url"], evidence["source_url"])
            self.assertEqual(r["locator"], evidence.get("locator", evidence.get("source_locator")))
            self.assertEqual(r["amount"], evidence["value"] if evidence["value"].isdigit() else "")
            self.assertEqual(r["precision"] == "unspecified", not r["amount"])
            if r["rescue_id"]:
                self.assertIn(r["rescue_id"], cases)
            self.assertNotIn("rehab", r["time_type"])
        stays = [r for r in intervals if r["time_type"] == "reported_stay"]
        self.assertEqual(len(stays), 2)
        self.assertEqual({(r["rescue_id"], r["precision"], r["amount"], r["unit"]) for r in stays},
                         {("RES009", "approximate", "13", "months"),
                          ("RES001", "approximate", "19", "months")})
        follow_up, = [r for r in intervals if r["record_id"] == "OBS112"]
        self.assertEqual((follow_up["time_type"], follow_up["amount"], follow_up["unit"]),
                         ("follow_up", "7", "days"))

    def test_country_evidence_scopes_and_duplicate_checks(self):
        transfers = self.read_csv("transfers.csv")
        rescues = self.read_csv("rescues.csv")
        pairs = {(r["report_period"], r["scientific_name"], r["country_of_origin"])
                 for r in transfers}
        self.assertEqual(len(pairs), len(transfers))
        self.assertEqual(len({r["subject"] for r in rescues}), len(rescues))
        self.assertTrue(all(int(r["animals"]) > 0 for r in transfers))
        self.assertNotIn("rescue_country", transfers[0])
        heera, = [r for r in rescues if "Heera" in r["subject"]]
        self.assertEqual((heera["rescue_country"], heera["return_country"]), ("India", "Indonesia"))
        self.assertEqual(heera["duration_days"], "")
        for name in ("transfers.csv", "rescues.csv", "care.csv", "feeding.csv", "enclosures.csv"):
            with self.subTest(table=name):
                rows = self.read_csv(name)
                self.assertEqual(len({r["record_id"] for r in rows}), len(rows))
                for row in rows:
                    self.assertTrue(row["source_url"].startswith("https://"), row["record_id"])
                    self.assertTrue(row["locator"].strip(), row["record_id"])

    def test_feeding_schedules_are_distinct_and_link_to_prior_food_evidence(self):
        rows = self.read_csv("feeding.csv")
        self.assertCountEqual([r["record_id"] for r in rows], [f"FEED{n:03d}" for n in range(1, 127)])
        for keys in (("species", "subject"), ("species", "foods", "frequency", "portion")):
            with self.subTest(keys=keys):
                distinct = {tuple(r[k].strip().casefold() for k in keys) for r in rows}
                self.assertEqual(len(distinct), len(rows))
        previous = {r["record_id"]: r for r in self.read_csv("care.csv", V04_DATA)}
        previous.update({r["observation_id"]: r for r in self.read_csv("observations.csv", V04_DATA)})
        linked = [r for r in rows if r["prior_record_id"]]
        self.assertEqual(len(linked), 21)
        self.assertEqual(len({r["prior_record_id"] for r in linked}), len(linked))
        for r in rows:
            with self.subTest(schedule=r["record_id"]):
                for field in ("species", "subject", "foods", "frequency", "context"):
                    self.assertTrue(r[field].strip(), field)
                if r["prior_record_id"]:
                    prior = previous[r["prior_record_id"]]
                    self.assertEqual(prior["metric"], "reported_foods")
                    self.assertIn(r["species"], prior.get("species",prior.get("subject_label")))
                    self.assertEqual(prior["source_url"], r["source_url"])
        feeds = {r["record_id"]: r for r in rows}
        for key, year, frequency, portion in (
            ("FEED040", "2023–24", "One fast per week", "7 kg in winter and 6 kg in summer"),
            ("FEED077", "2024–25", "Alternate days", "8–10 kg"),
        ):
            self.assertIn(year, feeds[key]["subject"])
            self.assertEqual(feeds[key]["species"], "Adult lions and tigers")
            self.assertEqual((feeds[key]["frequency"], feeds[key]["portion"]), (frequency, portion))
        self.assertEqual(feeds["FEED109"]["prior_record_id"], "CARE005")
        self.assertIn("Trust", feeds["FEED110"]["subject"])
        self.assertEqual(feeds["FEED110"]["frequency"], "Four meals per day")

    def test_enclosure_areas_exclude_facilities_and_planned_spaces(self):
        rows = self.read_csv("enclosures.csv")
        keys = {(r["species"], r["subject"], r["space_type"]) for r in rows}
        self.assertEqual(len(keys), len(rows))
        previous = {r["record_id"]: r for r in self.read_csv("care.csv", V04_DATA)}
        previous.update({r["observation_id"]: r for r in self.read_csv("observations.csv", V04_DATA)})
        for r in rows:
            with self.subTest(space=r["record_id"]):
                self.assertIn(r["status"], {"reported", "planned"})
                for field in ("species", "subject", "space_type", "reported_measurement", "context"):
                    self.assertTrue(r[field].strip(), field)
                low, high = int(r["area_low_sqft"]), int(r["area_high_sqft"])
                self.assertGreater(low, 0)
                self.assertLessEqual(low, high)
                if r["prior_record_id"]:
                    self.assertEqual(previous[r["prior_record_id"]]["source_url"], r["source_url"])
        spaces = [r for r in rows if r["status"] == "reported" and r["space_type"] != "facility"]
        self.assertGreaterEqual(len(spaces), 8)
        self.assertTrue(any(r["species"] == "Leopard" and r["space_type"] == "paddock"
                            and int(r["area_low_sqft"]) > 11000 for r in spaces))
        rhino, = [r for r in spaces if r["species"] == "Greater one-horned rhinoceros"
                  and r["space_type"] == "enclosure"]
        self.assertEqual(rhino["reported_measurement"], "3.35 acres")
        self.assertEqual(int(rhino["area_low_sqft"]), round(3.35 * 43560))
        self.assertEqual(rhino["area_high_sqft"], rhino["area_low_sqft"])
        # The third measurement is height, so the lemur and outdoor baboon areas use two sides.
        floors = {r["prior_record_id"]: int(r["area_low_sqft"]) for r in spaces}
        self.assertEqual(floors["OBS114"], 30 * 30)
        self.assertEqual(floors["OBS121"], 40 * 25)
        self.assertTrue(any(r["space_type"] == "facility" for r in rows))
        self.assertTrue(any(r["status"] == "planned" and r["space_type"] == "aviary" for r in rows))

    def test_invalid_inventory_fails_even_with_updated_hash(self):
        self.build()
        rows = self.read_csv("species_year.csv")
        first, other = [row for row in rows if row["year"] == "2021-22"][:2]
        unrelated = next(row["source_id"] for row in rows if row["year"] != first["year"])
        for column, value in (("series_id", other["series_id"]),
                              ("record_id", other["record_id"]),
                              ("source_id", unrelated),
                              ("closing", str(int(first["closing"]) + 1))):
            with self.subTest(column=column):
                edited = [dict(row, **{column: value}) if row is first else row for row in rows]
                self.replace_table("species_year.csv", edited)
                self.build(succeeds=False)

    def test_unexplained_duration_and_invalid_evidence_are_rejected(self):
        for table, change in (
            ("rescues.csv", {"duration_days": "12", "duration_context": ""}),
            ("care.csv", {"source_url": "javascript:void(0)"}),
            ("transfers.csv", {"locator": ""}),
            ("feeding.csv", {"locator": ""}),
            ("enclosures.csv", {"source_url": "javascript:void(0)"}),
        ):
            with self.subTest(table=table):
                rows = self.read_csv(table)
                self.replace_table(table, [dict(rows[0], **change), *rows[1:]])
                self.build(succeeds=False)
                self.replace_table(table, rows)
                self.build()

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
        for path in (*(folder / "private.csv" for folder, _, _, _ in RELEASES),
                     Path("site/assets/notes.txt"), Path("site/.env")):
            (self.root / path).write_text("unpublished-notes")
        result = subprocess.run([sys.executable, "-B", "scripts/build.py"], cwd=self.root,
                                capture_output=True, timeout=30)
        # Both refusing the build and selecting only approved inputs are safe.
        actual = {p.relative_to(self.dist) for p in self.dist.rglob("*") if p.is_file()}
        self.assertLessEqual(actual, OUTPUTS)
        if result.returncode == 0:
            self.assertEqual(actual, OUTPUTS)
        for _, download, _, files in RELEASES:
            if (self.dist / download).exists():
                with ZipFile(self.dist / download) as archive:
                    self.assertCountEqual(archive.namelist(), files)

    def test_tampered_release_is_rejected(self):
        self.build()
        for folder, _, _, files in RELEASES:
            for name in sorted((files & NEW_TABLES) | {"observations.csv", "dataset-metadata.json"}):
                with self.subTest(release=folder, name=name):
                    path = self.root / folder / name
                    original = path.read_bytes()
                    path.write_bytes(original + b"\n")
                    self.build(succeeds=False)
                    path.write_bytes(original)

    def test_duplicate_or_misattributed_observation_fails_even_with_updated_hash(self):
        self.build()
        observations = self.read_csv("observations.csv")
        first = observations[0]
        other = next(row for row in observations if row["source_id"] != first["source_id"])
        for field in ("observation_id", "source_id"):
            with self.subTest(field=field):
                changed = dict(first, **{field: other[field]})
                self.replace_table("observations.csv", [changed, *observations[1:]])
                self.build(succeeds=False)

    def test_check_rejects_changed_or_extra_output_without_repairing_it(self):
        self.build()
        self.build("--check")
        for path in (self.dist / "index.html", self.dist / EXPLORER,
                     *(self.dist / download for _, download, _, _ in RELEASES),
                     self.dist / "unexpected.txt"):
            with self.subTest(path=path):
                original = path.read_bytes() if path.exists() else None
                path.write_bytes(b"changed")
                self.build("--check", succeeds=False)
                self.assertEqual(path.read_bytes(), b"changed")
                if original is not None:
                    path.write_bytes(original)
                else:
                    path.unlink()




class StoryEvidence(unittest.TestCase):
    def test_story_inputs(self):
        def records(name):
            with (ROOT / DATA / (name + '.csv')).open() as f:
                return {r['record_id']: r for r in csv.DictReader(f)}

        leopards = sorted((r['year'], r['closing']) for r in records('species_year').values()
                          if r['series_id'] == 'panthera-pardus')
        self.assertEqual([int(n) for _, n in leopards], [68,147,229,256,271])
        transfer = records('rescues')['RES003']
        self.assertEqual((transfer['transfer_from'],transfer['event_date']), ('Tunisia','2024-11-01'))
        stay = records('care')['CARE027']
        self.assertEqual((stay['metric'],stay['value'],stay['unit']),('reported_stay_approx','13','months'))
        food = records('feeding')['FEED077']
        self.assertEqual((food['portion'],food['frequency']),('8–10 kg','Alternate days'))
        self.assertEqual(records('enclosures')['SPACE001']['reported_measurement'],'About 1,100 m²')


if __name__ == "__main__":
    unittest.main()
