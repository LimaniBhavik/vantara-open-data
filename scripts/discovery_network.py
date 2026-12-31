"""Undirected links between distinct GBIF-matched inventory series."""
import csv
import io
import itertools
import json
from collections import Counter


def network(site):
    data = json.loads((site/'records33.json').read_text())
    assert len(data) == len({r['key'] for r in data.values()})
    countries = {k:set(v['counts']) for k,v in data.items()}
    genera = {k:v['name'].split()[0] for k,v in data.items()}
    adjacency = Counter()
    edges = []
    for a,b in itertools.combinations(sorted(data),2):
        hits = len(countries[a] & countries[b])
        total = len(countries[a])+len(countries[b])-hits
        same = genera[a]==genera[b]
        overlap = hits>=3 and hits*2>=total
        if not (same or overlap):
            continue
        edges.append([a,b,int(same),int(overlap),hits,total])
        adjacency.update((a,b))

    def encode(header, rows):
        stream = io.StringIO()
        writer = csv.writer(stream,lineterminator='\n')
        writer.writerow(header.split())
        writer.writerows(rows)
        return stream.getvalue().encode()

    nodes = [[k,data[k]['key'],data[k]['name'],genera[k],len(countries[k]),adjacency[k],
              'https://www.gbif.org/species/'+data[k]['key']] for k in sorted(data)]
    files = {
        'network_nodes.csv':encode('series_id gbif_key scientific_name genus country_count degree source_url',nodes),
        'network_edges.csv':encode('series_a series_b same_genus country_overlap shared_countries union_countries',edges),
        'DISCOVERY.md':(site/'DISCOVERY.md').read_bytes()
    }
    return json.dumps(edges,separators=(',',':')).encode(), files
