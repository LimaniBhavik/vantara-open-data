# Vantara Open Data

[Evidence and Corrections v4.1](https://vantara-open-data.pages.dev/evidence) · [48-file archive](https://vantara-open-data.pages.dev/downloads/evidence-v4.1.zip) · [Kaggle version 37](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/37) · [Methods](site/EVIDENCE.md)

Review all 1,381 inventory rows across 887 profiles. Compare 408 shared record IDs in the two 2024–25 transcriptions and inspect differences in count and scope. Draft a correction with links to both sources. No 2025–26 filing has been verified.

[Global Wildlife Data Portal v4.0](https://vantara-open-data.pages.dev/) · [46-file archive](https://vantara-open-data.pages.dev/downloads/portal-v4.0.zip) · [Kaggle version 36](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/36) · [Global Project Roadmap](ROADMAP.md)

Search by regional name, country, paper or field. Compare the years available for each inventory label. Build a dashboard and download a cited research report. [Data guide](site/PORTAL.md)

[Global Wildlife Monitoring v3.9](https://vantara-open-data.pages.dev/observatory) · [43-file archive](https://vantara-open-data.pages.dev/downloads/monitoring-v3.9.zip) · [Kaggle version 35](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/35)

Compare 19 historical country maps and 2,582 two-year backtests. Follow conservation sources, review changes and save species locally. [Methods and limitations](site/MONITORING.md)

[Wildlife Data Observatory v3.8](https://vantara-open-data.pages.dev/observatory) · [40-file archive](https://vantara-open-data.pages.dev/downloads/observatory-v3.8.zip) · [Kaggle version 34](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/34)

Play annual GBIF country maps for eight species, compare reporting trends, review quality alerts and share dashboard settings. [Forecast methods and limitations](site/OBSERVATORY.md) cover 710 worldwide projections. Workspace links include filters and search text. Bookmarks and saved dashboards remain local.

[Wildlife Research Workspace v3.7](https://vantara-open-data.pages.dev/discovery) · [37-file archive](https://vantara-open-data.pages.dev/downloads/workspace-v3.7.zip) · [Kaggle version 33](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/33)

Drag panel handles or reorder the labels under Customize. Arrow controls support keyboard and touch. Save a named dashboard to retain its layout, zoom, selections and filters. Bookmarks stay in this browser. Print the visible dashboard to PDF using the browser print dialog. [Statistics methods](site/WORKSPACE.md) describe the yearly observation measures.

[Wildlife Analytics & Discovery v3.6](https://vantara-open-data.pages.dev/discovery) · [All 35 files](https://vantara-open-data.pages.dev/downloads/discovery-v3.6.zip) · [Kaggle version 32](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/32)

Build a filtered dashboard, follow links by genus and country overlap, and export selected results. [Network methods](site/DISCOVERY.md) document the criteria. Named dashboards stay in this browser. In [Research collections](https://vantara-open-data.pages.dev/research#saved), choose a collection and copy its link to share species, years, countries and timeline mode. Collection labels and private notes stay out of shared links. The JSON backup includes both. Importing a backup or opening a link requires confirming a preview before new views are added.

[Wildlife Research Intelligence v3.5](https://vantara-open-data.pages.dev/research) · [Download the 32-file release](https://vantara-open-data.pages.dev/downloads/research-v3.5.zip) · [Kaggle version 31](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/31)

Explore annual observation and inventory timelines, selected IUCN milestones, country comparisons and saved research views. Collections are local to the browser and can be exported to JSON. [Research methods](site/RESEARCH.md) explain the separate time periods and the four new tables. All 27 files of v3.3 are preserved.

[Conservation Intelligence v3.4](https://vantara-open-data.pages.dev/intelligence) · [Endangered profiles](https://vantara-open-data.pages.dev/intelligence?category=EN) · [Historical series](site/years34.json) · [Regional aliases](site/aliases34.json)

The dashboard uses the pinned v3.3 categories with the dated Arabian oryx update taking precedence. The default selection is CR, EN and VU. Unmatched profiles remain visible under “No category”. The GBIF heatmap includes all years and omits records lacking country codes. Selecting a country filters the profile list only.

On 31 December 2026 the project retrieved annual counts for 2016–2025 from the [GBIF occurrence API](https://techdocs.gbif.org/en/openapi/v1/occurrence). Each array in years34.json starts at 2016 and ends at 2025. Query each records33.json taxon key with year=2016,2025, facet=year, facetLimit=20, limit=0, hasCoordinate=true, hasGeospatialIssue=false, occurrenceStatus=PRESENT and basisOfRecord=HUMAN_OBSERVATION. A row is included only when the returned year buckets sum to the response total. The CSV contains links to individual yearly queries. Global year totals can include records without country assignments. These effort-dependent records can include repeat sightings or captive animals. Do not infer wild population trends or native range.

The additional Hindi and Gujarati aliases are curated Wikidata search variants linked through knowledge.json. They do not replace original labels. The scheduled source check rotates through five GBIF threatened-category records per UTC day and reports mismatches for review without modifying published values. The dated verification snapshot serves as a fallback if the live check is unavailable. Run `python3 scripts/verify_dashboard.py` to validate the joins.

[Global Conservation Atlas v3.3](https://vantara-open-data.pages.dev/conservation) · [Download all 27 files](https://vantara-open-data.pages.dev/downloads/conservation-v3.3.zip) · [Kaggle version 30](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/30)

Compare country-level GBIF observations and conservation records. The [methods](site/ATLAS.md) explain the exact-name matches, limitations and source queries. The release adds three tables and an atlas guide to the unchanged v2.8.0 research snapshot. Existing versioned APIs and notebooks remain pinned.

[Wildlife Knowledge Hub v3.2](https://vantara-open-data.pages.dev/hub) connects country evidence, regional names and published range maps. [Research library](https://vantara-open-data.pages.dev/library) summaries are available in English, Hindi and Gujarati.

The [reference snapshot](site/knowledge.json) is separate from the v2.8.0 observations. On 30 December 2026 we checked 675 linked Wikidata entities. We required the taxon name (P225) to match the inventory name exactly. Regional labels retain the Wikidata spelling. They can vary locally. Map links use a single unqualified P181 statement and point to Commons for the original scope, date and license. Maps are not redistributed.

Conservation codes use one unqualified P141 statement with a cited edition (P248), taxon ID (P627) and reference retrieval date (P813). Preferred statements take precedence over normal statements and deprecated statements are excluded. The reference retrieval date is not an assessment date. Consult the current IUCN Red List before using historical categories. Missing metadata implies no conclusion about a species.

Global Wildlife Intelligence v3.1 · [English](https://vantara-open-data.pages.dev/global?lang=en) · [हिन्दी](https://vantara-open-data.pages.dev/global?lang=hi) · [ગુજરાતી](https://vantara-open-data.pages.dev/global?lang=gu)

Compare year-end counts or changes from the preceding year. Filter rescue accounts independently using the country map. Choose a title and sections for your report. Shared navigation and key controls support English, Hindi and Gujarati. Research text and original records may remain in English. Download the current view as a standalone HTML report or print to PDF. The workspace reads the v2.8.0 API and preserves original names, record identifiers and source references.

[Data Lab](https://vantara-open-data.pages.dev/lab) · [Starter notebook](site/starter.ipynb) · [Latest quality report](https://vantara-open-data.pages.dev/api/latest/quality.json)

[Developer platform](https://vantara-open-data.pages.dev/developers) · [Versioned API manifest](https://vantara-open-data.pages.dev/api/v2.8.0/manifest.json)

[Explore the website](https://vantara-open-data.pages.dev/) · [Kaggle version 29](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/29) · [Download v2.8.0](https://vantara-open-data.pages.dev/downloads/vantara-gzrrc-open-data-v2.8.0.zip) · [Daily source checks](https://vantara-open-data.pages.dev/#updates)

This independent project documents the Greens Zoological Rescue and Rehabilitation Centre (GZRRC) in Jamnagar, India. **Version 2.8.0 covers 1,381 species-year records from 2020–21 through 2024–25.** Each chart links to evidence. The inventory series include subspecies, hybrids and spelling variants. Animals can recur across years.

- [Compare up to three inventory profiles](https://vantara-open-data.pages.dev/species?compare=panthera-pardus,axis-axis). Filter by reporting group, inventory year, linked evidence or photo scope. A saved view retains the filters, search, selected profiles, page and layout in this browser. A shared link omits personal favourites.
- [Explore inventory counts by year](https://vantara-open-data.pages.dev/#inventory) or join [species_year.csv](data/v2.8.0/species_year.csv) to the [annual filing register](data/v2.8.0/annual_reports.csv) on `source_id`. The 2020–21 dates conflict. The next three years reconcile to 1,873, 3,889 and 10,360 animals. We restored 25 bird rows from two archived pages in 2024–25. The filings disagree on the total. One possible duplicate is withheld.
- [View rescue locations and transfers](https://vantara-open-data.pages.dev/#countries). 28 mapped accounts of rescue work and welfare transfers cover Venezuela, Bahrain, South Africa, India, Mexico, Slovakia and Tunisia. The [map](https://vantara-open-data.pages.dev/#countries) separates rescues, returns, transfer origins and acquisitions using approximate country labels. The 50 acquisition examples across 15 countries describe a different measure.
- [Filter evidence on care](https://vantara-open-data.pages.dev/#care). The 109 care records include a dated rescue-to-return interval for Heera. Explore [feeding](https://vantara-open-data.pages.dev/#feeding) and [enclosures](https://vantara-open-data.pages.dev/#enclosures). The [time index](data/v2.8.0/care_intervals.csv) separates approximate stays, care stages, observation and follow-up. Exact lengths of rehabilitation are unknown.
- [Read the release notes](data/v2.8.0/README.md) for inventory checks and duplication issues. We used the Central Zoo Authority table for 2024–25 and retained the GZRRC filing as a comparison source. All 882 national entries passed the closing count checks. The latest verified GZRRC reporting year is 2024–25.

The time index also uses `calculated` for elapsed dates and `upper_bound` for a milestone reached within a time limit. The rescue-to-return interval covers multiple settings.

The [feeding year matches](data/v2.8.0/feeding_matches.csv) link 16 earlier citations to existing feeding records. One additional rescue account gives only a region and stays off the map.

Compare 40 historical weekday entries across six species in the [weekly menu](https://vantara-open-data.pages.dev/#week). A missing weekday has no recorded menu.

[Explore the affiliation tree](https://vantara-open-data.pages.dev/organizations) or [review institutional sources](data/v2.8.0/institutions.csv). The diagram identifies support and operational responsibilities. It does not establish ownership.

## Research observations

We retained the 34 observations from the five studies in v0.2.0.

| Subject | Observations | What the paper documents |
| --- | --- | --- |
| [Tigers during health assessments](https://doi.org/10.3389/fvets.2026.1914647) | OBS011–015 | One group of 40 tigers, including 22 males and 18 females |
| [Second tiger study](https://doi.org/10.3389/fvets.2026.1747860) | OBS101–108 | 40 tigers, 80 specimens, age range and housing |
| [Ring-tailed lemur](https://doi.org/10.3389/fvets.2026.1947331) | OBS109–116 | Follow-up, return to a managed group, shared enclosure and food |
| [Hamadryas baboon](https://doi.org/10.3389/fvets.2026.1885581) | OBS117–125 | Infant care and the group's housing and feeding before the birth |
| [African lion](https://doi.org/10.3389/fvets.2026.1976942) | OBS126–129 | Species, sex, age at presentation and rearing context for one cub |

Some tigers may appear in both studies. Never add the study totals, count specimens as animals or convert group dimensions into a per-animal requirement. A return to a managed group cannot establish a release into the wild. The studies do not provide general feeding or clinical recommendations.

## Evidence and changes

- [Observations](data/v2.8.0/observations.csv) carry a stable ID, original URL, passage locator, dates and scope notes. Join the [source register](data/v2.8.0/sources.csv) on `source_id` for DOI, PMC alias, update status, license and author credit.
- The [v0.2 reference review](docs/REFERENCE_REVIEW.md) explains the checks on the reports, institutional websites and social channels. It records why the latest annual total and unresolved release counts remain outside the research dataset.
- The [data dictionary](data/v2.8.0/DATA_DICTIONARY.md) explains the columns. The [change history](data/v2.8.0/CHANGELOG.md) records updates. [v0.1.0](data/v0.1.0/), [v0.2.0](data/v0.2.0/), [v0.3.0](data/v0.3.0/), [v0.4.0](data/v0.4.0/), [v0.5.0](data/v0.5.0/), [v0.6.0](data/v0.6.0/), [v0.7.0](data/v0.7.0/) and [v0.8.0](data/v0.8.0/) remain available.
- [Report a correction](https://github.com/LimaniBhavik/vantara-open-data/issues/new) with an observation ID, source URL, date and section. Please keep private details and sensitive animal locations out of issues.

## Daily source checks

The [GitHub Actions workflow](.github/workflows/daily.yml) runs at **02:17 UTC (07:47 India time)** on a standard Linux runner. GitHub may delay scheduled jobs. See the [run history](https://github.com/LimaniBhavik/vantara-open-data/actions/workflows/daily.yml) and the [current snapshot](monitor/latest.json). The first [hosted run](https://github.com/LimaniBhavik/vantara-open-data/actions/runs/50642205105) completed on 20 December 2026.

| Source | Collected each day |
| --- | --- |
| [Vantara](https://vantara.in/en) and [GZRRC](https://www.gzrrc.in/) | Fingerprints of visible text. A change signals a page edit. |
| [Vantara resources](https://vantara.in/en/resources) | Distinct public CMS PDF links visible in the response, excluding the privacy document. Dynamic or older listings can be missed. |
| [Vantara YouTube feed](https://www.youtube.com/feeds/videos.xml?channel_id=UCXOi5ukeGRUnXeQSV9H03Ww) | Channel-checked video identifiers and publication dates. The feed is a rolling window. |
| [Europe PMC](https://europepmc.org/search?query=AFF%3A%22Greens%20Zoological%22) | Unique DOIs and indexed dates from up to 25 matching records. Author affiliation alone does not establish study location. |

Facebook, Instagram and LinkedIn remain manual sources. Unavailable or login-only content is never treated as evidence of no activity.

The workflow writes only `monitor/latest.json`. Each successful change is preserved in Git history. The website reads that file from the public repository when opened and then hourly while visible. The browser validates destinations and dates, keeps a local fallback and starts with an embedded snapshot. A partial failure preserves prior links and their last successful timestamp. A total failure leaves the last snapshot intact. The site flags snapshots older than 48 hours. A first-seen date applies to the current window and can reset if an item drops out and later reappears.

The feed lists discoveries. Only reviewed, attributable changes go into a versioned Kaggle release. Check the original passage, units, dates, license, DOI aliases, group overlap and publisher updates. Preserve historical releases and document every correction.

## Build and test

Run with Python 3.10 or newer. The build and tests use the standard library and require no network access.

```sh
python3 scripts/build.py
python3 scripts/build.py --check
python3 -m unittest discover -s tests -v
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the preview](http://127.0.0.1:8000/). To check the external sources separately, run `python3 scripts/collect.py --output /tmp/vantara-source-check.json`. The collector uses public endpoints with bounded response sizes, one transient retry and a six-minute workflow limit. It never writes to the reviewed data folders.

[Publication metadata](publication.json) pins all releases by SHA-256. The builder checks evidence and scope, renders the research table, prepares the chart data and creates all 29 ZIPs in `dist/`. The latest ZIP contains the same 23 files as Kaggle version 29. The Kaggle metadata file is used only for publishing.

## Hosting

Cloudflare Pages serves static files through Direct Upload. After versioned data or site code changes, the maintainer checks the release and deploys `dist/` with an authenticated `wrangler pages deploy dist --project-name vantara-open-data --branch main`. Daily source updates appear automatically without a redeployment. The workflow has no Cloudflare or Kaggle credentials.

The project uses [standard GitHub-hosted runners on a public repository](https://docs.github.com/en/billing/concepts/product-billing/github-actions) and [Cloudflare Pages static assets](https://developers.cloudflare.com/pages/functions/pricing/). No paid database or API is required. Keep the repository public and review the [schedule rules](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) and [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) if usage changes. GitHub can disable scheduled workflows after 60 days without repository activity.

## Attribution

Data and adapted release documents use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain the [complete author credit, links and change notice](data/v2.8.0/LICENSE.md). We selected published descriptors, normalized dates and terms, and added provenance and review fields. Linked third-party materials remain with their original publishers. Map geometry and label positions are adapted from [Natural Earth v5.1.2](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson). Original website code and scripts use the [MIT license](LICENSE).

This is an independent project by [Bhavik Limani](https://github.com/LimaniBhavik), unaffiliated with Vantara, the authors and the publisher.

## Species atlas and privacy

[Photo index](data/v2.8.0/photo_index.csv) records 884 photo references for 887 profiles. Search by the inventory label or the taxon linked to a photo. Selected spelling variants and synonyms retain their original inventory names alongside the linked taxon. Ambiguous overlaps are excluded from new matches.

The atlas matches scientific names to Wikidata P225 and P18 or to an active iNaturalist taxon with a default image or research-grade observation. This automated match cannot confirm an individual animal's identity. Images are loaded from third-party hosts, which receive normal network requests. The linked files carry their own licences. The project licence excludes these images.

Analytics is off by default. The optional counter sends a page group without a cookie or referrer and stores a daily total in Cloudflare D1. It respects browser Do Not Track and Global Privacy Control. To withdraw, clear the checkbox below the footer. The private analytics export excludes visitor identifiers, search text, species, URLs and individual event timestamps. Counts can include repeat loads and are not unique visitors.

For a separate Pages deployment, bind a D1 database as COUNTS and initialise it with scripts/counts.sql. The counter accepts same-origin posts from the production hostname only.

## Explore and contribute

[Search and data quality](https://vantara-open-data.pages.dev/quality) shows how much evidence is available. Use Search or press / outside a text field to find profiles, subjects, evidence IDs, countries and publishers. Press Escape to close.

The [species master](data/v2.8.0/species_master.csv) preserves report labels. One animal may be mentioned in several studies and one taxon may have several report labels. Read the [name review](data/v2.8.0/name_review.csv) before grouping records. The [source registry](data/v2.8.0/source_registry.csv) separates link checks from scientific review. For photo permissions follow [individual credits](data/v2.8.0/photo_index.csv).

- [Roadmap](ROADMAP.md) and [governance](GOVERNANCE.md)
- [Contributor guide and local setup](CONTRIBUTING.md)
- [Architecture and release checklist](docs/RELEASE.md)
- [Design system and UX audit](docs/DESIGN.md)
- [Citation](CITATION.cff)

## Reproducing the developer exports

The normal offline build uses a checked-in Parquet cache. Refresh it only for a new data version with PyArrow 27.0.0 installed in a separate Python environment. Run `python scripts/platform_data.py` before building. It compares each decoded Parquet row against the source CSV and records both checksums. Retain the old API directory and manifest when adding a future version. The static API permits cross-origin reads and has no server-side query parameters.

## Browser analysis

The browser worker loads 19 versioned tables into an in-memory SQLite database. The build reconstructs the unmodified sql.js 1.13.0 dist/sql-asm.js from ordered gzip and Base64 chunks in site. See [upstream credits](site/sql-license.txt). Read-only queries run locally with a ten-second timeout. Results are limited to 10,000 rows. An embedded chart is a static snapshot. Keep the release credit with it.

Use /api/latest/manifest.json to discover version-pinned files. Use /api/latest/quality.json for source check coverage at release time. This report is generated during each build and does not perform live URL checks.
