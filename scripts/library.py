"""Build a searchable local bibliography with publisher links."""
from html import escape as e
from pathlib import Path
import json

TOPICS = {
    'SRC009': ('Tiger', 'Cohort study', 'Immobilisation performance'),
    'SRC101': ('Tiger', 'Physiological assessment', 'Baseline biomarkers'),
    'SRC102': ('Ring-tailed lemur', 'Case report', 'Diagnosis and surgery'),
    'SRC103': ('Hamadryas baboon', 'Case report', 'Trauma recovery and hand-rearing'),
    'SRC104': ('African lion', 'Clinical case', 'Cardiac findings'),
}


def library(data):
    meta = json.loads((Path(__file__).parents[1]/'site/bibliography.json').read_text())
    summaries = json.loads((Path(__file__).parents[1]/'site/summaries.json').read_text())
    cards = []
    for r in data['sources']:
        key = r['source_id']
        m = meta[key]
        assert m['doi'] == r['doi']
        animal, method, topic = TOPICS[key]
        records = [o for o in data['observations'] if o['source_id']==key]
        links = f'<a href="https://doi.org/{r["doi"]}">DOI {r["doi"]}</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/{r["pmcid"]}/">{r["pmcid"]}</a>'
        links += f'<p><a href="/species?q={animal.replace(" ","+")}">{animal} profiles →</a></p>'
        links += f'<details><summary>{len(records)} extracted observations</summary>'
        for o in records:
            links += f'<p>{e(o["observation_id"])} · {e(o["metric"].replace("_"," "))} · {e(o["reported_form"])}<br>{e(o["source_locator"])}</p>'
        cards.append(dict(key=key, date=r['published_on'], group='Journal article', title=m['title'],
                          authors=m['authors'], publisher=r['publisher'], doi=r['doi'], url=r['url'],
                          note=f'{animal} · {method} · {topic}', detail=links+'</details>', tags=''))
    for r in data['annual_reports']:
        key=r['source_id']
        cza=key.startswith('CZA')
        issuer='Central Zoo Authority' if cza else 'Greens Zoological Rescue and Rehabilitation Centre'
        group='Annual inventory' if cza else 'Annual report'
        rows=[x for x in data['species_year'] if x['source_id']==key]
        tags=' '.join(x['species']+' '+x['scientific_name'] for x in rows)
        cards.append(dict(key=key,date=r['year'],group=group,title=issuer+' · '+group+' '+r['year'],
                          authors=[issuer],publisher=issuer,doi='',url=r['source_url'],note=r['report_scope'],
                          detail=f'<p>{e(r["notes"])}</p><a href="/#inventory">{len(rows)} inventory rows attributed to this source →</a>',tags=tags))
    assert len({c['url'] for c in cards})==len(cards)
    html='''<header><div><small>VANTARA OPEN DATA · RESEARCH</small><h1>Wildlife Research Library</h1><p>Search journal articles and annual filings by species, author, title, topic or identifier.</p></div></header>
    <section id="library"><div class="studio-row"><label>Search<input id="query" type="search" placeholder="Tiger, Allwin, nutrition…"></label>
    <label>Evidence type<select id="type"><option value="">All documents</option><option>Journal article</option><option>Annual report</option><option>Annual inventory</option></select></label></div>
    <p>Choose a publication year or reporting period. Species matches for filings use attributed inventory rows. A matching study does not identify an individual in the inventory.</p>
    <div id="timeline" class="studio-row"></div><output aria-live="polite"></output>
    <div class="studio-row"><button data-format="bib">Export results · BibTeX</button><button data-format="ris">Export results · RIS</button></div>
    <div class="shelf" tabindex="0" role="region" aria-label="Research results">'''
    for c in sorted(cards,key=lambda x:x['date'],reverse=True):
        k=c['key']
        description = ''.join(f'<p class="summary32" lang="{lang}">{e(text)}</p>' for lang,text in zip(('en','hi','gu'),summaries[k]))
        citation={f:c[f] for f in ('key','date','title','authors','publisher','doi','url','group')}
        html+=f'''<article data-ref="{e(json.dumps(citation,ensure_ascii=False))}" data-tags="{e(c['tags'])}">
        <small>{k} · {c["group"]} · {c["date"]}</small>
        <h2>{e(c["title"])}</h2><p>{e(" | ".join(c["authors"]))}</p><b>{e(c["note"])}</b>{description}
        <p><a href="{e(c['url'])}">Open source ↗</a> · {e(c['publisher'])}</p>{c['detail']}
        <div class="studio-row"><button data-format="bib">BibTeX</button><button data-format="ris">RIS</button></div></article>'''
    return html+'''</div><p>Journal metadata checked against <a href="https://www.crossref.org/">Crossref</a>. Filings use descriptive titles and reporting periods. Publication years are omitted when unknown.</p></section><script src="/library.js" defer></script>'''
