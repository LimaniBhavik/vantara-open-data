"""Build the offline quality report and a search index from approved release data."""
import json
from html import escape as esc
from urllib.parse import urlsplit
from evidence import key

LABELS = {
    'portion': ('Diet portions', 'Feeding records with portion information, including qualitative descriptions.'),
    'area_low_sqft': ('Space measurements', 'Records with a numeric area. Includes shared spaces and plans.'),
    'event_date': ('Dated accounts', 'Rescue accounts with an event date. This may differ from admission.'),
    'photo_references': ('Photo references', 'Includes parent species and genus-only references.'),
    'linked_names': ('Taxonomic identifiers', 'GBIF, Wikidata or iNaturalist links associated with inventory names.'),
    'gbif_accepted_matches': ('GBIF accepted names', 'Exact matches in the selected name review. Other profiles may be unassessed.'),
    'reachable_links': ('Evidence links reached', 'HTTP 200 during the check. A working URL alone cannot confirm a claim.'),
    'mapped_accounts': ('Mapped rescue accounts', 'Accounts with a documented rescue country. One may cover several animals.'),
    'exact_rehab_stays': ('Complete stays', 'Time between verified admission and discharge. Unknown stays are left blank.')
}


def discover(data, subjects, page):
    master = data['species_master']
    registry = data['source_registry']
    if len({r['series_id'] for r in master}) != 887 or len(master) != 887:
        raise ValueError('Invalid species master')
    if any(urlsplit(r['source_url']).scheme != 'https' for r in registry):
        raise ValueError('Expected HTTPS evidence')
    index = [['Guide','Data quality and sources','coverage missing data references provenance','/quality']]
    for r in master:
        index.append(['Species',r['common_name'],' · '.join(dict.fromkeys([r['inventory_name'],r['reference_name']])),'/species/'+r['series_id']])
    for label, blocks in subjects.items():
        link = '/subjects/'+key(label)
        index.append(['Subject',label,' · '.join(blocks).replace('_',' '),link])
        for table, rows in blocks.items():
            if table == 'care_intervals':
                continue  # The timing view projects rows already indexed by the evidence ID.
            for r in rows:
                rid = r.get('record_id') or r['observation_id']
                title = r.get('subject') or r.get('subject_label') or label
                detail = ' · '.join(filter(None,[label, r.get('record_id') or r.get('observation_id'),r.get('rescue_country'),r.get('metric'),r.get('foods')]))
                index.append([table.replace('_',' ').title(),title,detail.replace('_',' '),link+'#'+table+'-'+rid])
    for row in data['institutions']:
        index.append(['Organisation',row['entity'],row['record_id']+' · '+row['role'],'/organizations#register'])
    for row in data['annual_reports']:
        index.append(['Report',row['year'],row['report_scope'],row['source_url']])
    head = '<header><div><small>DASHBOARD V2.9 · DATA V2.8.0</small><h1>Data quality dashboard</h1><p>Review coverage, compare names and trace evidence back to the original source.</p><small>30 December 2026 · Schema 1.0</small></div></header>'
    from dashboard import dashboard
    body = dashboard(data, LABELS) + '<section><h2>Evidence coverage</h2><div class="coverage-grid">'
    for r in data['data_quality']:
        label, note = LABELS[r['metric']]
        n, total = int(r['count']), int(r['denominator'])
        if not 0 <= n <= total:
            raise ValueError('Invalid metric')
        body += f'<article><b>{label}</b><p><strong>{n}</strong> / {total}</p><progress value="{n}" max="{total}" aria-label="{label}"></progress><small>{note}</small></article>'
    body += '</div></section><section><h2>Names to review</h2><p>Several report labels can share a reference name. Compare the original records before combining counts.</p>'
    names = {r['series_id']:r['common_name'] for r in master}
    for r in data['name_review']:
        items = [f'<a href="/species/{esc(k)}">{esc(names[k])} · {esc(k)}</a>' for k in r['inventory_series'].split(' | ')]
        body += '<details class="preview"><summary>'+esc(r['reference_name'].capitalize())+'</summary>'+'<br>'.join(items)+'</details>'
    body += '''</section><section><h2>Source register</h2>
    <p>Search by publisher, URL or table. Expand a source for its address, check date and related tables. Some hosts block automated requests. Open the original to check it manually.</p>
    <label for="publisher">Find evidence</label><input id="publisher" type="search" placeholder="Try feeding or vantara.in">
    <label><input type="checkbox" id="unresolved"> Only links requiring review</label>
    <p id="link-count" role="status"></p><div id="register-list">'''
    for r in sorted(registry,key=lambda r:r['domain']):
        host, u, tables = [esc(r[k]) for k in ('domain','source_url','tables')]
        ok = r['link_check']=='200'
        badge = 'Reached' if ok else 'Review'
        title = urlsplit(u).path.rsplit('/',1)[-1].replace('_',' ') or host
        body += f'''<details class="preview" data-status="{badge}"><summary><span>{badge}</span> {host} · {title[:64]}</summary>
        <p>{tables}</p><small>{esc(r['source_group'])} · {esc(r['link_check'])} · {esc(r['checked_on'])} · {esc(r['source_key'])}</small>
        <a href="{u}">{u} ↗</a></details>'''
        index.append(['Source',host,tables+' · '+title[:70],r['source_url']])
    body += '</div><div class="audit-pager" hidden><button id="older">Previous</button><button id="newer">Next</button></div></section>'
    body += '<section><h2>Download the evidence</h2><p>Source categories describe the publisher. They do not rank scientific reliability. Check record locators and scope before reuse. Media credits are listed separately.</p>'
    for name in ('data_quality','species_master','name_review','source_registry','photo_index','DATA_DICTIONARY'):
        file=name+('.md' if name=='DATA_DICTIONARY' else '.csv')
        body+=f'<a class="audit-download" download href="/data/v2.8.0/{file}">{file} ↓</a>'
    return {'quality.html':page('Data quality',head+body+'</section>'),
            'search-index.json':json.dumps(index,ensure_ascii=False,separators=(',',':')).encode()}


def enhance(path, raw):
    html=raw.decode().replace('</head>','<link rel="stylesheet" href="/discovery.css"><script defer src="/discovery.js"></script><script defer src="/languages.js"></script></head>',1)
    if path!='index.html':
        html=html.replace('<main>', '<main><a class="jump-content" href="#page-heading">Skip to content</a>',1).replace('<h1>', '<h1 id="page-heading" tabindex="-1">',1)
        section=path.split('/')[0]
        parent={'species':'Species atlas','subjects':'Care subjects'}.get(section)
        crumbs='<a href="/">Home</a>'
        if parent:
            crumbs+=f' / <a href="/{section}">{parent}</a>'
        title=html.split('<title>',1)[1].split('</title>',1)[0].split(' · ')[0]
        html=html.replace('</nav>','</nav><div class="crumbs" role="navigation" aria-label="Breadcrumb">'+crumbs+' / '+title+'</div>',1)
    return html.encode()
