import csv,json,unittest
from pathlib import Path
from urllib.parse import urlparse
root=Path(__file__).resolve().parents[1]
class Atlas(unittest.TestCase):
    def test_image_registry(self):
        with (root/'data/v1.2.1/species_year.csv').open() as f:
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
        with (root/'data/v1.2.1/species_year.csv').open() as f:
            latest={r['series_id']:r for r in csv.DictReader(f)}
        photos=json.loads((root/'site/images.json').read_text())
        self.assertNotIn('panthera-tigris-tigris-malayan',photos)
        for slug,r in latest.items():
            icon=next((v for k,v in [('Aves','🐦'),('Reptilia','🦎'),('Amphibia','🐸')] if k in r['locator']),'🐾')
            svg=ET.fromstring(drawing(slug,r['species'],icon))
            self.assertIn(r['species'],svg.attrib['aria-label'])
            self.assertTrue(any(g.get('class')=='stride' for g in svg.iter()))
