# Evidence and Corrections · v4.1 · 1 January 2027

[Review an inventory row](https://vantara-open-data.pages.dev/evidence) · [Public corrections](https://github.com/LimaniBhavik/vantara-open-data/issues)

inventory_evidence.csv supplements the frozen v4.0 catalog. Join species_year.csv by record_id, species_master.csv by series_id and annual_reports.csv by source_id. The previous 46 files are unchanged. This release rechecks existing transcriptions. It does not add a year or claim independent re-reading of every page.

## What the checks measure

The five reporting periods span 2020–21 through 2024–25. A missing year means no included row. A zero is a reported value. Coverage counts years with a row, not reliability or the time an animal spent in care. Every included row has a source and locator. Check page_type before navigating. The national inventory PDF viewer is one page ahead of its printed numbering.

For the first four periods we re-summed the three archived closing components. For 2024–25 we used the national CZA inventory, printed pages 333–407. SHA-256 of the archived PDF is 9988c433ad18f2306d3f69965ff6fe16694c1e907429ff95034e4f0562f089ed. Closing equals male plus female plus unsexed and opening plus births plus acquisitions less disposals and deaths. Blank movement fields mean unchecked here. Disposals do not establish release. The sex_breakdown flag marks rows 627 and 650 where movements by sex do not balance although totals do.

The comparison fields use only shared record IDs from the earlier partial GZRRC 2024–25 transcription (AR2025). Equal and different refer to numeric totals only. Labels and taxonomic scope may differ. Unpaired means no second row was joined. The cobra, chimpanzee and lion totals differ. Preserve both values and read the original review_note before comparing. One equal rhinoceros total has inconsistent secondary components (secondary_components). CZA row 468 repeats all 20 numerical cells of 451 and remains withheld as a possible duplicate (duplicate_withheld). Distinct labels reuse serials 540 and 788 (reused_serial). Rows 557 and 679 could overlap (possible_overlap). shared_name points to name_review.csv. date_conflict refers to the 2020–21 date anomaly.

## Filing check and corrections

[Vantara annual reports](https://vantara.in/en/resources?section-resource-list-tag=Annual+Report) listed 2024–25 most recently. No 2025–26 report was confirmed on the [GZRRC homepage](https://www.gzrrc.in/). CZA listings could not be reached during the check. Publication status remains unknown.

Use the evidence page to prepare a public GitHub issue. Verify the cited page, enter a proposed correction and explain the evidence. Avoid personal information, sensitive locations and copyrighted attachments. Nothing is submitted automatically. Maintainers should verify source rights and scope, compare the original record, document the decision on the issue and publish accepted changes in a new release with the old and new values. Retain prior snapshots.
