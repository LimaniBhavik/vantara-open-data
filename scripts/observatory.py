"""GBIF country-year data and reproducible worldwide observation forecasts."""
import csv
import io
import json
import re


def project(values):
    # Ten points indexed 0..9, prediction at 11 (2027).
    if sum(n>0 for n in values)<5:
        return None
    avg = sum(values)/10
    slope = sum((i-4.5)*v for i,v in enumerate(values))/82.5
    prediction = avg+6.5*slope
    residual = sum((v-avg-(i-4.5)*slope)**2 for i,v in enumerate(values))
    width = 2.306004135*(residual/8*(1.1+6.5**2/82.5))**0.5
    return [max(0,round(n)) for n in (prediction,prediction-width,prediction+width)]


def observatory(site,filename='maps38.json'):
    def load(name):
        return json.loads((site/name).read_text())
    annual=load('years34.json')['rows']
    atlas=load('records33.json')
    maps=load(filename)
    assert maps and set(annual)==set(atlas)
    forecasts={k:project(v) for k,v in annual.items()}
    def table(header,rows):
        buf=io.StringIO()
        w=csv.writer(buf,lineterminator='\n')
        w.writerow(header.split())
        w.writerows(rows)
        return buf.getvalue().encode()
    counts=[]
    for key, years in maps.items():
        assert set(years)==set(map(str,range(2016,2026)))
        for year,countries in years.items():
            source=(f"https://api.gbif.org/v1/occurrence/search?taxonKey={atlas[key]['key']}&limit=0&facet=country"
                    f"&facetLimit=250&year={year}&hasCoordinate=true&hasGeospatialIssue=false&occurrenceStatus=PRESENT&basisOfRecord=HUMAN_OBSERVATION")
            for code,n in sorted(countries.items()):
                assert re.fullmatch('[A-Z]{2}',code) and type(n) is int and n>0
                counts.append([key,year,code,n,source])
            missing=annual[key][int(year)-2016]-sum(countries.values())
            assert missing>=0
            if missing:
                counts.append([key,year,'',missing,source])
    assert len({tuple(r[:3]) for r in counts})==len(counts)
    rows=[[k,2027,*v] for k,v in forecasts.items() if v is not None]
    return json.dumps(forecasts,separators=(',',':')).encode(),{
        'country_year.csv':table('series_id year country_code observation_records source_url',counts),
        'observation_forecasts.csv':table('series_id target_year projected_records lower_95 upper_95',rows),
        'OBSERVATORY.md':(site/'OBSERVATORY.md').read_bytes()}


def monitoring(site,research):
    annual=json.loads((site/'years34.json').read_text())['rows']
    maps=json.loads((site/'maps39.json').read_text())
    assert maps and maps.keys().isdisjoint(json.loads((site/'maps38.json').read_text()))
    _,extra=observatory(site,'maps39.json')
    history={}
    for filename in ['status_snapshots.csv','iucn_events.csv']:
        for r in csv.DictReader(io.StringIO(research[filename].decode())):
            key=r['series_id']
            history.setdefault(key,[]).append([
                r.get('event_year') or r['reference_retrieved_on'],
                r.get('provider','IUCN'),r.get('prior_category',''),r['category'],r['source_url']])
    for events in history.values():
        events.sort()
        assert len(events)==len(set(map(tuple,events)))
    out=io.StringIO()
    writer=csv.writer(out,lineterminator='\n')
    writer.writerow('series_id train_end target_year projected_records actual_records absolute_error persistence_records persistence_error'.split())
    tests={}
    for key,values in annual.items():
        for target in range(6,10):
            train=values[:target-1]
            if sum(v>0 for v in train)<5:
                continue
            n=len(train)
            center=(n-1)/2
            slope=sum((i-center)*v for i,v in enumerate(train))/sum((i-center)**2 for i in range(n))
            pred=max(0,round(sum(train)/n+(target-center)*slope))
            actual=values[target]
            row=[2016+target,pred,actual,abs(pred-actual),train[-1],abs(train[-1]-actual)]
            tests.setdefault(key,[]).append(row)
            writer.writerow([key,2014+target,*row])
    return json.dumps(dict(history=history,tests=tests),separators=(',',':')).encode(),{
        'country_year_extra.csv':extra['country_year.csv'],
        'backtests.csv':out.getvalue().encode(),
        'MONITORING.md':(site/'MONITORING.md').read_bytes()}
