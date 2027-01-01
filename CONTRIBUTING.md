# Contribute a correction or feature

For inventory records, [find the source page and prepare an issue](https://vantara-open-data.pages.dev/evidence). The preview is local. Opening GitHub sends the draft to GitHub in the URL. Review it there before submitting. Omit personal information and sensitive animal locations.

Open a GitHub issue with the affected release, record IDs, original URL, page or table, current value, suggested value, unit and reason. Include competing sources and note whether records may overlap. For images include the exact taxon, credit, licence URL and identification evidence. A photograph of a species cannot identify a particular rescued animal. Follow [governance](GOVERNANCE.md).

## Local development

Use Python 3.9 or newer in a fresh checkout. The static build uses the standard library.

```sh
python3 scripts/build.py
python3 scripts/build.py --check
python3 -m unittest discover -s tests
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open /index.html, /species.html and /quality.html. Production resolves extensionless routes. In the basic local server append .html for page links. Browser scripts use site-root paths.

Branch from main. Change site templates or scripts and add regression tests. Do not edit generated dist files. Propose data changes as a new version with a provenance note. Include a mobile and desktop screenshot for visual changes. Review search by ID, focus, source links and a no-result query before submitting a pull request.
