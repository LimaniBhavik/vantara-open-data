# Wildlife Data Observatory v3.8 · 1 January 2027

https://vantara-open-data.pages.dev/observatory

All 37 files of v3.7 are preserved. Join the two additional tables on series_id to species_master.csv. No personal settings or user collections are included.

## Country playback

country_year.csv covers eight selected species for 2016–2025. Each nonzero count comes from the linked GBIF country facet query retrieved 1 January 2027. Blank country codes retain any unassigned remainder. No row for a country in a covered year means no matching records. No coverage is implied for other species. Annual sums match observation_year.csv. Live queries can change. Natural Earth 1:110m outlines omit some small territories, which remain in the table. These are georeferenced human observation records. Repeat sightings, captive animals and introduced populations are possible. Do not infer native ranges, rescue routes or abundance.

## Model output

observation_forecasts.csv estimates worldwide reporting volume for 2027. It is separate from observed data. The input is the frozen 2016–2025 series in observation_year.csv. This two-step extrapolation uses no 2026 records. Require at least five nonzero years. Fit ordinary least squares with an intercept to ten annual counts indexed 0 through 9. Evaluate at 11. The nominal 95% prediction interval uses the fitted estimate plus or minus 2.306004135 times the residual standard error (8 degrees of freedom) times sqrt(1 + 1/10 + 6.5²/82.5). Round endpoints and predictions to whole numbers and clip at zero.

This illustrative baseline assumes a continuing linear trend and independent, constant-variance normal errors. Counts, reporting changes and data backfills can violate those assumptions. Intervals are model-based and uncalibrated. They do not predict wildlife populations or conservation status. Source credits and limitations are detailed in RESEARCH.md and ATLAS.md.
