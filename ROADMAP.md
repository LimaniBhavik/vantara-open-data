# Vantara Open Data — Global Project Roadmap

This independent project makes wildlife records reusable across languages and disciplines. It preserves the difference between a reported inventory, an individual animal and a biological taxon.

## v4.0 · Global Wildlife Data Portal

The [portal](https://vantara-open-data.pages.dev/) ties local inventories to the report page behind each row. Global observations, distribution and forecasts remain separate. The [workspace](https://vantara-open-data.pages.dev/discovery) supports comparisons. The [monitor](https://vantara-open-data.pages.dev/observatory) tracks source changes. The v4.0 catalog and inventory coverage table support offline analysis. The archive ends at 2024–25 for inventories.

## v4.1 · Evidence and corrections

[Evidence and Corrections](https://vantara-open-data.pages.dev/evidence) links each published row to its source and prepares an issue for public review. The downloadable inventory_evidence.csv flags 28 rows, including three differences in reported closing counts. [Review the scope and exceptions](site/EVIDENCE.md). The next filing is unverified. Fluent contributor review of translations remains open.

## Continuing evidence review

Start with gaps a reader encounters in a species report. Show which years have a source, which have a recorded zero and which lack an included row. Link corrections to the exact release and source page.

1. Check Vantara, GZRRC and CZA for 2025–26. Record retrieval date, reuse status, edition and file digest. Keep unreviewed files out of published counts.
2. Cross-check report rows against the CZA inventory by reporting period and institution. Review synonyms, repeated labels, opening balances and discrepancies manually. Publish an exception log with reasons. Never infer missing counts.
3. Add a correction form that prepares a GitHub issue for the contributor to review. Include record ID, original source, locator and expected change. Exclude personal information and sensitive animal locations.
4. Test one report in English, Hindi and Gujarati against the original document. Require keyboard navigation, accessible tables, legible print and full source links. Review translations with fluent contributors before marking them verified.

Release when all changed rows have locators, duplicate checks pass, previous downloads remain reproducible, and the public ZIP matches Kaggle. If a filing remains unavailable, publish coverage and corrections separately without advancing the inventory year.

## Proposed v4.2 · Care evidence

Build a source-linked comparison of diet, time in care and space. Use the original subject and source ID for each claim. Keep an intake-to-release interval separate from clinical treatment duration and follow-up. Record area units, group size and whether the space was planned or occupied. Avoid inferring per-animal requirements. Show missing fields and uncertainty in reports. Acceptance requires a primary-source locator for each displayed figure, reversible unit conversions and duplicate checks by subject, source and time period.

## Later priorities

| Milestone | Reader outcome | Verification |
| --- | --- | --- |
| 4.2 · Care evidence | Compare published rehabilitation intervals, food and areas by species | Distinguish duration from elapsed case time, group from individual areas, and historical records from recommendations |
| 4.3 · Geographic coverage | Explore additional country histories | Reconcile every annual total and separate observations from rescue origins, transfers and returns |
| 4.4 · Reproducible research | Run a versioned notebook from the downloaded catalog | Rebuild a selected dashboard offline and compare every reported value and source |
| 4.5 · International participation | Review translations and submit evidence corrections | Publish attribution, licenses, review decisions and accessible language tests |

Track coverage by source-linked rows, unresolved discrepancies and independently reproduced results. Keep the static hosting model and check free service limits before adding infrastructure.

## Delivered in v1.8

The species master, shared-name review, coverage data, evidence registry and cross-site search establish the basis for comparisons. Review ongoing gaps in [data quality](https://vantara-open-data.pages.dev/quality).

## Original milestones

| Version | Outcome | Acceptance check |
| --- | --- | --- |
| 1.9 | Shared component library and accessibility review | Complete keyboard paths, screen reader review, zoom and reduced motion tests |
| 2.0 | Redesigned homepage and guided narratives | Every statistic opens the underlying filter or original record |
| 2.1 | Species classification, saved views and comparisons | Inventory labels and external taxonomy remain distinguishable |
| 2.2 | Country pages and geographic exploration | Separate rescue, acquisition, return and native range without sensitive locations |
| 2.3 | Custom analysis and shareable charts | Export filters, units, source IDs and release version alongside data |
| 2.4 | Nutrition, rehabilitation and space comparisons | Distinguish group areas, historical diets and measured durations |
| 2.5 | Research library | Resolvable DOI or original publication and locator for each study |
| 2.6–2.7 | Portable tables and versioned read-only API | CSV, JSON and analytical formats reconcile by stable key |
| 2.8 | Reproducible Kaggle notebooks | Run from a pinned dataset version |
| 2.9 | Hindi and Gujarati alongside English | Reviewed translations, original names and accessible language switching |
| 3.0 | International contribution and research tools | Reviewed submissions and source-backed query results |

Every release should check for new filings, rights, duplicates and corrections. New sources require reuse review. Free hosting is a target subject to usage limits.
