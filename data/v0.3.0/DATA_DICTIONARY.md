# Release data dictionary

UTF-8 CSV. A blank means unknown or inapplicable. Never convert blanks to zero.

## observations.csv

| Column | Meaning |
| --- | --- |
| observation_id | Stable assertion ID; one row is not one animal. |
| subject_id | Stable identifier for a study group, individual case or shared living group. |
| subject_label | Human-readable description of the subject. |
| subject_type | research_cohort, individual_animal or animal_group. |
| metric | Field being reported; total and subgroup counts are not additive. |
| value | Mixed-type value stored as text; interpret using value_type. |
| value_type | number or text in this release. |
| unit | Animals, samples, years, days or feedings per day. Text dimensions include feet in the value. |
| qualifier | exact_as_reported or not_applicable; not a claim of independent accuracy. |
| reported_form | Concise representation of the published assertion. |
| event_on | Exact event date if supplied; blank means unknown or inapplicable. |
| valid_as_of | Explicit effective date if supplied; not replaced by collection date. |
| source_id | Foreign key to sources.csv. |
| source_url | Original article URL. |
| source_locator | Section within the article supporting the value. |
| collected_on | Evidence collection date in YYYY-MM-DD format. |
| evidence_status | source_reported; not independently corroborated. |
| review_status | release_reviewed; extraction and inclusion reviewed for this package. |
| notes | Scope and interpretation limits. |
| claim_status | descriptive for all rows in this release. |
| period_label | Known study interval or case year at the reported precision. Blank if unavailable. |
| reviewed_on | Date of this row’s evidence review in YYYY-MM-DD format. |
| verification_status | verified_against_source means the published evidence supports the descriptor. |

## sources.csv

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

## annual_reports.csv

Sources and limitations for the five financial years, including a comparison filing.

| Column | Meaning |
| --- | --- |
| source_id | Link to annual_reports.csv for inventory records. |
| year | Financial year as YYYY-YY. |
| source_url | Direct evidence link. |
| report_scope | Publisher and role of this annual inventory. |
| coverage | reconciled = closing checks passed, date_conflict = inconsistent dates, partial = incomplete or conflicting inventory. |
| notes | Coverage and checks at the level of the report. |
| checked_on | Date of evidence review in YYYY-MM-DD format. |

## species_year.csv

Year-end animal counts by inventory label at GZRRC in Jamnagar.

| Column | Meaning |
| --- | --- |
| record_id | Unique project row identifier. |
| year | Financial year as YYYY-YY. |
| series_id | Matching key for a normalized report label across years. Some taxonomic concepts change. |
| species | Common label of the reported animal or group. May include a subspecies or a broad group. |
| scientific_name | Scientific label in the source with spacing and formatting cleaned. Taxonomy has not been independently revised. |
| closing | Animals in this label at year end, calculated from the three sex counts. Zero is an explicit zero. |
| coverage | reconciled = closing checks passed, date_conflict = inconsistent dates, partial = incomplete or conflicting inventory. |
| source_id | Link to annual_reports.csv for inventory records. |
| page | Page number in the primary source. See page_type. |
| page_type | PDF counts from the first file page. Printed uses the page number on the document. |
| locator | Section, row or passage supporting the data. Serial numbers can repeat within a report. |
| review_note | Comparison to a second filing or an issue affecting this record. |

## rescues.csv

Selected named cases, one per event or linked group, including country and return evidence.

| Column | Meaning |
| --- | --- |
| record_id | Unique project row identifier. |
| species | Common label of the reported animal or group. May include a subspecies or a broad group. |
| subject | Individual, group or setting described by the source. |
| rescue_country | Documented place of rescue or welfare intervention. |
| transfer_from | Country of departure for the transfer when established. |
| return_country | Documented return destination. This may be another facility. |
| event_date | Date of the event described in context, at the precision available. |
| duration_days | Exact documented rehabilitation days. Blank for all four cases. |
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

Reported foods, housing, recovery milestones, enrichment and timing.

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
