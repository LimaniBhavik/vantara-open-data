"""Offline builds decode the verified Parquet cache. Refresh with pyarrow==27.0.0."""
import base64, csv, hashlib, io, json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://vantara-open-data.pages.dev/'
CACHE = ROOT/'site'/'parquet'


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def rows(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'), newline='')))


def refresh(version):
    import pyarrow as pa
    import pyarrow.parquet as pq
    folder = CACHE/version
    folder.mkdir(parents=True,exist_ok=True)
    for path in sorted((ROOT/'data'/version).glob('*.csv')):
        raw = path.read_bytes()
        records = rows(raw)
        table = pa.Table.from_pylist(records)
        stream = io.BytesIO()
        pq.write_table(table, stream, compression='zstd')
        binary = stream.getvalue()
        if pq.read_table(io.BytesIO(binary)).to_pylist()!=records:
            raise ValueError(path)
        (folder/(path.stem+'.b64')).write_text(digest(raw)+'\n'+digest(binary)+'\n'+base64.b64encode(binary).decode()+'\n')


def exports(current, previous, meta, version):
    tag='v'+version
    prefix='api/'+tag+'/'
    files={}
    tables={}
    for spec in meta['resources']:
        name=spec['path']
        slug=Path(name).stem
        raw=current[name]
        records=rows(raw)
        columns=list(records[0])
        key='metric' if slug=='data_quality' else columns[0]
        if columns!=[f['name'] for f in spec['schema']['fields']]:
            raise ValueError('Schema mismatch '+name)
        def index(items):
            result={r[key]:r for r in items}
            if len(result)!=len(items) or '' in result:
                raise ValueError('Duplicate or missing key '+name)
            return result
        old=index(rows(previous[name]))
        new=index(records)
        src,sha,encoded=(CACHE/tag/(slug+'.b64')).read_text().splitlines()
        binary=base64.b64decode(encoded,validate=True)
        if src!=digest(raw) or sha!=digest(binary):
            raise ValueError('Refresh Parquet cache for '+name)
        formats={}
        for ext,body in [('csv',raw),('json',json.dumps(records,ensure_ascii=False,separators=(',',':')).encode()),('parquet',binary)]:
            path=prefix+slug+'.'+ext
            files[path]=body
            formats[ext]=dict(url=BASE+path,bytes=len(body),sha256=digest(body))
        tables[slug]=dict(description=spec['description'],key=key,rows=len(new),fields=spec['schema']['fields'],
            source_fields=[f for f in columns if 'url' in f or 'source' in f or f in ('locator','latest_record','reference_name')],
            formats=formats,changes=dict(added=len(new.keys()-old.keys()),removed=len(old.keys()-new.keys()),
            modified=sum(new[k]!=old[k] for k in new.keys()&old.keys())))
    manifest=dict(version=tag,compared_with={'v2.6.0':'v2.5.0','v2.7.0':'v2.6.0','v2.8.0':'v2.7.0'}[tag],encoding='UTF-8',physical_type='string',missing='',
        attribution='Vantara Open Data '+tag,license=BASE+'data/'+tag+'/LICENSE.md',
        source_registry=BASE+prefix+'source_registry.json',dictionary=BASE+'data/'+tag+'/DATA_DICTIONARY.md',
        joins={'species_year.source_id':'annual_reports.source_id','observations.source_id':'sources.source_id',
        'species_master.latest_record':'species_year.record_id','care_intervals.rescue_id':'rescues.record_id',
        'weekday_feeding.feeding_id':'feeding.record_id','photo_index.series_id':'species_master.series_id'},tables=tables)
    files[prefix+'manifest.json']=(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode()
    return files


if __name__=='__main__':
    refresh('v'+json.loads((ROOT/'publication.json').read_text())['version'])
