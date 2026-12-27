from html import escape as e
from collections import defaultdict
import re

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
<body class="field"><main><nav><a href="/">Vantara Open Data</a> / <a href="/species">Species atlas</a> / <a href="/#countries">Map</a></nav>
{body}<footer>Independent project · v1.0 · Sources credited beside each entry. Thanks to <a href="https://vantara.in/en">Vantara</a>, GZRRC, <a href="https://cza.nic.in/">CZA</a> and the cited researchers. <a href="/data/v1.0.0/LICENSE.md">Credits &amp; licensing</a></footer></main></body></html>''').encode()
    cards=[]
    for slug,rows in sorted(groups.items(),key=lambda item:item[1][-1]['species'].lower()):
        last=rows[-1]
        name,sci=e(last['species']),e(last['scientific_name'])
        icon=next((v for k,v in [('aves','🐦'),('bird','🐦'),('rept','🦎'),('amph','🐸'),('mamm','🐾'),('fish','🐟')] if k in last['locator'].lower()),'🌿')
        cards.append(f'<a href="/species/{slug}">{icon} {name}<small>{sci}</small></a>')
        body=f'<header><div><small>GZRRC / FIELD RECORD · {icon}</small><h1>{name}</h1><i id="taxon">{sci}</i></div><figure><span>{icon}</span></figure></header>'
        body+='<section><h2>Closing inventory</h2><p>Each bar shows the count at year end. Missing years have no record.</p>'
        peak=max(1,max(int(x['closing']) for x in rows))
        for x in rows:
            body+=f'''<article><b>{e(x['year'])} · {x['closing']}</b><progress value="{x['closing']}" max="{peak}" aria-label="Closing count"></progress><a href="{e(sources[x['source_id']])}">{x['source_id']} · {x['page_type']} p. {x['page']} · {e(x['locator'])}</a><small>{e(x['review_note'])}</small></article>'''
        body+='</section><p>Care records match the reported common name exactly. Group records and alternate names may appear in the <a href="/#care">full tables</a>. Historical observations are specific to their setting.</p>'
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
                if r['species'].casefold()!=last['species'].casefold():continue
                if key=='transfers' and r['scientific_name']!=last['scientific_name']:continue
                desc=' · '.join(e(c.replace('_',' ')+' '+r[c] if c.startswith('area_') else r[c]) for c in cols.split() if r[c])
                items.append(f'<article>{desc}<small><a href="{e(r["source_url"])}">{r["record_id"]} ↗ {e(r["locator"])}</a></small></article>')
            body+=f'<section><h2>{title}</h2><div class="well" tabindex="0">'+(''.join(items) or 'No direct match in this release.')+'</div></section>'
        pages['species/'+slug+'.html']=page(name,body)
    pages['species.html']=page('Species atlas','<header><div><small>2020–25 / 887 INVENTORY SERIES</small><h1>Species atlas</h1>Find a species by common or scientific name.</div></header><input type="search" aria-label="Search species" placeholder="Try leopard or Panthera"><output>887 records</output><section class="cards">'+''.join(cards)+'</section>')
    return pages
