"""Compare published snapshots without assigning a reliability score to publishers."""
import csv
from pathlib import Path
from html import escape
import json

ROOT = Path(__file__).resolve().parents[1]


def dashboard(data, labels):
    history = {}
    for path in sorted((ROOT / 'data').glob('v*/data_quality.csv')):
        with path.open(encoding='utf-8-sig') as stream:
            history[path.parent.name] = {
                r['metric']: [int(r['count']), int(r['denominator'])]
                for r in csv.DictReader(stream)
            }
    profiles = [[r[k] for k in ('series_id','common_name','inventory_name','photo_scope','taxon_link','report_group')]
                for r in data['species_master']]
    payload = escape(json.dumps([history, profiles], ensure_ascii=False), quote=False)
    metrics = ''.join(f'<option value="{k}">{v[0]}</option>' for k,v in labels.items())
    reports = ' · '.join(f'<a href="{escape(r["source_url"])}">{escape(r["year"])} ({escape(r["source_id"])})</a>'
                         for r in data['annual_reports'])
    resource = json.loads((ROOT/'monitor/latest.json').read_text())['sources']['resources']
    checked = escape(str(resource.get('last_success') or 'Unavailable'))
    return f"""
    <template id="snapshots">{payload}</template>
    <div class="qd">
    <section id="comparison" hidden>
    <small>01 / COVERAGE OVER TIME</small><h2>Compare releases</h2>
    <div class="controls"><label>Measure<select id="measure">{metrics}</select></label>
    <label>Compare with<select id="baseline"></select></label></div>
    <div id="bars" aria-live="polite"></div>
    <p>Coverage is the share of records meeting each criterion. See evidence coverage below for definitions. Each release uses its own denominator.</p>
    </section>
    <section id="gaps" hidden>
    <small>02 / SPECIES PROFILES</small><h2>Find missing evidence</h2>
    <div class="controls"><label>Common or scientific name<input id="species-query" type="search" placeholder="Try Abronia"></label>
    <label>Group<select id="group"><option value="">All groups</option></select></label>
    <label>Evidence<select id="gap"><option value="missing">Missing either link</option><option value="photo">Missing photo</option><option value="taxon">Missing taxon link</option><option value="indirect">Indirect photo</option><option value="all">All profiles</option></select></label></div>
    <p id="matches" role="status"></p><div id="records"></div>
    <div class="controls"><button id="back-page">Previous</button><button id="next-page">Next</button></div>
    <p>Indirect photos use a related name, parent species or genus. Open a profile to check attribution.</p>
    </section>
    <section><small>03 / REPORT WATCH</small><h2>Annual report coverage</h2>
    <p>{reports}</p><p>2025–26 is absent from this dataset. Last successful resources scan (UTC) <time>{checked}</time>. A scan can miss dynamically loaded files.</p>
    <a href="https://vantara.in/en/resources?section-resource-list-tag=Annual+Report">Check the official listing ↗</a> · <a href="/#updates">Monitor updates</a>
    <h2>Contribute a correction</h2><p>Include a public source, page or table number and the affected record. For images include creator and license. GitHub submissions are public. Omit personal information.</p>
    <a class="audit-download" href="https://github.com/LimaniBhavik/vantara-open-data/issues/new?title=Evidence%20review&amp;body=Record%20ID%3A%0ASource%20URL%3A%0APage%20or%20table%3A%0AProposed%20change%3A">Submit evidence ↗</a></section></div>
    <script defer src="/quality.js"></script>"""
