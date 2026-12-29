"""Connect evidence to the label used in the source before mapping to inventory profiles."""
import re
from collections import defaultdict
from html import escape as e
from urllib.parse import urlsplit

TABLES = {
 'feeding':'Diet & portions','feeding_matches':'Additional annual feeding citations',
 'weekday_feeding':'Weekly menu','enclosures':'Space & housing',
 'rescues':'Rescue & welfare transfers','care_intervals':'Time in care · individual stages',
 'care':'Care observations','observations':'Research measurements',
 'transfers':'Acquisitions · origin only'
}
ALIASES = {
 'arctocephalus-pusillus':'Cape fur seal','pteronura-brasiliensis':'Giant otter',
 'aonyx-cinerea':'Asian small-clawed otter','rhinoceros-unicornis':'Greater one-horned rhinoceros',
 'tapirus-terrestris':'Lowland tapir','trimeresurus-insularis':'Lesser Sunda pit viper',
 'salvator-merianae':'Black and white tegu','cyanopsitta-spixii':'Spix’s macaw',
 'crocodylus-palustris':'Mugger crocodile','iguana-iguana':'Common iguana',
 'geochelone-sulcata':'Sulcata tortoise','hippopotamus-amphibius':'Hippopotamus',
 'helarctos-malayanus':'Sun bear','hystrix-brachyura':'Malayan porcupine',
 'axis-axis':'Spotted deer','puma-concolor':'Cougar','canis-aureus-indicus':'Golden jackal',
 'sphiggurus-mexicanus':'Mexican hairy dwarf porcupine','ceratotherium-simum-simum':'Southern white rhinoceros'
}
# These groups remain separate from records at inventory-species level.
RELATED = {
 'panthera-tigris-': ['Tiger','Adult lions and tigers','Tigers and lions','Tigers, lions and leopards'],
 'panthera-leo':['Adult lions and tigers','Tigers and lions','Tigers, lions and leopards','Lion, leopard and cheetah','Lion'],
 'panthera-pardus':['Leopards, jaguars and pumas','Tigers, lions and leopards','Lion, leopard and cheetah'],
 'panthera-onca':['Leopards, jaguars and pumas'],'puma-concolor':['Leopards, jaguars and pumas'],
 'acinonyx-jubatus':['Lion, leopard and cheetah'],'macaca-':['Macaques','Macaques and baboons'],
 'papio-':['Macaques and baboons'],'crocodylus-palustris':['Marsh crocodile (adults)','Marsh crocodile (yearlings)'],
 'iguana-iguana':['Green iguana and sulcata tortoise'],'geochelone-sulcata':['Green iguana and sulcata tortoise'],
 'rusa-unicolor':['Sambar, barasingha and nilgai'],'rucervus-duvaucelii':['Sambar, barasingha and nilgai'],
 'boselaphus-tragocamelus':['Sambar, barasingha and nilgai'],'axis-':['Axis deer, sangai and hog deer'],
 'ara-':['Macaws and Amazon parrots'],'amazona-':['Macaws and Amazon parrots'],
 'anodorhynchus-':['Macaws and Amazon parrots'],'cyanopsitta-':['Macaws and Amazon parrots'],
 'aonyx-':['Otters'],'pteronura-':['Otters'],'lutrogale-':['Otters'],
 'ursus-':['Bears'],'melursus-':['Bears'],'helarctos-':['Bears'],
 'python-':['Pythons and other snakes'],'pavo-':['Peafowl'],'hylobates-':['Gibbons'],
 'gorilla-':['Great apes'],'pan-':['Great apes'],'pongo-':['Great apes'],
 'giraffa-':['Giraffe','Cape giraffe']
}
def key(label):
    return re.sub('[^a-z0-9]+','-',label.casefold()).strip('-')

def evidence(data):
    subjects=defaultdict(lambda:defaultdict(list))
    for table in TABLES:
        for r in data[table]:
            label=r.get('species')
            if table=='observations':
                title=r['subject_label'].lower()
                label=next(v for word,v in [('tiger','Tiger'),('lion','African Lion'),('baboon','Hamadryas baboon'),('lemur','Ring-tailed lemur')] if word in title)
            label=next((n for n in subjects if n.casefold()==label.casefold()),label)
            subjects[label][table].append(r)
    assert len(set(map(key,subjects)))==len(subjects)
    return subjects

def entry(row,table,scope=''):
    rid=row.get('record_id',row.get('observation_id'))
    source=row['source_url']
    locator=row.get('locator',row.get('source_locator'))
    assert urlsplit(source).scheme=='https'
    heading=row.get('subject') or row.get('subject_label') or row['species']
    fields=[]
    for k,v in row.items():
        if not v or k in {'subject','subject_label','species','record_id','observation_id','source_url','locator','source_locator'}:continue
        if k=='comparison_url':
            assert v.startswith('https://')
            content=f'<a href="{e(v)}">Compare source ↗</a>'
        else:content=e(v)
        fields.append(f'<dt>{e(k.replace("_"," ").capitalize())}</dt><dd>{content}</dd>')
    note=''
    if table=='rescues' and not row['duration_days']:note='Complete rehabilitation duration unknown.'
    if table=='transfers':note='Country of origin does not establish where a rescue happened.'
    return f'<article id="{e(table)}-{e(rid)}"><small>{e(scope)}</small><b>{e(heading)}</b><dl>{"".join(fields)}</dl>{note}<small><a href="{e(source)}">{e(rid)} ↗ {e(locator)}</a></small></article>'

def panels(subjects,labels,only=False):
    blocks=[]
    for table,title in TABLES.items():
        items=[]
        for label,scope in labels.items():
            for row in subjects.get(label,{}).get(table,[]):
                items.append(entry(row,table,scope+label))
        if only and not items:continue
        content=''.join(items) or '<small>No matching record in this release.</small>'
        blocks.append(f'<section class="evidence-panel"><h2>{title} <small>{len(items)} records</small></h2><div class="well" tabindex="0">{content}</div></section>')
    return ''.join(blocks)

def inventory_evidence(subjects,slug,last,rows,summary):
    labels={}
    for label in subjects:
        if label.casefold()==last['species'].casefold():labels[label]='Reported label · '
        if slug=='panthera-pardus' and label=='Indian leopard':
            labels[label]='Indian leopard study · '
        if ALIASES.get(slug)==label:labels[label]='Related name · '
        if label==last['species'] and any(r['scientific_name']==last['scientific_name'] for r in subjects[label].get('transfers',[])):
            labels.setdefault(label,'Scientific name match · ')
        for prefix,groups in RELATED.items():
            if slug.startswith(prefix) and label in groups:
                labels.setdefault(label,'Group context only · ')
    result='<p>Group records describe the named group. They do not establish an individual diet, rescue or space allocation. <a href="/subjects">Browse all source labels</a></p>'
    for label in subjects:
        if any(r['scientific_name']==last['scientific_name'] for r in subjects[label].get('transfers',[])):
            labels.setdefault(label,'Scientific name match · ')
    selected={k:dict(subjects[k]) for k in labels}
    for label,block in selected.items():
        if 'transfers' in block:
            block['transfers']=[r for r in block['transfers'] if r['scientific_name']==last['scientific_name'] or labels[label].startswith('Group context')]
    for table, field in [('feeding','foods'), ('enclosures','reported_measurement'), ('care_intervals','amount'), ('rescues','rescue_country')]:
        matches = [(label, row) for label in labels for row in selected[label].get(table, [])]
        if not matches:
            continue
        label, first = matches[0]
        value = first[field] or 'Unspecified'
        if table == 'care_intervals':
            value = f"{first['time_type'].replace('_',' ')} · {first['precision']} {value} {first['unit']}"
        summary[table] = [len(matches), labels[label]+label, value, first['record_id']]
    result+=panels(selected,labels,True)
    if not labels:result+='<section><h2>Care &amp; rescue evidence</h2>No linked case, menu, enclosure, study or transfer record in this release. Missing records do not imply zero care.</section>'
    return result

def subject_pages(subjects,page):
    pages={}
    links=[]
    for label in sorted(subjects,key=str.casefold):
        slug=key(label)
        count=sum(map(len,subjects[label].values()))
        links.append(f'<a href="/subjects/{slug}">{e(label)}<small>{count} records</small></a>')
        body=f'<header><div><small>REPORTED SUBJECT</small><h1>{e(label)}</h1><p>{count} source records · <a href="/subjects">All subjects</a></p></div></header>'
        pages[f'subjects/{slug}.html']=page(e(label),body+panels(subjects,{label:''},True))
    pages['subjects.html']=page('Evidence by subject','<header><div><small>CARE &amp; RESEARCH</small><h1>Evidence by subject</h1><p>Species, groups and cases as named in the sources. Counts refer to records, not animals.</p></div></header><input id="subject-search" type="search" placeholder="Search subjects" aria-label="Search subjects"><output></output><section class="cards">'+''.join(links)+'</section>')
    return pages
