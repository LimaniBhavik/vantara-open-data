import json,base64,gzip
from datetime import date
from platform_data import BASE


def integrate(files,config,site):
    tag='v'+config['version']
    prefix='api/'+tag+'/'
    manifest=json.loads(files[prefix+'manifest.json'])
    reviewed=config['reviewed_on']
    quality={}
    for name,info in manifest['tables'].items():
        records=json.loads(files[prefix+name+'.json'])
        checks=[r.get('checked_on') or r.get('reviewed_on') for r in records]
        dates=[d for d in checks if d]
        quality[name]=dict(rows=len(records),duplicate_keys=len(records)-len({r[info['key']] for r in records}),
            missing_check_dates=checks.count(None)+checks.count(''),oldest_check=min(dates,default=None),
            newest_check=max(dates,default=None),days_since_oldest_check=(date.fromisoformat(reviewed)-date.fromisoformat(min(dates))).days if dates else None)
    report=dict(version=tag,as_of=reviewed,tables=quality,coverage=json.loads(files[prefix+'data_quality.json']))
    files[prefix+'quality.json']=(json.dumps(report,indent=2)+'\n').encode()
    files.update({k.replace(prefix,'api/latest/'):v for k,v in list(files.items())})
    files['sqlite.js']=gzip.decompress(base64.b64decode(b''.join(p.read_bytes() for p in sorted(site.glob('sqlite-*.b64')))))
    for name in ['query.js','lab.js','starter.ipynb','vantara-care-evidence.ipynb','vantara-inventory-and-rescues.ipynb','sql-license.txt']:
        files[name]=(site/name).read_bytes()
    paths=['','notebooks','lab','developers','species','library','studio','care','countries','quality']
    paths+=['species/'+r['series_id'] for r in json.loads(files[prefix+'species_master.json'])]
    paths+=['countries/'+r['iso3'].lower() for r in json.loads(files[prefix+'country_labels.json'])]
    files['sitemap.xml']=('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+BASE+p+'</loc></url>' for p in paths)+'</urlset>').encode()
    return files
