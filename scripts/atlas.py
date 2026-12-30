from evidence import evidence, subject_pages, inventory_evidence
from wildlife import drawing
from html import escape as e
from collections import defaultdict
import re,json
from pathlib import Path

def finder(preview):
    mode='preview' if preview else 'full'
    link='<a class="see-all" href="/species.html">Explore all 887 profiles →</a>' if preview else ''
    return f"""<section class="finder" data-mode="{mode}"><div class="kicker">887 profiles · 1,381 annual records</div><h2>Species profiles</h2>
    <input type="search" aria-label="Find species" placeholder="Search by common or scientific name">
    <output aria-live="polite">Loading profiles…</output><div class="tiles" tabindex="0"></div>
    {link}<p>884 reference photos · 3 illustration-only profiles. <a href="/data/v2.8.0/photo_index.csv" download>Download image sources ↓</a> · <a href="/subjects.html">Browse care subjects and groups</a></p></section>"""


def atlas(files, records):
    data={k[:-4]:records(v) for k,v in files.items() if k.endswith('.csv')}
    sources={r['source_id']:r['source_url'] for r in data['annual_reports']}
    groups=defaultdict(list)
    for r in data['species_year']:
        assert re.fullmatch('[a-z0-9-]+',r['series_id'])
        groups[r['series_id']].append(r)
    assert len(groups)==887
    pages={}
    def page(title, body):
        return (f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Vantara Open Data</title><link href="/atlas.css" rel="stylesheet"><script defer src="/atlas.js"></script>
</head><body class="field"><main><nav class="directory" aria-label="Main navigation"><a href="/"><img src="/assets/tiger.svg" alt="">Vantara Open Data</a><a href="/species">Species</a><a href="/#inventory">Charts</a><a href="/#countries">Map</a><a href="/#updates">Updates</a><a href="/#sources">Sources</a><a href="/#download">Download ↓</a></nav>
{body}<footer>Independent project · v2.8 · Sources credited beside each entry. Thanks to <a href="https://vantara.in/en">Vantara</a>, GZRRC, <a href="https://cza.nic.in/">CZA</a> and the cited researchers. <a href="/data/v2.8.0/LICENSE.md">Credits &amp; licensing</a></footer></main></body></html>''').encode()
    credits={r['series_id']:r for r in data['photo_index']}
    assert len(credits)==len(data['photo_index'])==887 and credits.keys()==groups.keys()
    master={r['series_id']:r for r in data['species_master']}
    subjects=evidence(data)
    pages.update(subject_pages(subjects,page))
    cards=[]
    images=json.loads((Path(__file__).resolve().parents[1]/'site/images.json').read_text())
    assert images.keys()<=groups.keys() and len({r[2] for r in images.values()})==len(images)
    for slug,rows in sorted(groups.items(),key=lambda item:item[1][-1]['species'].lower()):
        last=rows[-1]
        name,sci=e(last['species']),e(last['scientific_name'])
        icon=next((v for k,v in [('aves','🐦'),('bird','🐦'),('rept','🦎'),('amph','🐸'),('mamm','🐾'),('fish','🐟')] if k in last['locator'].lower()),'🌿')
        photo=images.get(slug)
        credit=credits[slug]
        assert credit['inventory_name']==last['scientific_name']
        assert (photo[3] if photo else '')==credit['photo_source']
        art=drawing(slug,last['species'],icon)
        if not photo:
            pages['art/'+slug+'.svg']=art.encode()
        portrait=''

        if photo:
            taxon,code,url,source,author,license,terms=photo
            assert taxon==last['scientific_name'] and re.fullmatch('[QiC][0-9]+',code)
            assert source.startswith(('https://commons.wikimedia.org/wiki/File:','https://www.inaturalist.org/photos/'))
            assert url.startswith(('https://upload.wikimedia.org/','https://thumb.wikimedia.org/','https://inaturalist-open-data.s3.amazonaws.com/'))
            match='https://www.wikidata.org/wiki/'+code if code.startswith('Q') else 'https://www.inaturalist.org/taxa/'+code[1:]
            if code.startswith('C'):
                match=credit['taxon_url']
                assert match==source or match.startswith('https://commons.wikimedia.org/wiki/Category:')
            terms=terms if terms.startswith('https://creativecommons.org/') else source
            portrait=f'<img src="{e(url)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="{e(credit["photo_taxon"])} reference image"><a href="{e(source)}">Image ↗</a> · {e(author)} · <a href="{e(terms)}">{e(license)}</a> · <a href="{match}">Taxon ↗</a>'
            if credit['photo_taxon']!=taxon:
                portrait+=f'<br>Photo identified as <i>{e(credit["photo_taxon"])}</i> · <a href="{e(credit["name_source"])}">{e(credit["match_type"])} ↗</a>'
        motion=f'<div class="motion">{art}<small>Stylised illustration</small><button type="button" aria-pressed="false">Play movement</button></div>'
        if photo:portrait='<figure>'+portrait+'</figure>'
        else:motion+='<small>Reference photograph unavailable</small>'
        if slug=='pelusios-upembae':
            motion+='<p><a href="https://turtles.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?cat=CTAB_MEDIA&amp;epi=11&amp;id=7912">View museum specimen photographs at Naturalis ↗</a></p>'
        if slug=='abronia-aurita':
            motion+='<p><a href="https://www.gbif.org/occurrence/1320062788">Smithsonian specimen USNM 6769 and photo record ↗</a></p>'
        summary = {}
        info = master[slug]
        history = {r['year']:int(r['closing']) for r in rows}
        cards.append([slug,last['species'],last['scientific_name'],last['closing'],icon,photo,credit['photo_taxon'],info['report_group'],history,summary,info['photo_scope']])
        body=f'<header><div><small>GZRRC / FIELD RECORD · {icon}</small><h1>{name}</h1><i id="taxon">{sci}</i></div>{portrait}</header><section class="motion-panel"><h2>{name} in motion</h2>{motion}</section>'
        info=master[slug]
        authority=info['taxon_link']
        badge=e(info['photo_scope'])
        taxlink=f'<a href="{e(authority)}">Reference taxon ↗</a>' if authority else 'Taxon link pending'
        body+=f'<section class="tax-summary"><strong>{e(info['report_group'])} · Photo scope · {badge}</strong> {taxlink} <a href="/species?compare={slug}">Compare in atlas →</a> <a href="/quality">How we check records</a></section>'
        body+='<section><h2>Closing inventory</h2><p>Each bar shows the count at year end. Missing years have no record.</p>'
        peak=max(1,max(int(x['closing']) for x in rows))
        for x in rows:
            body+=f'''<article><b>{e(x['year'])} · {x['closing']}</b><progress value="{x['closing']}" max="{peak}" aria-label="Closing count"></progress><a href="{e(sources[x['source_id']])}">{x['source_id']} · {x['page_type']} p. {x['page']} · {e(x['locator'])}</a><small>{e(x['review_note'])}</small></article>'''
        body+='</section>'+inventory_evidence(subjects,slug,last,rows,summary)
        related=[r for r in credits.values() if credit['photo_taxon'] and r['photo_taxon']==credit['photo_taxon'] and r['series_id']!=slug]
        for r in related:
            body+=f'<section><h2>Related inventory label</h2><a href="/species/{e(r["series_id"])}">{e(r["inventory_name"])}</a> shares this photo taxon. Review the source names before combining counts.</section>'
        related_query = {'lemur-catta':'PMC13825130','papio-hamadryas':'PMC13544390','panthera-leo':'PMC13789863'}.get(slug)
        if slug.startswith('panthera-tigris-'):
            related_query='Panthera+tigris'
        if related_query:
            body+=f'<section><a href="/library?type=Journal+article&amp;q={related_query}">Related species research →</a></section>'
        pages['species/'+slug+'.html']=page(name,body)
    cards.sort(key=lambda c:(c[5] is None,-int(c[3])))
    pages['profiles.json']=json.dumps(cards,ensure_ascii=False).encode()
    pages['species.html']=page('Species atlas',finder(False))
    from discovery import discover
    from geography import geography
    from library import library
    pages["notebooks.html"]=page("Reproducible notebooks",(Path(__file__).resolve().parents[1]/"site/notebooks.html").read_text())
    pages["lab.html"]=page("Global Data Lab",(Path(__file__).resolve().parents[1]/"site/lab.html").read_text())
    pages["developers.html"]=page("Open Data Developer Platform",(Path(__file__).resolve().parents[1]/"site/developers.html").read_text())
    pages["library.html"]=page("Wildlife Research Library",library(data))
    pages["care.html"]=page("Wildlife Care Explorer",(Path(__file__).resolve().parents[1]/"site/care.html").read_text())
    pages["studio.html"]=page("Interactive Chart Studio",(Path(__file__).resolve().parents[1]/"site/studio.html").read_text())
    pages.update(geography(data, page))
    pages.update(discover(data, subjects, page))
    return pages
