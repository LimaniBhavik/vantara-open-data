from pathlib import Path
import csv, json, unittest
from collections import Counter
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT/'data/v2.8.0'


def rows(name):
    with (DATA/(name+'.csv')).open() as f:
        return list(csv.DictReader(f))


class EvidenceCoverage(unittest.TestCase):
    def test_master_identity(self):
        series = Counter(r['series_id'] for r in rows('species_year'))
        self.assertEqual(len(series),887)
        self.assertEqual(len(rows('species_master')),887)
        for row in rows('species_master'):
            self.assertEqual(series.pop(row['series_id']), int(row['year_count']))

    def test_registry(self):
        refs = rows('source_registry')
        self.assertEqual(len(refs),len({r['source_key'] for r in refs}))
        urls = {r['source_url'] for r in refs}
        self.assertEqual(len(urls),len(refs))
        for f in DATA.glob('*.csv'):
            data=rows(f.stem)
            self.assertEqual(len(data),len({tuple(r.values()) for r in data}))
            for r in data:
                if r.get('source_url'):
                    self.assertIn(r['source_url'].split('#')[0],urls)
        self.assertTrue(all(urlsplit(url).scheme=='https' for url in urls))

    def test_semantic_review(self):
        counts=Counter(r['reference_name'].casefold() for r in rows('species_master'))
        self.assertEqual({k:v for k,v in counts.items() if v>1},
                         {r['reference_name']:int(r['series_count']) for r in rows('name_review')})

    def test_scope(self):
        by_id={r['series_id']:r for r in rows('species_master')}
        self.assertEqual(by_id['cerastes-hoofieni']['photo_scope'],'parent species')
        for k in ('oedura-sp','trimeresurus-sp'):
            self.assertEqual(by_id[k]['photo_scope'],'genus')
        counts={r['metric']:int(r['count']) for r in rows('data_quality')}
        self.assertEqual(counts['photo_references'],sum(bool(r['photo_source']) for r in rows('photo_index')))
        self.assertEqual(counts['exact_rehab_stays'],0)
        self.assertEqual(counts['reachable_links'],sum(r['link_check']=='200' for r in rows('source_registry')))

    def test_field_coverage(self):
        metrics = {r['metric']:r for r in rows('data_quality')}
        for table,field in [('feeding','portion'),('enclosures','area_low_sqft'),('rescues','event_date')]:
            data = rows(table)
            self.assertEqual(len(data), int(metrics[field]['denominator']))
            self.assertEqual(sum(bool(r[field].strip()) for r in data), int(metrics[field]['count']))

    def test_duplicate_rows_and_keys(self):
        for f in DATA.glob('*.csv'):
            data = rows(f.stem)
            self.assertEqual(len(data), len({tuple(r.values()) for r in data}), f.name)
            if 'record_id' in data[0]:
                self.assertEqual(len(data), len({r['record_id'] for r in data}), f.name)
        annual = rows('species_year')
        self.assertEqual(len(annual), len({(r['year'],r['series_id']) for r in annual}))

    def test_atlas_reporting_years(self):
        history = {}
        for row in rows('species_year'):
            history.setdefault(row['series_id'], {})[row['year']] = row
        groups = Counter()
        for item in rows('species_master'):
            series = history[item['series_id']]
            latest = series[max(series)]
            self.assertEqual(item['last_year'], max(series))
            self.assertEqual(item['latest_record'], latest['record_id'])
            self.assertEqual(item['latest_closing'], latest['closing'])
            group = item['report_group']
            self.assertIn(group if group in latest['locator'] else {'Mammalia':'Mammals','Reptilia':'Reptiles'}[group], latest['locator'])
            groups[group] += 1
        self.assertEqual(sum(groups.values()),887)
        self.assertEqual(sum('2024-25' not in items for items in history.values()),6)

    def test_country_roles(self):
        countries = {r['country'] for r in rows('country_labels')}
        self.assertEqual(len(countries),19)
        for table,key,count in [('rescues','rescue_country',28),('rescues','transfer_from',22),
                                ('rescues','return_country',2),('transfers','country_of_origin',50)]:
            linked = [r for r in rows(table) if r[key]]
            self.assertEqual(len({r['record_id'] for r in linked}), count)
            self.assertTrue(all(r[key] in countries for r in linked))

    def test_explorer_joins(self):
        feed={r['record_id'] for r in rows('feeding')}
        rescues={r['record_id'] for r in rows('rescues')}
        self.assertTrue(all(r['feeding_id'] in feed for r in rows('weekday_feeding')))
        self.assertTrue(all(not r['rescue_id'] or r['rescue_id'] in rescues for r in rows('care_intervals')))
        self.assertEqual(Counter(r['status'] for r in rows('enclosures')),{'reported':60,'planned':11})
        self.assertEqual(len({r['species'] for r in rows('weekday_feeding')}),6)

    def test_library_metadata(self):
        refs = json.loads((ROOT/'site/bibliography.json').read_text())
        papers = {r['source_id']:r for r in rows('sources')}
        self.assertEqual(set(refs),set(papers))
        self.assertEqual(len({r['doi'] for r in refs.values()}),len(refs))
        for key,r in refs.items():
            self.assertEqual(r['doi'], papers[key]['doi'])
            self.assertTrue(r['title'] and all(r['authors']))
        self.assertEqual(set(refs),{r['source_id'] for r in rows('observations')})

    def test_notebook_pins(self):
        import ast, hashlib
        notebooks=list((ROOT/'site').glob('vantara-*.ipynb'))
        self.assertEqual(len(notebooks),2)
        for path in notebooks:
            cells=json.loads(path.read_text())['cells']
            code='\n'.join(''.join(c['source']) for c in cells if c['cell_type']=='code')
            self.assertIn('datasetVersionNumber=29',code)
            pins=next(ast.literal_eval(n.value) for n in ast.parse(code).body
                      if isinstance(n,ast.Assign) and getattr(n.targets[0],'id',None)=='EXPECTED')
            for name,expected in pins.items():
                self.assertEqual(hashlib.sha256((DATA/name).read_bytes()).hexdigest(), expected)


class DashboardTest(unittest.TestCase):
    def test_snapshot_payload(self):
        import html
        page = (ROOT/'dist/quality.html').read_text()
        content = page.split('<template id="snapshots">')[1].split('</template>')[0]
        history, profiles = json.loads(html.unescape(content))
        self.assertEqual(len(profiles), len(rows('species_master')))
        self.assertEqual(len({r[0] for r in profiles}), len(profiles))
        current = history[DATA.name]
        self.assertEqual(current['photo_references'], [sum(r[3]!='unresolved' for r in profiles), len(profiles)])
        self.assertEqual(current['linked_names'], [sum(bool(r[4]) for r in profiles), len(profiles)])
        for version, metrics in history.items():
            self.assertTrue((ROOT/'dist/data'/version/'data_quality.csv').is_file())
            self.assertTrue(all(0 <= n <= total for n,total in metrics.values()))


class KnowledgeTest(unittest.TestCase):
    def test_taxon_snapshot(self):
        snapshot = json.loads((ROOT/'site/knowledge.json').read_text())
        master = {r['series_id']: r for r in rows('species_master')}
        self.assertEqual(len(snapshot), len({r['id'] for r in snapshot.values()}))
        for key, record in snapshot.items():
            self.assertEqual(master[key]['inventory_name'], record['scientific'])
            self.assertTrue(master[key]['taxon_link'].endswith('/'+record['id']))
            if 'code' in record:
                self.assertTrue(record['iucn'].isdigit())
                self.assertIn(record['edition'], (ROOT/'site/hub.js').read_text())
        self.assertEqual([sum(k in r for r in snapshot.values()) for k in ['hi','gu','map','code']], [415,39,394,644])

    def test_translated_library(self):
        summaries = json.loads((ROOT/'site/summaries.json').read_text())
        expected = {r['source_id'] for t in ['annual_reports','sources'] for r in rows(t)}
        self.assertEqual(set(summaries), expected)
        for texts in summaries.values():
            self.assertEqual(len(set(texts)), 3)
            self.assertRegex(texts[1], '[ऀ-ॿ]')
            self.assertRegex(texts[2], '[઀-૿]')


class ConservationAtlasTest(unittest.TestCase):
    def test_match_and_aggregate(self):
        import zipfile, io
        atlas = json.loads((ROOT/'site/records33.json').read_text())
        names = {r['series_id']:r['inventory_name'] for r in rows('species_master')}
        self.assertEqual(len(atlas),len({v['key'] for v in atlas.values()}))
        for k,r in atlas.items():
            self.assertEqual(r['name'],names[k])
            self.assertTrue(all(n>0 for n in r['counts'].values()))
        with zipfile.ZipFile(ROOT/'dist/downloads/conservation-v3.3.zip') as z:
            self.assertEqual(len(z.namelist()),27)
            records=list(csv.DictReader(io.StringIO(z.read('distribution.csv').decode())))
            actual={(r['series_id'],r['country_code']):int(r['observation_records']) for r in records}
            self.assertEqual(len(actual),len(records))
            self.assertEqual(actual,{(k,c):n for k,r in atlas.items() for c,n in r['counts'].items()})


class IntelligenceTest(unittest.TestCase):
    def test_dashboard_join(self):
        import runpy
        verify=runpy.run_path(str(ROOT/'scripts/verify_dashboard.py'))['verify']
        self.assertEqual(verify(),787)


class ResearchReleaseTest(unittest.TestCase):
    def test_research_release(self):
        import zipfile, io
        with zipfile.ZipFile(ROOT/'dist/downloads/research-v3.5.zip') as z, zipfile.ZipFile(ROOT/'dist/downloads/conservation-v3.3.zip') as previous:
            self.assertEqual(len(set(z.namelist())),32)
            for filename in previous.namelist():
                self.assertEqual(z.read(filename),previous.read(filename))
            def table(name):
                return list(csv.DictReader(io.StringIO(z.read(name+'.csv').decode())))
            series=table('observation_year')
            self.assertEqual(len(series),7870)
            raw=json.loads((ROOT/'site/years34.json').read_text())['rows']
            for r in series:
                self.assertEqual(int(r['observation_records']),raw[r['series_id']][int(r['year'])-2016])
            for name,keys in [('observation_year',['series_id','year']),('status_snapshots',['series_id','provider']),('regional_aliases',['series_id','language','alias']),('iucn_events',['series_id','event_year'])]:
                data=table(name)
                self.assertEqual(len(data),len({tuple(r[k] for k in keys) for r in data}))
                self.assertTrue(all(r['source_url'].startswith('https://') for r in data))


class DiscoveryNetworkTest(unittest.TestCase):
    def test_relationships_and_release(self):
        import zipfile,io
        atlas=json.loads((ROOT/'site/records33.json').read_text())
        graph=json.loads((ROOT/'dist/network.json').read_text())
        pairs=set()
        for a,b,g,c,n,u in graph:
            self.assertLess(a,b)
            self.assertNotIn((a,b),pairs)
            pairs.add((a,b))
            left,right=atlas[a],atlas[b]
            s,t=left['counts'].keys(),right['counts'].keys()
            self.assertEqual((len(s&t),len(s|t)),(n,u))
            self.assertEqual(g,left['name'].split()[0]==right['name'].split()[0])
            self.assertEqual(c,n>=3 and 2*n>=u)
            self.assertTrue(g or c)
        self.assertEqual(len(pairs),4288)
        with zipfile.ZipFile(ROOT/'dist/downloads/discovery-v3.6.zip') as z, zipfile.ZipFile(ROOT/'dist/downloads/research-v3.5.zip') as prior:
            self.assertEqual(len(set(z.namelist())),35)
            for name in prior.namelist():
                self.assertEqual(z.read(name),prior.read(name))
            nodes=list(csv.DictReader(io.StringIO(z.read('network_nodes.csv').decode())))
            edges=list(csv.DictReader(io.StringIO(z.read('network_edges.csv').decode())))
            self.assertEqual(len(edges),len(graph))
            self.assertEqual({(r['series_a'],r['series_b']) for r in edges},pairs)
            self.assertEqual(len(nodes),len(atlas))
            self.assertEqual(len({n['gbif_key'] for n in nodes}),len(nodes))
            self.assertEqual(sum(int(n['degree']) for n in nodes),2*len(edges))


class WorkspaceTest(unittest.TestCase):
    def test_statistics(self):
        import csv,io,statistics,zipfile
        series=json.loads((ROOT/'site/years34.json').read_text())['rows']
        with zipfile.ZipFile(ROOT/'dist/downloads/workspace-v3.7.zip') as z, zipfile.ZipFile(ROOT/'dist/downloads/discovery-v3.6.zip') as old:
            self.assertEqual(len(z.namelist()),37)
            for k in old.namelist():
                self.assertEqual(z.read(k),old.read(k))
            data=list(csv.DictReader(io.StringIO(z.read('observation_statistics.csv').decode())))
            self.assertEqual(len(data),len(series))
            self.assertEqual({r['series_id'] for r in data},set(series))
            for row in data:
                values=series[row['series_id']]
                self.assertEqual(int(row['total']),sum(values))
                self.assertEqual(float(row['median']),statistics.median(values))
                self.assertAlmostEqual(float(row['annual_slope']),statistics.linear_regression(range(10),values).slope,places=5)


class ObservatoryTest(unittest.TestCase):
    def test_country_totals_and_projection(self):
        import zipfile
        downloads = ROOT/'dist/downloads'
        with zipfile.ZipFile(downloads/'observatory-v3.8.zip') as archive:
            self.assertEqual(len(set(archive.namelist())), 40)
            self.assertEqual(len(archive.namelist()), 40)
            with zipfile.ZipFile(downloads/'workspace-v3.7.zip') as old:
                for name in old.namelist():
                    self.assertEqual(old.read(name), archive.read(name))
            def table(name):
                return list(csv.DictReader(archive.read(name+'.csv').decode().splitlines()))
            annual = json.loads((ROOT/'site/years34.json').read_text())['rows']
            country = table('country_year')
            self.assertEqual(len(country), len({(r['series_id'],r['year'],r['country_code']) for r in country}))
            totals = Counter()
            for r in country:
                totals[r['series_id'],int(r['year'])] += int(r['observation_records'])
            mapped = {k for k,y in totals}
            self.assertEqual(len(mapped), 8)
            for k in mapped:
                self.assertEqual([totals[k,y] for y in range(2016,2026)], annual[k])
            forecasts = table('observation_forecasts')
            self.assertEqual(len(forecasts),710)
            self.assertEqual(len({r['series_id'] for r in forecasts}),710)
            for r in forecasts:
                values = annual[r['series_id']]
                self.assertGreaterEqual(sum(x>0 for x in values),5)
                slope = sum((2*i-9)*x for i,x in enumerate(values))/165
                estimate = int(r['projected_records'])
                self.assertAlmostEqual(estimate,max(0,sum(values)/10+6.5*slope),delta=.501)
                self.assertTrue(0 <= int(r['lower_95']) <= estimate <= int(r['upper_95']))

    def test_monitoring(self):
        import zipfile
        downloads = ROOT/'dist/downloads'
        annual = json.loads((ROOT/'site/years34.json').read_text())['rows']
        with zipfile.ZipFile(downloads/'monitoring-v3.9.zip') as z:
            self.assertEqual(len(z.namelist()),43)
            self.assertEqual(len(set(z.namelist())),43)
            with zipfile.ZipFile(downloads/'observatory-v3.8.zip') as previous:
                for name in previous.namelist():
                    self.assertEqual(previous.read(name),z.read(name))
            def read(name):
                return list(csv.DictReader(z.read(name+'.csv').decode().splitlines()))
            combined = read('country_year') + read('country_year_extra')
            self.assertEqual(len(combined),len({(r['series_id'],r['year'],r['country_code']) for r in combined}))
            totals = Counter()
            for r in combined:
                totals[r['series_id'],int(r['year'])] += int(r['observation_records'])
            species = {k for k,y in totals}
            self.assertGreaterEqual(len(species),18)
            for k in species:
                self.assertEqual([totals[k,y] for y in range(2016,2026)],annual[k])
            tests = read('backtests')
            self.assertEqual(len(tests),2582)
            self.assertEqual(len(tests),len({(r['series_id'],r['target_year']) for r in tests}))
            for r in tests:
                values = annual[r['series_id']]
                target = int(r['target_year'])
                self.assertEqual(int(r['train_end']),target-2)
                train = values[:target-2017]
                n = len(train)
                self.assertGreaterEqual(sum(x>0 for x in train),5)
                slope = (n*sum(i*x for i,x in enumerate(train))-sum(range(n))*sum(train))/(n*sum(i*i for i in range(n))-sum(range(n))**2)
                pred = int(r['projected_records'])
                self.assertAlmostEqual(pred,max(0,sum(train)/n+(n+3)*slope/2),delta=.501)
                actual = values[target-2016]
                self.assertEqual(int(r['actual_records']),actual)
                self.assertEqual(int(r['absolute_error']),abs(pred-actual))
                self.assertEqual(int(r['persistence_error']),abs(train[-1]-actual))

    def test_portal_release(self):
        import zipfile, io
        downloads = ROOT/'dist/downloads'
        profiles,reports=json.loads((ROOT/'dist/portal.json').read_text())
        with zipfile.ZipFile(downloads/'portal-v4.0.zip') as z:
            self.assertEqual(len(set(z.namelist())),46)
            with zipfile.ZipFile(downloads/'monitoring-v3.9.zip') as old:
                for name in old.namelist():
                    self.assertEqual(old.read(name),z.read(name))
            def read(name):
                return list(csv.DictReader(io.StringIO(z.read(name).decode('utf-8-sig'))))
            catalog=read('table_catalog.csv')
            self.assertEqual(len(catalog),34)
            for r in catalog:
                table=read(r['filename'])
                self.assertEqual(len(table),int(r['row_count']))
                self.assertEqual(list(table[0]),r['fields'].split(' | '))
                self.assertEqual(len(table),len({tuple(row.values()) for row in table}))
            coverage=read('inventory_coverage.csv')
            self.assertEqual(len(coverage),887)
            self.assertEqual({r['series_id'] for r in coverage},set(profiles))
            for r in coverage:
                years=profiles[r['series_id']][3]
                self.assertEqual(sorted(years),r['report_years'].split(' | '))
                self.assertEqual(len(years),int(r['years_present']))
            for r in read('species_year.csv'):
                row=profiles[r['series_id']][3][r['year']]
                self.assertEqual(row[:3],[int(r['closing']),r['source_id'],r['page']])
                self.assertTrue(reports[row[1]].startswith('https://'))

    def test_evidence_release(self):
        import io, zipfile
        downloads=ROOT/'dist/downloads'
        with zipfile.ZipFile(downloads/'evidence-v4.1.zip') as z:
            self.assertEqual(len(z.namelist()),48)
            self.assertEqual(len(set(z.namelist())),48)
            with zipfile.ZipFile(downloads/'portal-v4.0.zip') as prior:
                for name in prior.namelist():
                    self.assertEqual(z.read(name),prior.read(name))
            def read(name):
                return list(csv.DictReader(io.StringIO(z.read(name+'.csv').decode())))
            inventory={r['record_id']:r for r in read('species_year')}
            rows=read('inventory_evidence')
            self.assertEqual(len(rows),1381)
            self.assertEqual(set(inventory),{r['record_id'] for r in rows})
            self.assertEqual(len({(r['series_id'],r['year']) for r in rows}),1381)
            self.assertEqual(Counter(r['comparison_status'] for r in rows),{'unpaired':973,'equal':405,'different':3})
            self.assertEqual(sum(r['movement_detail']=='review' for r in rows),2)
            self.assertEqual(sum(bool(r['flags']) for r in rows),28)
            self.assertEqual(sum(bool(r['opening']) for r in rows),881)
            for r in rows:
                previous=inventory[r['record_id']]
                for f in ['series_id','year','source_id','page','locator','closing']:
                    self.assertEqual(r[f],previous[f])
                self.assertEqual(sum(int(r['closing_'+s]) for s in ('male','female','unsexed')),int(r['closing']))
                if r['opening']:
                    self.assertEqual(int(r['opening'])+int(r['births'])+int(r['acquisitions'])-int(r['disposals'])-int(r['deaths']),int(r['closing']))
                if r['comparison_closing']:
                    self.assertEqual(r['comparison_status']=='equal',r['closing']==r['comparison_closing'])
                    self.assertTrue(r['comparison_url'] and r['comparison_page'] and r['comparison_locator'])
