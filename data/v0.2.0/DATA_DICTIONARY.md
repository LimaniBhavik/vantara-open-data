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
