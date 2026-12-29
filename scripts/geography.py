"""Country views retain a single row per source record, even for overlapping roles."""
from html import escape as esc


def geography(data, page):
    labels = {r['country']:r for r in data['country_labels']}
    roles = {'rescue_country':'Rescue', 'transfer_from':'Transfer from',
             'return_country':'Return to', 'country_of_origin':'Acquisition origin'}
    records = data['rescues'] + data['transfers']
    assert all(not r.get(k) or r[k] in labels for r in records for k in roles)
    def path(country):
        return '/countries/'+labels[country]['iso3'].lower()
    def link(country):
        return f'<a href="{path(country)}">{esc(country)}</a>' if country else 'Unknown'
    pages = {}
    for country in ['', *sorted(labels)]:
        title = country or 'Global Rescue Atlas'
        body = f'''<header><div><small>GEOGRAPHY · GZRRC</small><h1>{title}</h1>
        <p>One account may cover several animals and countries. Origins do not establish native range. Dates may describe different events.</p></div></header>
        <section class="geography" data-country="{country}"><a href="/countries">All countries</a> · <a href="/#countries">Explore map layers</a>
        <h2>Trace the evidence</h2><div class="geo-controls"><label>Country role<select id="role"><option value="">All roles</option>'''
        for key,name in roles.items():
            body+=f'<option value="{key}">{name}</option>'
        body+='''<option value="unknown">Unknown rescue country</option></select></label>
        <label>Species or account<input id="animal" type="search"></label><label>Event year or period<select id="period"><option value="">All periods</option></select></label></div>
        <p>Country labels from Natural Earth. Select a point or country name. Arcs connect India to reported transfers (green), acquisition origins (dotted) and returns (amber). They do not trace travel routes. Each country count includes a record once per country.</p>
        <svg class="earth" viewBox="0 0 360 150" aria-label="Country label points"><image href="/assets/land.svg" width="360" height="150"/>'''
        directory=''
        for name,r in sorted(labels.items()):
            code=r['iso3']
            body+=f'''<a href="{path(name)}" data-point="{code}" aria-label="{name}"><circle cx="{180+float(r['longitude'])}" cy="{87-float(r['latitude'])}" r="2.4"><title>{name}</title></circle></a>'''
            directory+=f'<a href="{path(name)}" data-place="{code}">{name} <b></b></a>'
        body+=f'''</svg><div class="places">{directory}</div>
        <output aria-live="polite"></output> <button type="button">Download filtered CSV ↓</button>
        <div class="accounts" tabindex="0" aria-label="Matching evidence">'''
        for r in records:
            places={k:labels[r[k]]['iso3'] for k in roles if r.get(k)}
            if country and labels[country]['iso3'] not in places.values():
                continue
            period=r.get('report_period') or r.get('event_date','')[:4] or 'Undated'
            attrs=' '.join(f'data-{k}="{v}"' for k,v in places.items())
            rid=r['record_id']
            subject=r.get('subject') or r['scientific_name']
            if 'animals' in r:
                route=f"Acquisition origin · {link(r['country_of_origin'])} → GZRRC · {r['animals']} animals"
            else:
                route='Rescue · '+link(r['rescue_country'])
                if r['transfer_from']:route+=' · Transfer from '+link(r['transfer_from'])+' → GZRRC'
                if r['return_country']:route+=' · Return → '+link(r['return_country'])
            body+=f'''<article {attrs} data-period="{period}" data-id="{rid}" data-species="{esc(r['species'])}">
            <small>{rid} · {esc(r.get('event_date') or period)}</small><h3>{esc(r['species'])} · {esc(subject)}</h3>
            <div class="journey">{route}</div><p>{esc(r.get('context',''))}</p>
            <a href="{esc(r['source_url'])}">{esc(r['locator'])} ↗</a></article>'''
        body+='</div><p><a href="/data/v2.6.0/country_labels.csv">Map credits and coordinates</a> · <a href="/data/v2.6.0/README.md">Counting method</a></p></section>'
        pages[(path(country)[1:] if country else 'countries')+'.html']=page(title,body)
    return pages
