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


def observatory(site):
    def load(name):
        return json.loads((site/name).read_text())
    annual=load('years34.json')['rows']
    atlas=load('records33.json')
    maps=load('maps38.json')
    assert len(maps)==8 and set(annual)==set(atlas)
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
