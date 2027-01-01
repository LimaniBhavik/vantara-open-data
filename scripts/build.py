"""Render only the reviewed public release. Run from a checkout with Python 3.9+."""
from urllib.parse import urlsplit
import argparse
from explorer import ADDITIONS, explorer
import csv
import hashlib
import io
import json
import re
from datetime import date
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
STATIC = ("assets/land.svg", "assets/charts.css", "assets/charts.js", "assets/app.js", "assets/style.css", "assets/tiger.svg", "_headers")
STUDIES = {
    "SRC009": ("Tiger", "Annual health checks", range(11, 16)),
    "SRC101": ("Tiger", "Second tiger study", range(101, 109)),
    "SRC102": ("Lemur", "Ring-tailed lemur", range(109, 117)),
    "SRC103": ("Baboon", "Hamadryas baboon", range(117, 126)),
    "SRC104": ("Lion", "African lion cub", range(126, 130)),
}
TITLES = {
    "study_sample_size": "Study sample", "male_sample_size": "Male tigers",
    "female_sample_size": "Female tigers", "scientific_name_as_reported": "Scientific name",
    "social_return_after_follow_up": "Follow-up before rejoining group",
    "study_age_min": "Youngest age", "study_age_max": "Oldest age",
    "sample_count": "Biological samples", "sex_as_reported": "Sex",
}
ARTICLE_ROOT = "https://www.frontiersin.org/journals/veterinary-science/articles/"


def read_release(version, hashes):
    expected_files = FILES | {UPLOAD_ONLY}
    if version in ("1.8.0","1.9.0","2.0.0","2.1.0","2.2.0","2.3.0","2.4.0","2.5.0","2.6.0","2.7.0","2.8.0"):
        expected_files |= {"species_master.csv","name_review.csv","data_quality.csv","source_registry.csv"}
    if version in ("1.3.0","1.4.0","1.5.0","1.6.0","1.7.0","1.8.0","1.9.0","2.0.0","2.1.0","2.2.0","2.3.0","2.4.0","2.5.0","2.6.0","2.7.0","2.8.0"):expected_files.add("photo_index.csv")
    if version in ("0.3.0", "0.4.0", "0.5.0", "0.6.0", "0.7.0", "0.8.0", "0.9.0","1.0.0","1.1.0","1.2.0","1.2.1","1.3.0","1.4.0","1.5.0","1.6.0","1.7.0","1.8.0","1.9.0","2.0.0","2.1.0","2.2.0","2.3.0","2.4.0","2.5.0","2.6.0","2.7.0","2.8.0"):
        expected_files |= ADDITIONS
    if version in ("0.5.0","0.6.0", "0.7.0", "0.8.0", "0.9.0","1.0.0","1.1.0","1.2.0","1.2.1","1.3.0","1.4.0","1.5.0","1.6.0","1.7.0","1.8.0","1.9.0","2.0.0","2.1.0","2.2.0","2.3.0","2.4.0","2.5.0","2.6.0","2.7.0","2.8.0"): expected_files |= {"feeding.csv","enclosures.csv"}
    if version in ("0.4.0","0.5.0","0.6.0", "0.7.0", "0.8.0", "0.9.0","1.0.0","1.1.0","1.2.0","1.2.1","1.3.0","1.4.0","1.5.0","1.6.0","1.7.0","1.8.0","1.9.0","2.0.0","2.1.0","2.2.0","2.3.0","2.4.0","2.5.0","2.6.0","2.7.0","2.8.0"):
        expected_files |= {"country_labels.csv", "care_intervals.csv"}
    if version in ("0.9.0","1.0.0","1.1.0","1.2.0","1.2.1","1.3.0","1.4.0","1.5.0","1.6.0","1.7.0","1.8.0","1.9.0","2.0.0","2.1.0","2.2.0","2.3.0","2.4.0","2.5.0","2.6.0","2.7.0","2.8.0"): expected_files |= {"weekday_feeding.csv","institutions.csv"}
    if version in ("0.8.0","0.9.0","1.0.0","1.1.0","1.2.0","1.2.1","1.3.0","1.4.0","1.5.0","1.6.0","1.7.0","1.8.0","1.9.0","2.0.0","2.1.0","2.2.0","2.3.0","2.4.0","2.5.0","2.6.0","2.7.0","2.8.0"): expected_files.add("feeding_matches.csv")
    if version not in ("0.1.0", "0.2.0", "0.3.0", "0.4.0", "0.5.0", "0.6.0", "0.7.0", "0.8.0", "0.9.0","1.0.0","1.1.0","1.2.0","1.2.1","1.3.0","1.4.0","1.5.0","1.6.0","1.7.0","1.8.0","1.9.0","2.0.0","2.1.0","2.2.0","2.3.0","2.4.0","2.5.0","2.6.0","2.7.0","2.8.0") or set(hashes) != expected_files:
        raise ValueError("Unexpected release or file list")
    folder = ROOT / "data" / ("v" + version)
    payload = {}
    for name, expected in hashes.items():
        path = folder / name
        if path.resolve() != path:
            raise ValueError("Release files must be local")
        raw = path.read_bytes()
        if hashlib.sha256(raw).hexdigest() != expected:
            raise ValueError("Review checksum mismatch for " + name)
        payload[name] = raw
    return payload


def records(raw):
    reader = csv.DictReader(io.StringIO(raw.decode("utf-8-sig"), newline=""))
    if not reader.fieldnames or len(set(reader.fieldnames)) != len(reader.fieldnames):
        raise ValueError("Missing or duplicate header")
    rows = list(reader)
    if any(None in r or None in r.values() for r in rows):
        raise ValueError("Inconsistent number of columns")
    return rows


def index(rows, *fields):
    unique = {tuple(row[k] for k in fields) for row in rows}
    if len(unique) != len(rows):
        raise ValueError("Duplicate fields " + repr(fields))
    return {((r[fields[0]]) if len(fields)==1 else tuple(r[k] for k in fields)): r for r in rows}


def validate(payload, previous):
    sources = records(payload["sources.csv"])
    obs = records(payload["observations.csv"])
    by_source = index(sources, "source_id")
    for field in ("doi", "pmcid", "url"):
        index(sources, field)
    if set(by_source) != STUDIES.keys():
        raise ValueError("Unreviewed source set")
    ids = index(obs, "observation_id")
    index(obs, "subject_id", "metric", "period_label")
    mapping = {f"OBS{i:03d}": src for src, (_, _, group) in STUDIES.items() for i in group}
    if set(ids) != mapping.keys():
        raise ValueError("Unapproved or missing observation")
    for r in sources:
        if (r["url"] != ARTICLE_ROOT + r["doi"] + "/full"
                or not re.fullmatch(r"10\.3389/fvets\.2026\.\d+", r["doi"])
                or not re.fullmatch(r"PMC\d+", r["pmcid"])
                or r["license_url"] != "https://creativecommons.org/licenses/by/4.0/"
                or r["license_label"] != "CC BY 4.0" or not r["attribution_text"]
                or r["reuse_status"] != "open_license_identified" or r["crossmark_state"] != "current"):
            raise ValueError("Source or rights check failed for " + r["source_id"])
    for key, r in ids.items():
        s = by_source[mapping[key]]
        if (s["source_id"] != r["source_id"] or r["source_url"] != s["url"]
                or r["review_status"] != "release_reviewed" or not r["source_locator"]
                or r["evidence_status"] != "source_reported" or not r["value"]
                or r["verification_status"] != "verified_against_source"
                or r["reviewed_on"] != s["checked_on"] or r["collected_on"] > r["reviewed_on"]
                or r["value_type"] not in ("text", "number")
                or (r["value_type"] == "number" and (not r["unit"] or not r["value"].isdigit()))):
            raise ValueError("Missing evidence or invalid value for " + key)
    for row in records(previous["observations.csv"]):
        current = ids[row["observation_id"]]
        if any(current[k] != row[k] for k in row if k != "source_locator"):
            raise ValueError("Unexpected change to published study")
    for sid in ("SRC009", "SRC101"):
        group = [r for r in obs if r["source_id"] == sid]
        subject, = {r["subject_id"] for r in group}
        metrics = {r["metric"]: int(r["value"]) for r in group if r["value_type"] == "number"}
        if not subject or metrics["study_sample_size"] != metrics["male_sample_size"] + metrics["female_sample_size"]:
            raise ValueError("Study groups do not reconcile")
    if ids["OBS011"]["subject_id"] == ids["OBS101"]["subject_id"] or ids["OBS107"]["unit"] != "samples":
        raise ValueError("Do not merge tiger studies or treat samples as animals")
    return by_source, obs


def render_row(row, source):
    metric = row["metric"]
    category, study, _ = STUDIES[row["source_id"]]
    label = TITLES.get(metric, metric.replace("_", " ").capitalize())
    value = escape(row["value"])
    if metric == "scientific_name_as_reported":
        value = "<i>" + value + "</i>"
    unit = ' <span class="row-unit">' + escape(row["unit"]) + "</span>" if row["unit"] else ""
    scope = " · group" if row["subject_type"] == "animal_group" else ""
    return f"""<tr id="{row['observation_id']}" data-value-type="{escape(row['value_type'])}" data-animal="{category}">
        <td><span class="row-label">{escape(label)}</span> <span class="row-id">{row['observation_id']} · {study}{scope}</span></td>
        <td><span class="row-value">{value}</span>{unit}</td>
        <td>{escape(row['notes'])}</td>
        <td><a class="evidence-link" href="{escape(source['url'])}">{row['source_id']} ↗</a>
        <span class="row-locator">{escape(row['source_locator'])}</span></td>
      </tr>"""


def citation(source):
    sid = source["source_id"]
    return f"""<details class="paper" id="{sid}">
      <summary>{STUDIES[sid][1]} <small>{sid}</small></summary>
      <p>{escape(source["attribution_text"])}</p>
      <div class="source-links"><a href="{escape(source["url"])}">Publisher ↗</a>
      <a href="https://pmc.ncbi.nlm.nih.gov/articles/{source['pmcid']}/">PMC ↗</a>
      <a href="https://doi.org/{escape(source["doi"])}">DOI ↗</a></div></details>"""


def render(config, sources, obs, charts):
    feed = json.loads((ROOT / "monitor/latest.json").read_text(encoding="utf8"))
    latest = feed["sources"]["youtube"]["items"]
    video = ""
    if latest and re.fullmatch(r"[A-Za-z0-9_-]{11}", latest[0]["id"]):
        day = date.fromisoformat(latest[0]["published"])
        video = f'<a href="https://www.youtube.com/watch?v={latest[0]["id"]}">YouTube upload · {day:%d %b %Y} ↗</a>'
    values = dict(VERSION=config["version"], REVIEW_DATE=config["reviewed_on"],
                  REVIEW_LABEL=date.fromisoformat(config["reviewed_on"]).strftime("%d %B %Y"),
                  LICENSE_URL=sources["SRC009"]["license_url"], GITHUB=config["github_repository"],
                  KAGGLE=config["kaggle_url"], PROFILE=config["github_profile"], N=len(obs),
                  CHECKED=feed["checked_at"], PAPERS=len(sources), SNAPSHOT=json.dumps(feed, separators=(",", ":")))
    safe = {k: escape(str(v)) for k, v in values.items()}
    safe["VIDEO"] = video
    from stories import stories
    images = json.loads((SITE / "images.json").read_text())
    safe["PHOTO"], safe["STORIES"] = stories(json.loads(charts), images["panthera-pardus"])
    safe["ANNUAL"] = f'{len(json.loads(charts)["species_year"]):,}'
    safe["EXPLORER"] = (SITE / "explorer.html").read_text(encoding="utf8")
    safe["ROWS"] = "\n".join(render_row(r, sources[r["source_id"]]) for r in obs)
    safe["CITATIONS"] = "\n".join(citation(s) for s in sources.values())
    safe["CREDITS"] = " · ".join(
        f'<a href="{escape(s["url"])}">{escape(s["attribution_text"].split()[0])} et al. ({sid})</a>'
        for sid, s in sources.items())
    return Template((SITE/"index.template.html").read_text(encoding="utf8")).substitute(safe).encode()


def organisations(config, payload):
    rows = records(payload["institutions.csv"])
    by_id = index(rows, "record_id")
    index(rows, "topic", "entity", "role")
    if len(rows) != 46:
        raise ValueError("Missing institutional evidence")
    articles = []
    for row in rows:
        url = urlsplit(row["source_url"])
        if (url.scheme != "https" or url.hostname not in {"cza.nic.in", "www.ril.com", "vantara.in", "www.rktewt.in",
            "www.gzrrc.in", "cms.vantara.in", "api.sci.gov.in", "www.pib.gov.in"}
            or any(not v.strip() for k,v in row.items() if k!="period")):
            raise ValueError("Invalid institutional source")
        date.fromisoformat(row["checked_on"])
        r = {k:escape(v) for k,v in row.items()}
        articles.append(f'<article id="{r["record_id"]}" data-topic="{r["topic"]}"><div><small>{r["topic"]} · {r["period"] or "Undated"}</small><h3>{r["entity"]}</h3><b>{r["role"]}</b></div><div><p>{r["detail"]}</p><a href="{r["source_url"]}">{r["locator"]} ↗</a></div></article>')
    def node(i):
        r = by_id[f"ORG{i:03d}"]
        return f'<a href="{escape(r["source_url"])}"><small>{escape(r["role"])}</small><strong>{escape(r["entity"])} ↗</strong></a>'
    options = "".join(f"<option>{escape(v)}</option>" for v in dict.fromkeys(r["topic"] for r in rows))
    selected = {"African Forest Elephant","Cheetah","Northeast African Cheetah","Eastern Gorilla",
                "Okapi","Chimpanzee","Bengal Tiger","Asiatic Lion","African Lion","Ring-tailed Lemur",
                "Sumatran Orangutan","Bornean Orangutan","Tapanuli orangutan","Indian Rhinoceros (Greater One-horned Rhino)"}
    sample = sorted((r for r in records(payload["species_year.csv"]) if r["source_id"]=="CZA2025" and r["species"] in selected),
                    key=lambda r: -int(r["closing"]))
    if {r["species"] for r in sample} != selected or len(sample)!=len(selected):
        raise ValueError("Review species comparison")
    report = index(records(payload["annual_reports.csv"]),"source_id")["CZA2025"]
    chart = []
    for r in sample:
        chart.append(f'<a href="{escape(report["source_url"])}" title="{escape(r["locator"])}"><span>{escape(r["species"])}<small>{escape(r["scientific_name"])} · p. {r["page"]} ↗</small></span><meter min="0" max="{sample[0]["closing"]}" value="{r["closing"]}"></meter><b>{r["closing"]}</b></a>')
    return Template((SITE/"organizations.template.html").read_text()).substitute(
        DATE=config["reviewed_on"], VERSION=config["version"], COUNT=len(rows), OPTIONS=options,
        CHART="".join(chart), SUPPORT=node(1)+node(2), HUB=node(3), CENTRES=node(4)+node(5), SOCIETY=node(6),
        EVIDENCE="".join(articles), KAGGLE=escape(config["kaggle_url"]), GITHUB=escape(config["github_repository"])).encode()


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


def outputs(preview=False):
    config = json.loads((ROOT / "publication.json").read_text(encoding="utf-8"))
    version = config["version"]
    current = read_release(version, config["files"])
    previous = read_release("0.1.0", config["previous_files"])
    meta = json.loads(current.pop(UPLOAD_ONLY))
    previous.pop(UPLOAD_ONLY)
    v02 = read_release("0.2.0", config["v02_files"])
    v02.pop(UPLOAD_ONLY)
    v03 = read_release("0.3.0", config["v03_files"])
    v03.pop(UPLOAD_ONLY)
    if (not preview and not config["kaggle_published"]) or config["kaggle_url"] != "https://www.kaggle.com/datasets/" + meta["id"] + "/versions/29":
        raise ValueError("Verify Kaggle release before building")
    sources, obs = validate(current, previous)
    v04 = read_release("0.4.0",config["v04_files"])
    v04.pop(UPLOAD_ONLY)
    v05 = read_release("0.5.0",config["v05_files"])
    v05.pop(UPLOAD_ONLY)
    v06 = read_release("0.6.0",config["v06_files"])
    v06.pop(UPLOAD_ONLY)
    v07 = read_release("0.7.0",config["v07_files"])
    v07.pop(UPLOAD_ONLY)
    v08 = read_release("0.8.0",config["v08_files"])
    v08.pop(UPLOAD_ONLY)
    v09 = read_release("0.9.0",config["v09_files"])
    v09.pop(UPLOAD_ONLY)
    v10 = read_release("1.0.0",config["v10_files"])
    v10.pop(UPLOAD_ONLY)
    v11 = read_release("1.1.0",config["v11_files"])
    v11.pop(UPLOAD_ONLY)
    v12 = read_release("1.2.0",config["v12_files"])
    v12.pop(UPLOAD_ONLY)
    v13 = read_release("1.2.1",config["v13_files"])
    v13.pop(UPLOAD_ONLY)
    v14 = read_release("1.3.0",config["v14_files"])
    v14.pop(UPLOAD_ONLY)
    v15 = read_release("1.4.0",config["v15_files"])
    v15.pop(UPLOAD_ONLY)
    v16 = read_release("1.5.0",config["v16_files"])
    v16.pop(UPLOAD_ONLY)
    v17 = read_release("1.6.0",config["v17_files"])
    v17.pop(UPLOAD_ONLY)
    v18 = read_release("1.7.0",config["v18_files"])
    v18.pop(UPLOAD_ONLY)
    v19 = read_release("1.8.0",config["v19_files"])
    v19.pop(UPLOAD_ONLY)
    v20 = read_release("1.9.0",config["v20_files"])
    v20.pop(UPLOAD_ONLY)
    v21 = read_release("2.0.0",config["v21_files"])
    v21.pop(UPLOAD_ONLY)
    v22 = read_release("2.1.0",config["v22_files"])
    v22.pop(UPLOAD_ONLY)
    v23 = read_release("2.2.0",config["v23_files"])
    v23.pop(UPLOAD_ONLY)
    v24 = read_release("2.3.0",config["v24_files"])
    v24.pop(UPLOAD_ONLY)
    v25 = read_release("2.4.0",config["v25_files"])
    v25.pop(UPLOAD_ONLY)
    v26 = read_release("2.5.0",config["v26_files"])
    v26.pop(UPLOAD_ONLY)
    v27 = read_release("2.6.0",config["v27_files"])
    v27.pop(UPLOAD_ONLY)
    v28 = read_release("2.7.0",config["v28_files"])
    v28.pop(UPLOAD_ONLY)
    charts = explorer(current, v08, records, index)
    result = {"index.html": render(config, sources, obs, charts), "assets/explorer.json": charts}
    result["organizations.html"] = organisations(config,current)
    from atlas import atlas, finder
    result["index.html"]=result["index.html"].replace(b"<!--ATLAS-->",finder(True).encode())
    result["_routes.json"]=(SITE/"_routes.json").read_bytes()
    result.update(atlas(current, records))
    from platform_data import exports
    result.update(exports(v27, v26, json.loads((ROOT/'data/v2.6.0/dataset-metadata.json').read_text()), '2.6.0'))
    from integration import integrate
    old = integrate(exports(v28, v27, json.loads((ROOT/'data/v2.7.0/dataset-metadata.json').read_text()), '2.7.0'),
                    dict(version='2.7.0',reviewed_on='2026-12-29'),SITE)
    result.update({k:v for k,v in old.items() if k.startswith('api/v2.7.0/')})
    result.update(integrate(exports(current, v28, meta, version),config,SITE))
    menu=(SITE/'menu.html').read_bytes()
    for key in list(result):
        if key.endswith('.html'):
            from discovery import enhance
            result[key]=enhance(key,result[key]).replace(b'</nav>',menu+b'</nav>',1)
    for asset in ('observatory.html','observatory.js','observatory.css','maps38.json','maps39.json','discovery.html','network.css','network.js','research.html','research.css','research.js','events35.json','intelligence.html','intelligence.css','intelligence.js','aliases34.json','years34.json','conservation.html','conservation.js','conservation.css','records33.json','borders33.json','hub.html','hub.js','hub.css','knowledge.json','languages.js','global.html','global.js','global.css','quality.js','developers.js','library.js','care.js','studio.js','atlas.js','atlas.css','discovery.js','discovery.css'):
        result[asset]=(SITE/asset).read_bytes()
    for name in STATIC:
        path = SITE / name
        if path.resolve() != path:
            raise ValueError("Unexpected symlink")
        result[name] = path.read_bytes()
    for release, files, name, prepared in (
        ("0.1.0", previous, "tiger-study", "2026-12-19"),
        ("0.2.0", v02, "wildlife-studies", "2026-12-20"),
        ("0.3.0", v03, "open-data", "2026-12-21"),
        ("0.4.0", v04, "open-data", "2026-12-21"),
        ("0.5.0", v05, "open-data", "2026-12-22"),
        ("0.6.0", v06, "open-data", "2026-12-22"),
        ("0.7.0", v07, "open-data", "2026-12-22"),
        ("0.8.0", v08, "open-data", "2026-12-22"),
        ("0.9.0", v09, "open-data", "2026-12-27"),
        ("1.0.0", v10, "open-data", "2026-12-27"),
        ("1.1.0", v11, "open-data", "2026-12-27"),
        ("1.2.0", v12, "open-data", "2026-12-27"),
        ("1.2.1", v13, "open-data", "2026-12-27"),
        ("1.3.0", v14, "open-data", "2026-12-27"),
        ("1.4.0", v15, "open-data", "2026-12-27"),
        ("1.5.0", v16, "open-data", "2026-12-28"),
        ("1.6.0", v17, "open-data", "2026-12-28"),
        ("1.7.0", v18, "open-data", "2026-12-28"),
        ("1.8.0", v19, "open-data", "2026-12-29"),
        ("1.9.0", v20, "open-data", "2026-12-29"),
        ("2.0.0", v21, "open-data", "2026-12-29"),
        ("2.1.0", v22, "open-data", "2026-12-29"),
        ("2.2.0", v23, "open-data", "2026-12-29"),
        ("2.3.0", v24, "open-data", "2026-12-29"),
        ("2.4.0", v25, "open-data", "2026-12-29"),
        ("2.5.0", v26, "open-data", "2026-12-29"),
        ("2.6.0", v27, "open-data", "2026-12-29"),
        ("2.7.0", v28, "open-data", "2026-12-29"),
        (version, current, "open-data", config["prepared_on"]),
    ):
        result.update({f"data/v{release}/{key}": value for key, value in files.items()})
        result[f"downloads/vantara-gzrrc-{name}-v{release}.zip"] = archive(files, date.fromisoformat(prepared))
    from conservation import tables
    additions = tables(SITE,current['species_master.csv'])
    result['downloads/conservation-v3.3.zip'] = archive({**current,**additions},date(2026,12,30))
    from research import supplements
    baseline = {**current, **additions}
    research = {**baseline, **supplements(SITE, baseline)}
    result['downloads/research-v3.5.zip'] = archive(research, date(2026,12,31))
    from discovery_network import network
    result['network.json'], discovery = network(SITE)
    result['downloads/discovery-v3.6.zip'] = archive({**research, **discovery}, date(2026,12,31))
    from workspace import statistics_table
    workspace = {
        **research, **discovery, 'observation_statistics.csv': statistics_table(SITE),
        'WORKSPACE.md': (SITE/'WORKSPACE.md').read_bytes()
    }
    result['downloads/workspace-v3.7.zip'] = archive(workspace, date(2027,1,1))
    from observatory import observatory
    result['forecasts38.json'], extras = observatory(SITE)
    result['downloads/observatory-v3.8.zip'] = archive({**workspace,**extras},date(2027,1,1))
    from observatory import monitoring
    result['monitoring.json'], additions = monitoring(SITE,research)
    result['downloads/monitoring-v3.9.zip'] = archive({**workspace,**extras,**additions},date(2027,1,1))
    from portal import portal
    prior={**workspace,**extras,**additions}
    result['search-index.json'],result['portal.json'],new=portal(SITE,prior,result['search-index.json'])
    result['downloads/portal-v4.0.zip']=archive({**prior,**new},date(2027,1,1))
    from verification41 import evidence
    result['evidence.json'],checks=evidence(SITE,prior)
    result['downloads/evidence-v4.1.zip']=archive({**prior,**new,**checks},date(2027,1,1))
    for asset in ('portal.js','portal.css','evidence.html','evidence.css','evidence.js'):
        result[asset]=(SITE/asset).read_bytes()
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Compare dist to the approved build without writing")
    parser.add_argument("--preview", action="store_true", help="Allow local review before publishing to Kaggle")
    args = parser.parse_args()
    expected = outputs(args.preview)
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
