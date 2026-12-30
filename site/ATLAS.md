# Global Conservation Atlas v3.3 · 30 December 2026

The atlas adds three tables to the unchanged v2.8.0 research snapshot. Join them to species_master.csv on series_id. See https://vantara-open-data.pages.dev/conservation for maps and comparisons. The original release documents and notebook hashes describe the underlying v2.8.0 files.

## Conservation
One row per inventory profile. GBIF matches require an exact, accepted binomial at species rank in Animalia. Subspecies and uncertain names are left unmatched. gbif_key identifies the matched taxon. gbif_category comes from the linked GBIF IUCN category endpoint on the collection date. iucn_taxon_id is the returned Red List identifier when supplied. Blank means unavailable. LC = Least Concern, NT = Near Threatened, VU = Vulnerable, EN = Endangered, CR = Critically Endangered, EW = Extinct in the Wild, EX = Extinct, DD = Data Deficient, NE = Not Evaluated. The historical category is an independently sourced Wikidata P141 statement. Resolve edition_wikidata_id at https://www.wikidata.org/wiki/ and follow the recorded edition. A difference can reflect taxonomy, timing or source coverage. It does not establish a population trend or a fresh assessment.

Where direct_iucn_category is populated, use the dated IUCN publication linked in direct_source_url for that update. For Arabian oryx the 3 December 2026 IUCN announcement supersedes GBIF’s Vulnerable category. The column historical_category is the independently sourced v3.2 snapshot, which in this case already reflected the newer assessment. No direct assessment is implied by a missing value.

## Distribution
Each row gives a GBIF country code and count of georeferenced human observations marked present without a flagged geospatial issue, across available years. Recreate the source query by substituting gbif_key for KEY in https://api.gbif.org/v1/occurrence/search?taxonKey=KEY&limit=0&facet=country&facetLimit=250&hasCoordinate=true&hasGeospatialIssue=false&occurrenceStatus=PRESENT&basisOfRecord=HUMAN_OBSERVATION . Live results can change. Countries with no returned records are omitted. Observations may include repeated sightings, captive animals and introduced populations. Counts depend on reporting effort. They do not measure abundance, native range, rescue location or transfer origin. No individual coordinates are published. The map uses Natural Earth v5.1.2 1:110m boundaries. Small territories may appear only in the country list.

## Names and attribution
Hindi (hi) and Gujarati (gu) names come from Wikidata labels matched by P225 or GBIF vernacular names for the matched species. Multiple regional spellings can coexist. source_urls separates supporting links with a vertical bar. Names are source labels and may vary by region. No machine-generated names are included.

Sources include GBIF.org and its contributing publishers, Catalogue of Life, IUCN Red List via GBIF, and Wikidata (CC0). Consult the linked records for original licensing and assessment details. The compilation license does not replace third-party rights. Independently maintained by Bhavik Limani.
