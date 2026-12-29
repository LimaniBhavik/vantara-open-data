import csv,json,unittest
from pathlib import Path
from urllib.parse import urlparse
root=Path(__file__).resolve().parents[1]
class Atlas(unittest.TestCase):
    def test_image_registry(self):
        with (root/'data/v2.4.0/species_year.csv').open() as f:
            names={r['series_id']:r['scientific_name'] for r in csv.DictReader(f)}
        photos=json.loads((root/'site/images.json').read_text())
        self.assertEqual(len(names),887)
        self.assertEqual(len(photos),len({v[2] for v in photos.values()}))
        for slug,(sci,code,url,source,artist,licence,terms) in photos.items():
            self.assertEqual(names[slug],sci)
            self.assertTrue(artist and licence and code)
            self.assertEqual(urlparse(url).scheme,'https')
            self.assertIn(urlparse(source).hostname,{'commons.wikimedia.org','www.inaturalist.org'})
    def test_routes(self):
        self.assertEqual(json.loads((root/'site/_routes.json').read_text())['include'],['/count'])
    def test_all_illustrations(self):
        import sys,xml.etree.ElementTree as ET
        sys.path.insert(0,str(root/'scripts'))
        from wildlife import drawing
        with (root/'data/v2.4.0/species_year.csv').open() as f:
            latest={r['series_id']:r for r in csv.DictReader(f)}
        photos=json.loads((root/'site/images.json').read_text())
        self.assertIn('PantheraTigrisJacksoni',photos['panthera-tigris-tigris-malayan'][3])
        for slug,r in latest.items():
            icon=next((v for k,v in [('Aves','🐦'),('Reptilia','🦎'),('Amphibia','🐸')] if k in r['locator']),'🐾')
            svg=ET.fromstring(drawing(slug,r['species'],icon))
            self.assertIn(r['species'],svg.attrib['aria-label'])
            self.assertTrue(any(g.get('class')=='stride' for g in svg.iter()))
    def test_photo_index_and_evidence(self):
        with (root/'data/v2.4.0/photo_index.csv').open() as f:
            rows=list(csv.DictReader(f))
        self.assertEqual(len(rows),887)
        self.assertEqual(len({r['series_id'] for r in rows}),887)
        photos=[r for r in rows if r['photo_source']]
        self.assertEqual(len(photos),884)
        self.assertEqual(len({r['photo_source'] for r in photos}),len(photos))
        self.assertEqual(len({r['photo_taxon'] for r in photos}),878)
        for r in photos:
            self.assertTrue(r['credit'] and r['license'])
            self.assertIn(urlparse(r['name_source']).hostname,{'www.wikidata.org','www.gbif.org','reptile-database.reptarium.cz','www.inaturalist.org','commons.wikimedia.org'})
