# Vantara Open Data · v0.3.0

Explore annual inventories and documented care at the Greens Zoological Rescue and Rehabilitation Centre (GZRRC), Jamnagar, India. [Interactive charts](https://vantara-open-data.pages.dev/#inventory) · [Project and corrections](https://github.com/LimaniBhavik/vantara-open-data)

## Annual inventories

Join species_year.csv to annual_reports.csv on source_id. Each of the 1,356 observations is a year-end count for one report label. Match series_id across years, then check the original labels and notes. The 876 series include subspecies and hybrids. A spelling change can split a series and similar names can describe different groups. A missing row leaves the count unknown. Animals may recur each year.

| Financial year | Records | Interpretation |
| --- | ---: | --- |
| 2020–21 | 1 | 68 leopards. The date in the closing column precedes the opening date. |
| 2021–22 | 30 | The two sections total 1,873 animals. One repeat fox label has zero closing stock. |
| 2022–23 | 135 | 3,889 animals. All row counts and 405 sex-category values match the [national inventory](https://cza.nic.in/uploads/documents/inventory/inventoryreport2223.pdf), printed pages 260–272. |
| 2023–24 | 334 | 10,360 animals. Bengal and Malayan tiger entries have distinct keys despite sharing a printed scientific label. |
| 2024–25 | 856 | Partial CZA inventory. Some bird records could not be verified. No facility total or rate of change is supported. |

We summed male, female and unsexed counts and checked each result against its row total. Scanned tables required text recognition and manual corrections. CZA data came from searchable PDF indexes. Printed pages 343 and 347 of the national 2024–25 inventory were unavailable. Printed pages refer to the document numbering. A PDF page counts from the cover. The national and facility reports can use the same underlying returns.

For 2024–25, pages 133 and 134 of the GZRRC PDF repeat rows 314–338. Other serial ranges are absent and closing totals conflict. We used only the national table for that year. CZA serials 540 and 788 each cover multiple distinct labels. We kept the specific southern white rhinoceros entry 451 and withheld 468 as a possible duplicate with identical movements. Two pit viper rows (557 and 679) have different labels but identical counts. Their overlap is unknown. The filings agree on 389 matching labels and closing counts. Their chimpanzee counts differ by one and some lion and cobra groupings differ. Review the row notes before comparing years.

## Cases, countries and care

- **rescues.csv** covers four documented interventions in India and Tunisia. Heera and Rocky identify one orangutan who returned to Indonesia for further care. Three elephants transferred together occupy one row. No source supplied a precise rehabilitation duration for these cases. Blanks mean unknown or inapplicable.
- **transfers.csv** contains 50 selected acquisition entries across 15 reported countries in 2023–24. We checked count components and excluded ambiguous pairs including rows 106–107, 189 and 191, and 276–277. These examples cannot estimate rescue geography or the relative share of each country. Keep acquisitions separate from closing stock.
- **care.csv** adds 30 observations. A press account describes approximately 13 months at Vantara for Madhuri. This is a rounded stay in care. Follow-up, behaviour observation, quarantine and time to rejoin a group measure different intervals. The turtle preparations took place in Indonesia. Shared enclosure sizes and reported foods describe particular groups and do not establish space requirements or diets.
- **observations.csv** and **sources.csv** preserve 34 observations from five papers. Join them by source_id. Some individuals may appear in both tiger studies. The new lemur and baboon milestones refer to the same cases as in the earlier studies.

## Citation

Bhavik Limani (2026), Vantara Open Data, v0.3.0. Cite the linked report, author or institution for each fact. See LICENSE.md for CC BY 4.0 attribution, DATA_DICTIONARY.md for fields and CHANGELOG.md for changes. Third-party publications retain their original terms. This independent project has no affiliation with Vantara or the source publishers.
