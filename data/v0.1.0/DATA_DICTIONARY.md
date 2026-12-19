# Release data dictionary

UTF-8 CSV; blank means unknown or not applicable, never zero.

## observations.csv

| Column | Meaning |
| --- | --- |
| observation_id | Stable assertion ID; one row is not one animal. |
| subject_id | Identifier for the shared study cohort. |
| subject_label | Human-readable cohort name. |
| subject_type | research_cohort for all rows in this release. |
| metric | Field being reported; total and subgroup counts are not additive. |
| value | Mixed-type value stored as text; interpret using value_type. |
| value_type | number or text in this release. |
| unit | animals for counts; blank for text. |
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
| period_label | Month-precision study interval; no day precision is implied. |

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

