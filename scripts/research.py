"""Build v3.5 supplements from published, pinned source snapshots."""
import csv
import io
import json


def supplements(site, base):
    def load(name):
        return json.loads((site / (name+'.json')).read_text(encoding='utf8'))

    def encode(header, rows, unique):
        if len({tuple(r[:unique]) for r in rows}) != len(rows):
            raise ValueError('Duplicate key in '+header)
        stream = io.StringIO()
        writer = csv.writer(stream, lineterminator='\n')
        writer.writerow(header.split())
        writer.writerows(rows)
        return stream.getvalue().encode()

    def read(name):
        return list(csv.DictReader(io.StringIO(base[name+'.csv'].decode('utf-8-sig'))))

    master = {r['series_id'] for r in read('species_master')}
    atlas = load('records33')
    years = load('years34')['rows']
    old = load('knowledge')
    events = load('events35')
    assert set(years) == set(atlas) <= master and set(old) <= master
    assert all(r[0] in master and r[4].startswith('https://iucn.org/') for r in events)
    annual, snapshots, aliases = [], [], []
    for key, values in sorted(years.items()):
        gb = atlas[key]['key']
        assert len(values)==10 and all(type(x) is int and x>=0 for x in values)
        for year, count in enumerate(values,2016):
            url = (f'https://api.gbif.org/v1/occurrence/search?taxonKey={gb}&year={year}'
                   '&hasCoordinate=true&hasGeospatialIssue=false&occurrenceStatus=PRESENT&basisOfRecord=HUMAN_OBSERVATION&limit=0')
            annual.append([key,year,gb,count,url])
    for key, row in sorted(old.items()):
        if row.get('code'):
            snapshots.append([key,'Wikidata',row['retrieved'],row['code'],row['edition'],
                              'https://www.wikidata.org/wiki/'+row['id']])
    for key, row in sorted(atlas.items()):
        if row.get('code'):
            snapshots.append([key,'GBIF','2026-12-30',row['code'],'',
                              'https://api.gbif.org/v1/species/'+row['key']+'/iucnRedListCategory'])
    prior = {(r['series_id'],r['language'],r['name']) for r in read('regional_names')}
    for key, labels in sorted(load('aliases34').items()):
        for lang, names in labels.items():
            for name in names:
                assert (key,lang,name) not in prior
                aliases.append([key,lang,name,'https://www.wikidata.org/wiki/'+old[key]['id']])
    return {
        'observation_year.csv':encode('series_id year gbif_key observation_records source_url',annual,2),
        'status_snapshots.csv':encode('series_id provider reference_retrieved_on category edition_wikidata_id source_url',snapshots,2),
        'iucn_events.csv':encode('series_id event_year prior_category category source_url',events,2),
        'regional_aliases.csv':encode('series_id language alias source_url',aliases,3),
        'RESEARCH.md':(site/'RESEARCH.md').read_bytes()
    }
