# Wildlife Research Intelligence · v3.5 · 31 December 2026

Open https://vantara-open-data.pages.dev/research to compare countries and explore timelines. This release keeps the 27 files of v3.3 unchanged. README.md and CHANGELOG.md describe the pinned v2.8.0 base. ATLAS.md explains the v3.3 supplements. Link the new tables by series_id to species_master.csv. No user collections or visitor records are included.

## Annual observations

observation_year.csv gives calendar-year GBIF human observation record counts worldwide for 787 exact species matches, 2016–2025. On 31 December 2026 we queried the year facet for each GBIF key using year=2016,2025, facet=year, facetLimit=20, hasCoordinate=true, hasGeospatialIssue=false, occurrenceStatus=PRESENT, basisOfRecord=HUMAN_OBSERVATION and limit=0. Each series sums to its returned total. A zero indicates no matching records in that year's bucket. Absent profiles lack a verified series. The per-year query links can return newer results. Counts can include repeat sightings and captive or introduced animals. Differences reflect observation effort as well as other factors. These are not population estimates.

The distribution.csv country comparison uses all available years from the earlier snapshot. The annual series has no country dimension. Do not join the two tables to estimate country-by-year counts. The facility's species_year.csv uses separate financial years, not calendar years. Missing inventory rows are unknown. See annual_reports.csv for coverage limits and ATLAS.md for geographic provenance.

## Conservation evidence

iucn_events.csv contains five selected IUCN milestones. event_year is the reported event year and may precede the linked article. A blank prior_category means no directly comparable earlier category is asserted. status_snapshots.csv preserves the separate GBIF and Wikidata source readings, one per species profile and provider. reference_retrieved_on is the retrieval date recorded for the Wikidata reference or the GBIF lookup date. It is not an assessment date. Look up the Wikidata edition identifier at https://www.wikidata.org/wiki/ . Do not infer changes from disagreements or fill gaps between events.

## Names

regional_aliases.csv contains additional Hindi and Gujarati Wikidata search terms, separate from the regional_names.csv labels. Local usage varies. Names are not taxon identifiers. Original sources retain their respective terms. See ATLAS.md for category codes, licensing and attribution.
