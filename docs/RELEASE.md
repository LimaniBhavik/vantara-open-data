# Architecture and release checklist

The scheduled monitor writes discovery metadata in monitor/latest.json. Research and publication remain reviewed steps. Versioned CSVs, accompanying documentation and upload metadata live in data/. Publication hashes in publication.json gate the build. scripts/build.py produces static pages, local JSON, versioned CSV mirrors and ZIPs. scripts/atlas.py renders inventory profiles, scripts/evidence.py groups evidence labels and scripts/discovery.py generates the dashboard and search index. The browser fetches the index on first search. The site needs no public query database.

## Data joins

Use series_id across species_master, species_year and photo_index. Join annual_reports on source_id. Event IDs and evidence IDs have different scopes. care_intervals refers back to care or observations and must not be counted twice. Strip URL fragments for source_registry joins and retain the original fragment for navigation. Source keys identify URLs, not unique publications. The registry covers evidence and auxiliary links, while media attribution lives in photo_index. Schema 1.0 for the four foundation tables is documented in DATA_DICTIONARY.md. Increment its major version for incompatible changes and minor version for additive fields.

## Before publication

- [ ] Check the annual listing, citations, licences and corrections. Keep a dated URL status log and flag inaccessible sources.
- [ ] Compare the candidate with the last release. Review aliases, repeated IDs, overlapping case descriptions, shared spaces, contradictory dates and formula-like cells.
- [ ] Reconcile counts, units, master keys and missing values. Never impute unknown rehabilitation stays.
- [ ] Update the versioned schema, changelog, citation, upload metadata, manifest and historical archive tests.
- [ ] Build with --preview in a clean checkout. Test mobile, desktop, keyboard, filters and source links.
- [ ] Publish the existing Kaggle dataset as a new version. Compare every downloaded file with the versioned directory. Check public metadata before marking publication verified.
- [ ] Run the full test suite, rebuild and compare hashes. Push a fast-forward GitHub update and deploy the matching dist to Cloudflare.
- [ ] Verify production URLs, downloads, navigation and the published version. Record any difference between the default and pinned Kaggle versions.
