# Vantara Open Data · Global Wildlife Data Portal v4.0

[Explore the portal](https://vantara-open-data.pages.dev/) · [Research dashboard](https://vantara-open-data.pages.dev/#desk)

This independent project separates GZRRC inventories in Jamnagar from worldwide GBIF observation records. The portal packages the 43 files from v3.9 unchanged. It adds this guide and two derived tables.

- table_catalog.csv lists every other CSV in the archive, its data row count excluding headers, field count and ordered fields separated by a vertical bar.
- inventory_coverage.csv groups species_year.csv by series_id. Join species_master.csv for names. report_group follows the inventory classification. years_present counts distinct included report years. first_report and last_report are coverage bounds and report_years lists the actual years. A gap is unknown. A recorded zero is retained.
- Follow species_year.source_id to annual_reports.source_id and check page, page_type, coverage and review_note. The 2024–25 CZA inventory is primary. The GZRRC filing is a cross-check. Coverage changes cannot establish arrivals, deaths, releases or population trends. Multiple inventory labels can refer to one taxon.
- The browser creates reports from selected series only. Watchlists, report selections and search queries are excluded from the public archive. See LICENSE.md for attribution and third-party restrictions.
