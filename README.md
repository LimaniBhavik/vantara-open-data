# Vantara Open Data

[Explore the website](https://vantara-open-data.pages.dev/) · [Kaggle version 1](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/1) · [Download the six-file ZIP](https://vantara-open-data.pages.dev/downloads/vantara-gzrrc-tiger-study-v0.1.0.zip)

This independent project makes published wildlife research easier to inspect and reuse. Release **v0.1.0** describes a study at the Greens Zoological Rescue and Rehabilitation Centre (GZRRC) in Jamnagar, Gujarat, India. The authors studied 40 adult tigers during annual health assessments from April 2022 to April 2024.

| Observation | Reported value |
| --- | --- |
| OBS011 · Study sample | 40 tigers |
| OBS012 · Male tigers | 22 |
| OBS013 · Female tigers | 18 |
| OBS014 · Species | *Panthera tigris* |
| OBS015 · Clinical context | Routine health assessment |

All five observations describe **one group**. The 22 males and 18 females make up the 40 tigers. The study cannot establish the full resident population or individual rescue histories. We reviewed 31 candidate observations and held 26 for further evidence and reuse review.

## Check the evidence

- [Observations](data/v0.1.0/observations.csv) link every row to its original source and passage. The [source register](data/v0.1.0/sources.csv) preserves the citation, review date and reuse terms.
- The [data dictionary](data/v0.1.0/DATA_DICTIONARY.md) explains the columns, units and missing dates. The [release notes](data/v0.1.0/README.md) describe the selection process.
- The [evidence review](docs/EVIDENCE_REVIEW.md) records what we rechecked and one further study requiring an overlap check. The [v0.2 plan](docs/NEXT_VERSION.md) covers new sources, validation, corrections and proposed daily monitoring.

To [report a correction](https://github.com/LimaniBhavik/vantara-open-data/issues/new), include the observation ID, source URL, date and relevant section. Please avoid sharing personal data or sensitive animal locations.

## Reproduce the website

Run these commands from this repository with Python 3.9 or newer. The build and tests need only the standard library and work offline.

```sh
python3 scripts/build.py
python3 scripts/build.py --check
python3 -m unittest discover -s tests -v
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the local site](http://127.0.0.1:8000/). The table and source links work without JavaScript. Search and filtering run in the browser.

The builder compares each release file with the SHA-256 values in [publication.json](publication.json), checks the cohort totals, source links and license, and renders the static site into `dist/`. The six files in the website ZIP match the six on Kaggle. The separate `dataset-metadata.json` describes the Kaggle upload and stays out of the website ZIP. The build refuses unrecognized files in the output directory.

## Publish a reviewed change

Keep versioned releases intact. Add approved files in a new version directory, check the evidence and reuse terms, and update the manifest, field mapping, site text and tests together. Preserve source credit in every page footer. Recheck the uploaded Kaggle files against the manifest before deploying.

Cloudflare Pages serves a direct upload from `dist/`. GitHub pushes and new source material do not trigger publication. The site needs no database, runtime API keys or third-party scripts. After the checks above, the project maintainer can deploy with an authenticated Wrangler CLI.

```sh
wrangler pages deploy dist --project-name vantara-open-data --branch main
```

Verify the live version, source links, and download checksums. Record the GitHub commit, Kaggle version and Cloudflare deployment together.

## Source and reuse

Adapted from [Allwin et al. (2026), *Frontiers in Veterinary Science* 13:1914647](https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2026.1914647/full). We structured five study descriptors, standardized dates and terms, and added provenance fields. Data and adapted release documents use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain the [full author credit and change notice](data/v0.1.0/LICENSE.md). The original website code and scripts use the [MIT license](LICENSE).

This is an independent project by [Bhavik Limani](https://github.com/LimaniBhavik), unaffiliated with Vantara, the authors or the publisher.
