"""Build the portal and catalog from the released tables only."""
import csv
import io
import json
from collections import defaultdict


def portal(site, files, search):
    def rows(name):
        return csv.DictReader(io.StringIO(files[name+'.csv'].decode('utf-8-sig')))
    def encode(data):
        return json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()
    def table(header,records):
        stream=io.StringIO()
        writer=csv.writer(stream,lineterminator='\n')
        writer.writerow(header.split())
        writer.writerows(records)
        return stream.getvalue().encode()
    reports={r['source_id']:r['source_url'] for r in rows('annual_reports')}
    names=defaultdict(list)
    for name,col in [('regional_names','name'),('regional_aliases','alias')]:
        for r in rows(name):
            names[r['series_id']].append(r[col])
    profiles={r['series_id']:[r['common_name'],r['inventory_name'],r['report_group'],{}] for r in rows('species_master')}
    for r in rows('species_year'):
        years=profiles[r['series_id']][3]
        assert r['year'] not in years and r['source_id'] in reports
        years[r['year']]=[int(r['closing']),r['source_id'],r['page'],r['page_type'],r['coverage'],r['review_note']]
    coverage=[]
    for key,(common,science,group,years) in profiles.items():
        ordered=sorted(years)
        coverage.append([key,group,len(years),ordered[0],ordered[-1],' | '.join(ordered)])
    index=json.loads(search)
    for row in index:
        if row[0]=='Species':
            key=row[3].split('/')[-1]
            row[2]=' · '.join(dict.fromkeys([row[2],profiles[key][2],*names[key],*sorted(profiles[key][3])]))
    for r in rows('country_labels'):
        index.append(['Country',r['country'],r['iso3']+' · rescue and transfer evidence','/countries/'+r['iso3'].lower()])
    for r in rows('sources'):
        index.append(['Research',r['title'],r['publisher']+' · '+r['doi'],r['url']])
    catalog=[]
    files={**files,'inventory_coverage.csv':table('series_id report_group years_present first_report last_report report_years',coverage)}
    for filename,body in sorted(files.items()):
        if filename.endswith('.csv'):
            records=csv.reader(io.StringIO(body.decode('utf-8-sig')))
            header=next(records)
            count=sum(1 for _ in records)
            catalog.append([filename,count,len(header),' | '.join(header)])
            index.append(['Dataset',filename,str(count)+' rows · '+' '.join(header).replace('_',' '),'https://vantara-open-data.pages.dev/downloads/portal-v4.0.zip'])
    return encode(index),encode([profiles,reports]),{
        'inventory_coverage.csv':files['inventory_coverage.csv'],
        'table_catalog.csv':table('filename row_count field_count fields',catalog),
        'PORTAL.md':(site/'PORTAL.md').read_bytes()}
