"""Join the independently dated atlas to the pinned GZRRC release."""
import csv
import io
import json
import re


def tables(site, master):
    profiles = list(csv.DictReader(io.StringIO(master.decode('utf-8-sig'))))
    recent = json.loads((site/'records33.json').read_text())
    old = json.loads((site/'knowledge.json').read_text())
    assert set(recent) | set(old) <= {r['series_id'] for r in profiles}
    status, countries, names = [], [], []
    for row in profiles:
        key = row['series_id']
        species = row['inventory_name']
        prior, now = old.get(key, {}), recent.get(key, {})
        assert prior.get('scientific',species) == now.get('name',species) == species
        wd = 'https://www.wikidata.org/wiki/'+prior['id'] if prior else ''
        gb = now.get('key','')
        source = 'https://api.gbif.org/v1/species/'+gb if gb else ''
        assert not gb or gb.isdigit()
        status.append([key,species,gb,now.get('code',''),now.get('taxon',''),
                       source+'/iucnRedListCategory' if gb else '',prior.get('code',''),
                       prior.get('edition',''),wd,
                       *[now.get('direct',{}).get(k,'') for k in ('code','date','url')]])
        for iso,count in now.get('counts',{}).items():
            assert re.fullmatch('[A-Z]{2}',iso) and isinstance(count,int) and count>0
            countries.append([key,gb,iso,count])
        labels = {}
        for lang in ['hi','gu']:
            if prior.get(lang):
                labels[(lang,prior[lang])] = [wd]
        for lang,name,publisher in now.get('names',[]):
            assert lang in ['hi','gu'] and name
            labels.setdefault((lang,name),[]).append(source+'/vernacularNames?limit=500')
        for (lang,name),links in labels.items():
            names.append([key,lang,name,' | '.join(dict.fromkeys(links))])
    def encode(header, rows, keys):
        assert len(rows) == len({tuple(r[i] for i in keys) for r in rows})
        buf = io.StringIO()
        writer = csv.writer(buf,lineterminator='\n')
        writer.writerow(header.split())
        writer.writerows(rows)
        return buf.getvalue().encode()
    return {
        'conservation.csv':encode('series_id inventory_name gbif_key gbif_category iucn_taxon_id status_url historical_category edition_wikidata_id wikidata_url direct_iucn_category direct_publication_date direct_source_url',status,[0]),
        'distribution.csv':encode('series_id gbif_key country_code observation_records',countries,[0,2]),
        'regional_names.csv':encode('series_id language name source_urls',names,[0,1,2]),
        'ATLAS.md':(site/'ATLAS.md').read_bytes()
    }
