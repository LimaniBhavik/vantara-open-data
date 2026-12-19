# Vantara GZRRC Tiger Study: Open Data Pilot

Version 0.1.0 · Prepared 19 December 2026 · CC BY 4.0

This small independent pilot contains **five source-linked observations describing one published tiger study cohort**. It demonstrates traceable data extraction for a wider Vantara research project. It is not an official Vantara publication, an animal census or a collection of individual animal records.

## Contents

- `observations.csv`: five assertions with stable IDs, original-source links, locators and qualifications.
- `sources.csv`: one source record with the publication citation, license and attribution.
- `DATA_DICTIONARY.md`: field meanings and missing-value rules.
- `LICENSE.md`: reuse terms, source credit and adaptation notice.
- `CHANGELOG.md`: release scope and changes.

The rows describe a cohort total, its sex breakdown, a source-reported scientific name and the clinical assessment context. Study dates are month-precision intervals; collection dates are separate. Numeric values share a column with text, so interpret them using `value_type` and `unit`.

## Method and selection

The authoring project reviewed 31 candidate observations. This release selects the five supported by an explicit compatible source license. The remaining candidates are omitted; omission is a release-policy decision, not a determination that independently compiled factual information is necessarily unpublishable.

Selected fields were checked against the article and screened for duplicate assertions. Values were formatted as CSV; terminology and dates were normalized. Source claims remain source-reported. `release_reviewed` records completion of this preparation review, not independent verification of animal status or scientific results.

Use the cohort total OR its sex breakdown when counting animals, never both together. All five rows describe the same study subject. Do not interpret five rows as five animals, or expand the reported sample into fabricated individual records. This pilot is too small for meaningful predictive modelling.

## Limitations

Coverage is confined to one study. There are no individual arrival/departure dates, diet plans, enclosure measurements, rescue-country records or complete resident inventories in this release. The scientific name is retained as reported rather than independently reconciled to a taxonomy authority. No clinical instructions or source media are included. No automatic update schedule is promised.

## Attribution

The original work is by Allwin and coauthors (2026), published in *Frontiers in Veterinary Science*, article 1914647, DOI [10.3389/fvets.2026.1914647](https://doi.org/10.3389/fvets.2026.1914647). The complete author and publication credit is retained in `sources.csv` and `LICENSE.md`. [Read the original article](https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2026.1914647/full).

Adapted into structured observations; terminology and date formats normalized. Reuse is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). No endorsement by the authors, publisher, Vantara or affiliated organizations is implied. The source's scientific claims remain those of its authors.

Corrections should identify the observation ID, source URL and supporting passage. Future versions should retain stable IDs and document changes.
