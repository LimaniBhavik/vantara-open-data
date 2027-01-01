# Global Wildlife Monitoring v3.9 · 1 January 2027

https://vantara-open-data.pages.dev/observatory

Append country_year_extra.csv to country_year.csv. Their species sets are disjoint. Each added species has ten complete GBIF facet queries retrieved 1 January 2027 with the same filters and limitations as OBSERVATORY.md. Rows link to live queries. Missing country codes preserve unassigned counts. Repeated sightings are possible. These are reporting volumes, not population or rescue counts.

backtests.csv uses observation_year.csv. For each target year from 2022 through 2025, fit an expanding ordinary least squares line with intercept from 2016 through target minus two, requiring five nonzero training years. Project two years ahead, round to nearest integer and floor at zero. Persistence repeats the final training value. Compare absolute errors in records against the held-out year. The website averages each error column over available targets. Lower is better. The inputs are one frozen snapshot and may include retrospective updates. Small samples cannot validate future accuracy or the prediction intervals.

Timeline links come from iucn_events.csv and status_snapshots.csv. Retrieval dates are distinct from assessment dates. Provider discrepancies do not prove category changes. The daily monitor reports source metadata changes pending review. Browser watchlists and acknowledgements are private to the device and excluded from downloads.
