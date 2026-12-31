"""Verify staged GBIF aggregates against the local release without any network calls."""
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def verify():
    def read(file):
        return json.loads((ROOT/'site'/file).read_text(encoding='utf8'))

    with (ROOT/'data/v2.8.0/species_master.csv').open(encoding='utf8') as stream:
        master = list(csv.DictReader(stream))
    ids = {row['series_id'] for row in master}
    assert len(ids) == len(master)
    atlas = read('records33.json')
    years = read('years34.json')['rows']
    labels = read('aliases34.json')
    old = read('knowledge.json')
    assert set(years) == set(atlas) <= ids
    assert len(set(r['key'] for r in atlas.values())) == len(atlas)
    assert {k for k in labels} <= set(old)
    for key, entries in labels.items():
        for lang, values in entries.items():
            assert lang in ('hi','gu')
            known = {n[1] for n in atlas.get(key,{}).get('names',[]) if n[0]==lang}
            known.add(old[key].get(lang))
            assert not known.intersection(values)
            assert len(values)==len(set(values))
    for row in years.values():
        assert len(row)==10 and all(type(n) is int and n>=0 for n in row)
    return len(years)


if __name__ == '__main__':
    print(verify(), 'matched profiles checked')
