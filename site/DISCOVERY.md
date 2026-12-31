# Wildlife Analytics & Discovery v3.6 · 31 December 2026

Explore https://vantara-open-data.pages.dev/discovery. This edition preserves all 32 v3.5 files. RESEARCH.md explains the timelines, ATLAS.md describes the GBIF snapshot, and README.md describes the original v2.8.0 inventory. No dashboard settings, collections, notes or visitor data are included.

## Reproduce the relationship network

Join network_nodes.csv to species_master.csv using series_id. Nodes include every unique GBIF key accepted by the v3.3 exact binomial match, including isolates. The genus is the first word of that matched scientific name. country_count counts country codes with at least one observation in distribution.csv across all available years. degree counts distinct incident edges in the full network.

Each row in network_edges.csv represents one unordered pair with series_a alphabetically before series_b. Join each endpoint separately to network_nodes.csv. A value of 1 in same_genus denotes equal genus strings. A value of 1 in country_overlap requires at least three shared country codes and a Jaccard similarity of at least 0.5. Divide shared_countries by union_countries for the similarity, leaving it undefined for an empty union. The thresholds are project choices for exploration. A pair meeting both criteria appears once.

These links do not establish evolutionary distance, biological interaction, native range or co-occurrence at the same place and time. Country boundaries, reporting effort and captive records can affect overlap. Filters select a subset of the fixed network and do not recalculate similarity. The country filter selects profiles with an observation there. Timeline totals remain worldwide for the selected profiles. The year controls select a period for totals and the minimum count filter. Source links are in network_nodes.csv, observation_year.csv and conservation.csv.
