"""Reconcile released inventory rows against archived component transcriptions."""
import csv
import io
import json
import re


def evidence(site, files):
    def rows(name):
        return list(csv.DictReader(io.StringIO(files[name+'.csv'].decode('utf-8-sig'))))
    reports={r['source_id']:r for r in rows('annual_reports')}
    data=json.loads((site/'components41.json').read_text())
    inventory=rows('species_year')
    assert len(inventory)==len(data)==len({r['record_id'] for r in inventory})
    assert len(inventory)==len({(r['series_id'],r['year']) for r in inventory})
    names={k for row in rows('name_review') for k in row['inventory_series'].split(' | ')}
    out=io.StringIO()
    writer=csv.writer(out,lineterminator='\n')
    writer.writerow('record_id series_id year source_id page page_type locator closing_male closing_female closing_unsexed closing opening births acquisitions disposals deaths movement_detail comparison_status comparison_closing comparison_page comparison_locator comparison_name flags source_url comparison_url'.split())
    profiles={}
    for row in inventory:
        rid,key,year,sid=(row[k] for k in ('record_id','series_id','year','source_id'))
        source=reports[sid]
        assert year==source['year'] and row['page'] and row['locator'] and source['source_url'].startswith('https://')
        parts,moves,second=data[rid]
        closing=int(row['closing'])
        assert len(parts)==3 and all(type(n)==int and n>=0 for n in parts) and sum(parts)==closing
        flags=[]
        if key in names:
            flags.append('shared_name')
        if row['coverage']=='date_conflict':
            flags.append('date_conflict')
        if sid=='CZA2025':
            opening,births,acquired,disposed,deaths,detail=moves
            assert opening+births+acquired-disposed-deaths==closing
            if not detail:
                flags.append('sex_breakdown')
            serial=int(re.search(r'row (\d+)',row['locator'])[1])
            assert serial!=468
            if serial in (540,788):
                flags.append('reused_serial')
            if serial in (557,679):
                flags.append('possible_overlap')
            if serial==451:
                flags.extend(['duplicate_withheld','secondary_components'])
        else:
            assert not moves and not second
        status='unpaired'
        if second:
            status='equal' if closing==second[0] else 'different'
            if status=='different':
                flags.append('different_total')
        writer.writerow([rid,key,year,sid,row['page'],row['page_type'],row['locator'],*parts,closing,
            *(moves[:5] if moves else ['']*5),('balanced' if moves[-1] else 'review') if moves else '',
            status,*(second or ['']*4),' | '.join(flags),source['source_url'],reports['AR2025']['source_url'] if second else ''])
        profiles.setdefault(key,[]).append([rid,year,sid,row['page'],row['page_type'],row['locator'],parts,moves,second,flags,row['review_note']])
    assert set(profiles)=={r['series_id'] for r in rows('species_master')}
    return json.dumps([profiles,reports],separators=(',',':')).encode(),{
        'inventory_evidence.csv':out.getvalue().encode(),
        'EVIDENCE.md':(site/'EVIDENCE.md').read_bytes()}
