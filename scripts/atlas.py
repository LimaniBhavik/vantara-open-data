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
    <button hidden>Show 12 more</button>{link}<p>856 reference photos · 31 illustration-only profiles. <a href="/data/v1.3.0/photo_index.csv" download>Download image sources ↓</a> · Open a profile for image credits and sources.</p></section>"""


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
        return (f'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Vantara Open Data</title><link href="/atlas.css" rel="stylesheet"><script defer src="/atlas.js"></script>
<body class="field"><main><nav class="directory" aria-label="Main navigation"><a href="/"><img src="/assets/tiger.svg" alt="">Vantara Open Data</a><a href="/species">Species</a><a href="/#inventory">Charts</a><a href="/#countries">Map</a><a href="/#updates">Updates</a><a href="/#sources">Sources</a><a href="/#download">Download ↓</a></nav>
{body}<footer>Independent project · v1.3 · Sources credited beside each entry. Thanks to <a href="https://vantara.in/en">Vantara</a>, GZRRC, <a href="https://cza.nic.in/">CZA</a> and the cited researchers. <a href="/data/v1.3.0/LICENSE.md">Credits &amp; licensing</a></footer></main></body></html>''').encode()
    credits={r['series_id']:r for r in data['photo_index']}
    assert len(credits)==len(data['photo_index'])==887 and credits.keys()==groups.keys()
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
            assert taxon==last['scientific_name'] and re.fullmatch('[Qi][0-9]+',code)
            assert source.startswith(('https://commons.wikimedia.org/wiki/File:','https://www.inaturalist.org/photos/'))
            assert url.startswith(('https://upload.wikimedia.org/','https://thumb.wikimedia.org/','https://inaturalist-open-data.s3.amazonaws.com/'))
            match='https://www.wikidata.org/wiki/'+code if code.startswith('Q') else 'https://www.inaturalist.org/taxa/'+code[1:]
            terms=terms if terms.startswith('https://creativecommons.org/') else source
            portrait=f'<img src="{e(url)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="{e(credit["photo_taxon"])} reference image"><a href="{e(source)}">Image ↗</a> · {e(author)} · <a href="{e(terms)}">{e(license)}</a> · <a href="{match}">Taxon ↗</a>'
            if credit['photo_taxon']!=taxon:
                portrait+=f'<br>Photo identified as <i>{e(credit["photo_taxon"])}</i> · <a href="{e(credit["name_source"])}">{e(credit["match_type"])} ↗</a>'
        motion=f'<div class="motion">{art}<small>Stylised illustration</small><button type="button" aria-pressed="false">Play movement</button></div>'
        if photo:portrait='<figure>'+portrait+'</figure>'
        else:motion+='<small>Reference photograph unavailable</small>'
        cards.append([slug,last['species'],last['scientific_name'],last['closing'],icon,photo,credit['photo_taxon']])
        body=f'<header><div><small>GZRRC / FIELD RECORD · {icon}</small><h1>{name}</h1><i id="taxon">{sci}</i></div>{portrait}</header><section class="motion-panel"><h2>{name} in motion</h2>{motion}</section>'
        body+='<section><h2>Closing inventory</h2><p>Each bar shows the count at year end. Missing years have no record.</p>'
        peak=max(1,max(int(x['closing']) for x in rows))
        for x in rows:
            body+=f'''<article><b>{e(x['year'])} · {x['closing']}</b><progress value="{x['closing']}" max="{peak}" aria-label="Closing count"></progress><a href="{e(sources[x['source_id']])}">{x['source_id']} · {x['page_type']} p. {x['page']} · {e(x['locator'])}</a><small>{e(x['review_note'])}</small></article>'''
        body+='</section><p>Care records use common names and selected explicit aliases. Cape fur seal observations apply only to that population. Named group menus are labelled separately. Other groups and alternate names may appear in the <a href="/#care">full tables</a>. Historical observations are specific to their setting.</p>'
        for key,title,cols in [
            ('feeding','Diet & portions','subject foods frequency portion context'),
            ('weekday_feeding','Weekly menu','weekday component food portion'),
            ('enclosures','Space & housing','subject space_type status reported_measurement area_low_sqft area_high_sqft context'),
            ('rescues','Rescue & welfare transfers','subject rescue_country event_date context duration_days'),
            ('care_intervals','Time in care · individual stages','subject time_type precision amount unit'),
            ('care','Care & research','subject metric value unit context'),
            ('transfers','Acquisitions · origin only','report_period country_of_origin animals')]:
            items=[]
            for r in data[key]:
                shared=key=='feeding' and r['record_id'] in {'FEED027','FEED041','FEED078'} and slug in {'panthera-pardus','panthera-onca','puma-concolor'}
                alias=(slug,r['species']) in {('arctocephalus-pusillus','Cape fur seal'),('pteronura-brasiliensis','Giant otter'),('aonyx-cinerea','Asian small-clawed otter')}
                if not alias and not shared and r['species'].casefold()!=last['species'].casefold():continue
                if key=='transfers' and r['scientific_name']!=last['scientific_name']:continue
                desc=' · '.join(e(c.replace('_',' ')+' '+r[c] if c.startswith('area_') else r[c]) for c in cols.split() if r[c])
                if alias:desc=e(r['species'])+' · '+desc
                if shared:desc='Group schedule · '+e(r['species'])+' · '+desc
                items.append(f'<article>{desc}<small><a href="{e(r["source_url"])}">{r["record_id"]} ↗ {e(r["locator"])}</a></small></article>')
            body+=f'<section><h2>{title}</h2><div class="well" tabindex="0">'+(''.join(items) or 'No direct match in this release.')+'</div></section>'
        pages['species/'+slug+'.html']=page(name,body)
    cards.sort(key=lambda c:(c[5] is None,-int(c[3])))
    pages['profiles.json']=json.dumps(cards,ensure_ascii=False).encode()
    pages['species.html']=page('Species atlas',finder(False))
    return pages
