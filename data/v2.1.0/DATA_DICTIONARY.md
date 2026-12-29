## Version 2.1.0 · 29 December 2026

[Compare inventory profiles](https://vantara-open-data.pages.dev/species?compare=panthera-pardus,axis-axis). In species_master.csv, report_group standardises the group heading from the latest inventory locator. Mammals becomes Mammalia and Reptiles becomes Reptilia. The headings span different taxonomic ranks. latest_closing is the reported count for last_year. Join latest_record to species_year.record_id to check the original locator. Six profiles end before 2024–25. Missing years are unknown. Compare counts within the same year and keep overlapping names separate.

The annual index still ends at 2024–25. The review identified no additional publishable photos, rescue origins, exact rehabilitation stays, diet or enclosure measurements. Related group records in the atlas supply context only. Favourites and saved views stay in the browser.

## Version 1.8.0 · 29 December 2026

## Version 1.9.0 · 29 December 2026

[Evidence coverage](https://vantara-open-data.pages.dev/quality) now includes three reproducible measures. Count nonblank portion in feeding.csv, area_low_sqft in enclosures.csv and event_date in rescues.csv. These measure field availability. Portions may be qualitative, areas may cover groups or proposed spaces, and event dates do not establish rehabilitation durations.

The [annual index](https://vantara.in/en/resources?section-resource-list-tag=Annual+Report) still ends at 2024–25. Spot checks include FEED077 (2024–25 PDF p. 29) and SPACE001 (2022–23 PDF p. 21). No new verified country, complete stay or photograph was added. The three illustrated entries remain Abronia aurita, Pelusios upembae and the ambiguous lion hybrid label. The website adds keyboard navigation and reading preferences.

Explore [search and evidence quality](https://vantara-open-data.pages.dev/quality). Four new tables use schema 1.0. The latest GZRRC report listed by Vantara remains 2024–25. No complete exact rehabilitation stay or new rescue origin was verified. Leopard feeding and observation context and African wild dog housing and diet are linked to existing studies. Staff observations, training and treatment milestones are distinct from a complete stay.

884 profiles have photo references. The horned viper image is a parent species reference only. No photograph establishes the identity of an animal at Vantara. Four tables support independent checks. The source registry contains non-media references, including comparison and licence links. A successful HTTP check does not validate content. The independent media register remains photo_index.csv.

### species_master.csv

Inventory labels and reference names. Join series_id to species_year and photo_index.

- series_id — Stable inventory series key
- common_name — Last reported common name
- inventory_name — Scientific label from inventory
- reference_name — Comparison name, falling back to inventory
- gbif_accepted_name — Exact accepted GBIF match for selected reviewed names only. Blank means unconfirmed
- taxon_link — GBIF match or identifier from an exact-name media record
- photo_scope — Relationship of reference image to inventory label
- year_count — Number of annual observations
- last_year — Latest reporting year for this label
- latest_record — Latest inventory row identifier
- profile_url — Public profile

### name_review.csv

Shared reference names after case folding. Review before aggregating.

- reference_name — Case-folded comparison label
- inventory_series — Distinct inventory IDs separated by |
- series_count — Number of inventory labels
- decision — Handling recommendation

### source_registry.csv

Evidence links grouped by full URL before page fragments. Link status is a point-in-time transport check.

- source_key — Stable key derived from URL
- domain — Host
- source_url — Original URL without fragment
- source_group — Host category, not an accuracy score
- tables — Tables referring to the URL separated by |
- link_check — HTTP code or check error. A failed request does not prove removal
- checked_on — Date of request

### data_quality.csv

Machine-readable release coverage. Missing evidence does not imply no care.

- schema_version — Version of the four new tables
- metric — Coverage measure
- count — Number satisfying the measure
- denominator — Number assessed
- unit — Population being measured

## Version 0.9.0 · 27 December 2026

- The annual report filter still lists 2024–25 as the latest GZRRC year. No inventory values were extrapolated.
- RES021–023 add three Indian accounts involving elephants and reptiles. Pune dates conflict with the filing year. Mumbai and Pune refer to the agencies credited with rescue, without a claim about the original country of the animals.
- CARE111 is an unspecified number of weeks before transfer. CARE112 records a strict lower bound (more than 28 days) for quarantine in Germany. Neither establishes complete rehabilitation.
- **weekday_feeding.csv** expands six 2021–22 schedules into 40 day entries. Join feeding_id to feeding.csv record_id. Each entry describes a component, not total intake. Only the leopard has an explicit Saturday fast. Sunday is unreported for the two canids. Do not add these rows to the parent counts.
- SPACE065–068 are four category averages in a planning table with zero current stock. They are excluded from the reported animal spaces filter.

## Version 0.8.0 · 22 December 2026

Vantara’s annual report listing still ends at 2024–25. No 2025–26 GZRRC inventory was verified.

- RES019 is a reported Indian seizure and transfer. CARE110 is an upper bound on transfer time. It cannot establish rehabilitation duration. RES020 gives Eastern Europe only. Nineteen of twenty accounts have a named rescue country.
- FEED123 and SPACE052 describe one leopard study. Twelve further averages from the master plan are planning figures. We excluded apparent conflicts, including a rhinoceros average that exceeds the facility footprint.
- **feeding_matches.csv** links 16 additional year citations to schedules with matching food groups and amounts. Join feeding_id to feeding.csv record_id to recover the schedule. The match refers to reported facts and does not imply identical wording or actual consumption. Count matches only for year coverage.

## Version 0.7.0 · 22 December 2026

- The Vantara annual report filter still ends in 2024–25. We found no verified 2025–26 filing for GZRRC.
- RES017 and RES018 cover Indian field interventions. A blank transfer origin means no verified movement. CARE108 and CARE109 record a field milestone and pre-transfer care. Neither measures complete rehabilitation.
- FEED115–117 cover leopard rations, enrichment and training. FEED118–122 index five previously published food observations. Join on prior_record_id before combining tables to avoid duplicate counts.
- SPACE038–051 add 14 selected category averages from the GZRRC master plan. We omitted zero-area entries and categories with multiple ambiguous rows within a facility. Keep facility and category together when comparing averages.

## Version 0.6.0 · 22 December 2026

The [annual report listing](https://vantara.in/en/resources?section-resource-list-tag=Annual+Report) still ends at 2024–25. The inventory remains unchanged.

- RES015 documents Joymoti in India. RES016 records a foundation statement about work in Venezuela. No transfer from Venezuela is established.
- CARE107 measures 706 elapsed days from rescue to repatriation, excluding the starting day. This includes care before Vantara and ends before rehabilitation was complete. It overlaps CARE090.
- FEED111–114 describe four parts of one elephant menu. The source gives no quantity for green fodder. Do not infer a total daily ration.
- SPACE025–034 record selected average enclosure areas from the GZRRC master plan, including quarantine. These averages may cover spaces described elsewhere. SPACE035–037 are proposed components. No current occupancy or regulatory minimum can be inferred.

# Release data dictionary

UTF-8 CSV. Empty values are unknown or inapplicable. A reported zero is meaningful.

## annual_reports.csv

Original inventory sources, archive link and reporting limitations.

| Column | Meaning |
| --- | --- |
| source_id | Link to annual_reports.csv for inventory records. |
| year | Financial year as YYYY-YY. |
| source_url | Direct evidence link. |
| report_scope | Publisher and role of this annual inventory. |
| coverage | reconciled = closing checks passed, date_conflict = inconsistent dates, partial = incomplete or conflicting inventory. |
| notes | Coverage and checks at the level of the report. |
| checked_on | Date of evidence review in YYYY-MM-DD format. |
| archive_url | Link to an archived copy used to check this report, where available. |

## species_year.csv

1,381 closing counts by inventory label and financial year. Retain the coverage and review fields.

| Column | Meaning |
| --- | --- |
| record_id | Unique project row identifier. |
| year | Financial year as YYYY-YY. |
| series_id | Matching key for a normalized report label across years. Some taxonomic concepts change. |
| species | Common label of the reported animal or group. May include a subspecies or a broad group. |
| scientific_name | Scientific label in the source with spacing and formatting cleaned. Taxonomy has not been independently revised. |
| closing | Animals in this label at year end, calculated from the three sex counts. Zero is an explicit zero. |
| coverage | reconciled, date_conflict, partial (comparison only) or reviewed_with_exclusion (one possible duplicate withheld). |
| source_id | Link to annual_reports.csv for inventory records. |
| page | Page number in the primary source. See page_type. |
| page_type | PDF counts from the first file page. Printed uses the page number on the document. |
| locator | Section, row or passage supporting the data. Serial numbers can repeat within a report. |
| review_note | Comparison to a second filing or an issue affecting this record. |

## rescues.csv

23 accounts of rescue work or welfare transfers, with separate origin and return roles.

| Column | Meaning |
| --- | --- |
| record_id | Unique project row identifier. |
| species | Common label of the reported animal or group. May include a subspecies or a broad group. |
| subject | Individual, group or setting described by the source. |
| rescue_country | Documented place of rescue or welfare intervention. |
| transfer_from | Country of departure for the transfer when established. |
| return_country | Documented return destination. This may be another facility. |
| event_date | Date of the event described in context, at the precision available. |
| duration_days | Exact full rehabilitation period in days. Blank for all 23 accounts. |
| duration_context | Evidence defining a precise rehabilitation interval, if known. |
| context | What the figure or event describes and any key limitations. |
| source_url | Direct evidence link. |
| locator | Section, row or passage supporting the data. Serial numbers can repeat within a report. |
| checked_on | Date of evidence review in YYYY-MM-DD format. |

## transfers.csv

Selected acquisition entries from section 24 of the 2023–24 annual report.

| Column | Meaning |
| --- | --- |
| record_id | Unique project row identifier. |
| species | Common label of the reported animal or group. May include a subspecies or a broad group. |
| scientific_name | Scientific label in the source with spacing and formatting cleaned. Taxonomy has not been independently revised. |
| country_of_origin | Country listed by the acquisition table. This field cannot identify rescue location. |
| report_period | Start and end months of the reported acquisition period. |
| animals | Animal count in this single acquisition entry. |
| source_url | Direct evidence link. |
| locator | Section, row or passage supporting the data. Serial numbers can repeat within a report. |
| checked_on | Date of evidence review in YYYY-MM-DD format. |

## care.csv

87 observations including reported feeding, housing, enrichment and time in care.

| Column | Meaning |
| --- | --- |
| record_id | Unique project row identifier. |
| species | Common label of the reported animal or group. May include a subspecies or a broad group. |
| subject | Individual, group or setting described by the source. |
| metric | Attribute being described. Approximate values are marked in the metric. |
| value | Reported measurement, date or description. Read with metric, unit and context. |
| unit | Reported unit for numeric measurements. Empty for text and dates. |
| context | What the figure or event describes and any key limitations. |
| source_url | Direct evidence link. |
| locator | Section, row or passage supporting the data. Serial numbers can repeat within a report. |
| checked_on | Date of evidence review in YYYY-MM-DD format. |

## observations.csv

34 source-linked observations with scope and units.

| Column | Meaning |
| --- | --- |
| observation_id | Stable assertion ID. one row is not one animal. |
| subject_id | Stable identifier for a study group, individual case or shared living group. |
| subject_label | Human-readable description of the subject. |
| subject_type | research_cohort, individual_animal or animal_group. |
| metric | Field being reported. total and subgroup counts are not additive. |
| value | Mixed-type value stored as text. interpret using value_type. |
| value_type | number or text in this release. |
| unit | Animals, samples, years, days or feedings per day. Text dimensions include feet in the value. |
| qualifier | exact_as_reported or not_applicable. not a claim of independent accuracy. |
| reported_form | Concise representation of the published assertion. |
| event_on | Exact event date if supplied. blank means unknown or inapplicable. |
| valid_as_of | Explicit effective date if supplied. not replaced by collection date. |
| source_id | Foreign key to sources.csv. |
| source_url | Original article URL. |
| source_locator | Section within the article supporting the value. |
| collected_on | Evidence collection date in YYYY-MM-DD format. |
| evidence_status | source_reported. not independently corroborated. |
| review_status | release_reviewed. extraction and inclusion reviewed for this package. |
| notes | Scope and interpretation limits. |
| claim_status | descriptive for all rows in this release. |
| period_label | Known study interval or case year at the reported precision. Blank if unavailable. |
| reviewed_on | Date of this row’s evidence review in YYYY-MM-DD format. |
| verification_status | verified_against_source means the published evidence supports the descriptor. |

## sources.csv

Five licensed articles with identifiers, verification and attribution.

| Column | Meaning |
| --- | --- |
| source_id | Stable source identifier. |
| title | Descriptive source title. |
| url | Original public source URL. |
| publisher | Publication responsible for the source. |
| source_type | research_document in this release. |
| published_on | Explicit source publication date, YYYY-MM-DD. |
| checked_on | Date of the recorded source access review. |
| access_status | Method/result of source inspection. |
| usable_for | Scope supported by the source. |
| locator | Useful evidence and license sections. |
| reuse_status | open_license_identified for this release source. |
| notes | Source limitations and inspection context. |
| license_label | Explicit source license. |
| license_url | License terms URL. |
| attribution_text | Complete source credit and adaptation notice. |
| doi | Unique publisher DOI. Use it to identify mirrors of one paper. |
| pmcid | PubMed Central alias of this paper. |
| crossmark_url | Crossmark status page for this DOI. |
| crossmark_state | Publisher update status at checked_on. Recheck before subsequent use. |

## care_intervals.csv

A linked view of 30 time observations. Reported stays and care milestones have different meanings.

| Column | Meaning |
| --- | --- |
| record_id | Foreign key to care.csv for CARE rows or observations.csv for OBS rows. Reuses the observation once. |
| rescue_id | Optional link to the matching event in rescues.csv. |
| species | Common label of the animal or group. |
| subject | Named animal or study group in the linked evidence. |
| time_type | What the source timed, such as a stay, observation session, follow-up or housing milestone. |
| precision | approximate (rounded), reported (as stated), calculated (elapsed dates), lower_bound (more than a limit), upper_bound (within a limit), checkpoint (what was observed by then) or unspecified (no numeric amount). |
| amount | Number in the source unit, left blank for an unspecified number of months. Never assume zero. |
| unit | Original unit or checkpoint scale. Do not convert relative milestones into stays. |
| country | Country label in the source or location of the interval, depending on the table. |
| source_url | Evidence for the observation or source of the map position. |
| locator | Section, page or identifier within the source. |
| checked_on | Date of evidence review in YYYY-MM-DD format. |

## country_labels.csv

Map positions for countries in the case and acquisition tables. Each position is a general label for a country.

| Column | Meaning |
| --- | --- |
| country | Country label in the source or location of the interval, depending on the table. |
| iso3 | Three-letter country code used for the map. |
| latitude | Natural Earth label latitude in decimal degrees, rounded to one decimal. |
| longitude | Natural Earth label longitude in decimal degrees, rounded to one decimal. |
| source_url | Evidence for the observation or source of the map position. |
| locator | Section, page or identifier within the source. |
| checked_on | Date of evidence review in YYYY-MM-DD format. |

Version 0.5 added five rescue accounts and six timing records. Bahrain was the rescue location and the UAE provided temporary shelter. The marmoset and elephant studies identify the Jamnagar Trust separately from GZRRC. CARE102 reports healing within 14 days. CARE105 measures elapsed time between tests. Study windows do not establish lengths of stay.

- **feeding.csv** gives 126 historical feeding observations. Read portion with frequency and context. Missing quantities remain unknown. These records cannot establish a complete current diet plan.
- **enclosures.csv** distinguishes 14 reported animal spaces, six facility footprints, 40 master plan averages and 11 proposed components. Areas can overlap. Floor areas use the first two dimensions, rounded to square feet at 43,560 per acre or 10.76391 per square metre. Keep the precision of the original measurement.
- Use prior_record_id to identify overlapping evidence before combining tables. Each row cites its source and locator. These are descriptions of reported practice only.

## feeding.csv

- record_id — Record id.
- species — Species.
- subject — Subject.
- foods — Foods.
- frequency — Frequency.
- portion — Portion.
- context — Context.
- source_url — Source url.
- locator — Locator.
- checked_on — Checked on.
- prior_record_id — Prior record id.

## enclosures.csv

- record_id — Record id.
- species — Species.
- subject — Subject.
- space_type — Space type.
- status — Status.
- reported_measurement — Reported measurement.
- area_low_sqft — Area low in square feet.
- area_high_sqft — Area high in square feet.
- context — Context.
- source_url — Source url.
- locator — Locator.
- checked_on — Checked on.
- prior_record_id — Prior record id.
- comparison_url — Comparison url.

## feeding_matches.csv

- record_id — Stable confirmation ID.
- feeding_id — Matching schedule in feeding.csv.
- species — Species or group as indexed in feeding.csv.
- subject — Additional annual report period.
- source_url — Source for the additional year.
- locator — PDF page and schedule row.
- checked_on — Date checked in YYYY-MM-DD format.

## weekday_feeding.csv

- record_id — Stable weekday entry ID.
- feeding_id — Parent schedule in feeding.csv.
- species — Parent species label.
- weekday — Day named in the report.
- component — Rotating part of the diet or explicit fast.
- food — Historical food summary. Blank for a fast.
- portion — Reported daily amount including seasonal differences where given.
- source_url — Annual report URL.
- locator — Page and schedule row.
- checked_on — Review date.

## Evidence for institutions

**institutions.csv** records relationships, milestones, services and reported areas. Publication dates and review dates are separate. The diagram shows affiliations and operational roles only. Footprints can overlap. The court’s December 2026 judgment refers to SC79 Doc. 6.3.4. We withheld unverified CITES code totals, export routes, legal classifications, individual care protocols and present-day staffing claims. The species inventory preserves report labels without inferring conservation status or rescue history. Historical press accounts remain attributed to their publishers. The source documents retain their original rights.

- record_id — Stable evidence ID.
- topic — Group in the organisation explorer.
- entity — Named institution, programme, person or facility.
- role — Relationship or reported measure.
- period — Event date, reporting period or blank if undated.
- detail — Attributed factual summary and limits.
- source_url — Original publication or institution.
- locator — Page or source heading.
- checked_on — Review date.

## Photo index

- **series_id** — Join to species_year.csv
- **inventory_name** — Scientific name as filed
- **photo_taxon** — Name used for image lookup
- **match_type** — Exact name, reviewed spelling, synonym or illustration only
- **name_source** — Taxonomic match evidence
- **taxon_url** — Image taxon record
- **photo_source** — Original image credit page
- **credit** — Reported photographer or attribution
- **license** — Image licence as reported
- **profile_url** — Public profile with illustration
