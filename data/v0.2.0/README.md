# Vantara Open Data · GZRRC wildlife studies

Version 0.2.0 · Reviewed 20 December 2026 · CC BY 4.0

This independent dataset started as a tiger research pilot. It now includes **34 observations from five open research articles** at the Greens Zoological Rescue and Rehabilitation Centre in Jamnagar, India. The studies cover tigers, a ring-tailed lemur, a hamadryas baboon and an African lion. A row records one reported attribute. The dataset cannot give a resident census, patient registry or treatment protocol.

## Explore the release

- [Website](https://vantara-open-data.pages.dev/) and [project repository](https://github.com/LimaniBhavik/vantara-open-data)
- observations.csv contains 34 observations. Join to sources.csv using source_id. Every observation also includes its own source URL and locator.
- sources.csv contains five papers, with DOI, PMC identifiers, publication and checking dates, Crossmark links and attribution.
- DATA_DICTIONARY.md explains column types, units and missing data. LICENSE.md gives author credits, changes and reuse terms. CHANGELOG.md describes the update.

## Read the records in context

The two tiger studies each report 40 animals. The first gives 22 males and 18 females. The second gives 20 males and 20 females, with 80 samples. We cannot determine how many animals appeared in both studies. Never add the study totals or count specimens as animals.

A lemur returned to its managed group following seven days of follow-up. This says nothing about total residence or a release into the wild. Group enclosure dimensions and food descriptions reflect particular study settings. They do not establish minimum space requirements, recommended diets or an infant's feeding plan.

## Selection and verification

On 20 December 2026 we rechecked all five earlier values against the original paper and reviewed 29 additions. We reconciled DOI and PMC aliases, checked each article's license and Crossmark record, compared each value with its supporting section and tested for duplicate subject, metric and period combinations. The review establishes what the authors reported. It cannot independently confirm animal status.

We kept 26 previously held observations outside this release. Report inventories and social updates stay in a separate review process. One paper may have a publisher page and a PMC copy. Count the DOI once. The daily website check discovers links and changes. Dataset versions follow evidence review.

## Credit

See the five original citations in LICENSE.md and sources.csv. We selected non-clinical descriptors, standardized terms and dates, and added source, scope and verification fields. Retain attribution and indicate further changes under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This project is unaffiliated with Vantara, the researchers and the journal.

[Report a correction](https://github.com/LimaniBhavik/vantara-open-data/issues/new) with the observation ID, evidence link and relevant section.
