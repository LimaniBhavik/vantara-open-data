# Vantara Open Data · v2.8.0

## Version 2.8.0 · 30 December 2026

[Reproducible notebooks](https://vantara-open-data.pages.dev/notebooks) use Kaggle dataset version 29. The inventory and rescue notebook examines changes in reported counts and separates rescue country from acquisition origin. The care notebook checks weekly menus, reported and planned space, and the limits of timing evidence. Both validate input hashes before analysis. Download the pinned CSV files alongside the notebooks for offline use.

The annual listing still ends at 2024–25. No additional verified origin, exact full stay, diet, enclosure measurement or reusable photo was established. Observation tables remain unchanged.

## Version 2.7.0 · 29 December 2026

[Data Lab](https://vantara-open-data.pages.dev/lab) offers browser SQLite, filtered downloads, table relationships, chart embeds and a starter notebook. The [latest manifest](https://vantara-open-data.pages.dev/api/latest/manifest.json) resolves to the current version. Pin returned URLs for reproducible analysis. The [quality report](https://vantara-open-data.pages.dev/api/latest/quality.json) distinguishes source checks from publication dates. All fields are text. Cast quantities explicitly. The v2.6 manifest compares against v2.5, correcting the previous release note.

The annual listing still ends at 2024–25. No additional verified origin, exact full stay, diet, enclosure measurement or reusable photo was established. Observation tables remain unchanged.

## Version 2.6.0 · 29 December 2026

[Developer platform](https://vantara-open-data.pages.dev/developers) provides read-only CSV, JSON and Parquet exports of all 19 tables. Use the [versioned manifest](https://vantara-open-data.pages.dev/api/v2.6.0/manifest.json) for stable keys, field descriptions, provenance, SHA-256 checksums and comparison with v2.6.0. Each row preserves the original CSV text and blank fields. Cast quantities only after checking their units. Do not count acquisition origins as rescues or care intervals as full rehabilitation stays.

The annual listing still ends at 2024–25. No additional verified origin, exact full stay, diet, enclosure measurement or reusable photo was established. Observation tables remain unchanged.

## Version 2.5.0 · 29 December 2026

[Wildlife Research Library](https://vantara-open-data.pages.dev/library) connects five journal articles to observations.csv through source_id. Use annual_reports.csv for five GZRRC annual reports and the separate CZA inventory. Report periods do not establish publication dates. The library offers BibTeX and RIS exports. The bibliography below uses Crossref author and title metadata checked on 29 December 2026.

- SRC009 · [Development of a composite index framework for comprehensive assessment of chemical immobilization performance in tigers (Panthera tigris)](https://doi.org/10.3389/fvets.2026.1914647) · Allwin, Boon | Dadke, Anand Rajshekhar | Pajaniradjou, Kalaignan | Suresh, Sujay | Patil, Sachin | Tambe, Nitin | Kelaiya, Jayvin | Sivaprakash | Moulidharan | Gupta, Ratan
- SRC101 · [Physiological baseline of conscious tigers: expanded diagnostic framework integrating renal, electrolyte and cardiorenal biomarkers in Panthera tigris](https://doi.org/10.3389/fvets.2026.1747860) · Allwin, Boon | Dadke, Anand Rajshekhar | Pajaniradjou, Kalaignan | Kelaiya, Jayvin Hitendra | Kabariya, Digjay Vasantbhai
- SRC102 · [Case Report: A rare reproductive tract lesion in a ring-tailed lemur (Lemur catta):  diagnosis and surgical management of vaginal fibroepithelial polyp](https://doi.org/10.3389/fvets.2026.1947331) · Gurav, Prashant Shivaji | Tambe, Nitin Yashwant | Patil, Sachin Baburao | Mhase, Aniket Karbhari | Rai, Sarvesh | Dadke, Anand Rajshekhar
- SRC103 · [Case Report: From critical trauma to functional recovery: a novel surgical and hand-rearing strategy in a neonatal Hamadryas baboon (Papio hamadryas)](https://doi.org/10.3389/fvets.2026.1885581) · Gurav, Prashant Shivaji | Dadke, Anand Rajshekhar | Jadhav, Swapnil Ashokrao | Shrivastav, Rucha Gaurav | Pawar, Mahesh Babasaheb
- SRC104 · [Incomplete atrioventricular septal defect as an incidental finding in an African lion (Panthera leo) cub during an acute multi-organ crisis: case report](https://doi.org/10.3389/fvets.2026.1976942) · Patil, Sachin | Rajhans, Utkarsh | Mhase, Aniket | Srivastava, Gaurav | Nighot, Navnath

The annual listing still ends at 2024–25. No additional verified origin, exact full stay, diet, enclosure measurement or reusable photo was established. Observation tables remain unchanged.

## Version 2.4.0 · 29 December 2026

[Wildlife Care Explorer](https://vantara-open-data.pages.dev/care) compares source labels across feeding, weekly menus, enclosures, care observations, intervals and rescue accounts. Join weekday_feeding.feeding_id to feeding.record_id for the 40 weekday entries covering six labels. A blank day means unknown. Separate the 60 reported spaces from 11 plans by enclosures.status. Multiply area_low_sqft and area_high_sqft by 0.09290304 for approximate square metres or divide by 43560 for acres. Preserve reported_measurement and group size context. Join care_intervals.rescue_id to rescues.record_id when present. Never sum overlapping stages or treat a return date as discharge. Historical diets do not prescribe care.

The annual listing still ends at 2024–25. No additional verified origin, exact full stay, diet, enclosure measurement or reusable photo was established. Observation tables remain unchanged.

## Version 2.3.0 · 29 December 2026

[Interactive Chart Studio](https://vantara-open-data.pages.dev/studio) compares inventory labels and countries. Reproduce closing counts from species_year.csv by series_id and year. Missing years are unknown. Percentage change uses adjacent reported years with a positive baseline. For rescues.csv count accounts by rescue_country and event year, including undated accounts separately. Dates can describe different milestones. For transfers.csv sum animals by country_of_origin within the reported period. Acquisition origins do not establish rescue countries. Exported data retain source URLs and locators.

The annual listing still ends at 2024–25. No additional verified origin, exact full stay, diet, enclosure measurement or reusable photo was established. Observation tables remain unchanged.

## Version 2.2.0 · 29 December 2026

[Global Rescue Atlas](https://vantara-open-data.pages.dev/countries) covers 19 country pages. To reproduce the map, count distinct record_id by rescue_country, transfer_from and return_country separately in rescues.csv. Keep blank values as unknown. There are 28 documented rescue-country links, 22 transfer origins and two return destinations across 35 accounts. These roles overlap. In transfers.csv, 50 acquisition rows cover April 2023 through March 2024. Group country_of_origin separately and sum animals only within that table. No field establishes native range. Event dates may describe different milestones. Map points use Natural Earth country labels and never indicate precise animal locations.

The annual listing still ends at 2024–25. No additional verified origin, exact full stay, diet, enclosure measurement or reusable photo was established. Observation tables remain unchanged.

## Version 2.1.0 · 29 December 2026

[Compare inventory profiles](https://vantara-open-data.pages.dev/species?compare=panthera-pardus,axis-axis). In species_master.csv, report_group standardises the group heading from the latest inventory locator. Mammals becomes Mammalia and Reptiles becomes Reptilia. The headings span different taxonomic ranks. latest_closing is the reported count for last_year. Join latest_record to species_year.record_id to check the original locator. Six profiles end before 2024–25. Missing years are unknown. Compare counts within the same year and keep overlapping names separate.

The annual index still ends at 2024–25. The review identified no additional publishable photos, rescue origins, exact rehabilitation stays, diet or enclosure measurements. Related group records in the atlas supply context only. Favourites and saved views stay in the browser.

## Version 2.0.0 · 29 December 2026

[Explore five data stories](https://vantara-open-data.pages.dev/#stories). This release adds a reproducible reading guide. The observation tables are unchanged. The [annual report index](https://vantara.in/en/resources?section-resource-list-tag=Annual+Report) still ends at 2024–25.

| Question | How to reproduce | Interpretation |
| --- | --- | --- |
| How did the reported leopard inventory change? | Filter species_year.csv by series_id panthera-pardus and sort by year. Join source_id to annual_reports.csv. | Closing counts were 68, 147, 229, 256 and 271. Check the first report’s date conflict and final CZA scope. These are snapshots, so do not sum them. |
| Where did the forest elephants come from? | rescues.csv · RES003 | Tunisia to India. One transfer account covers three elephants. |
| How long was Madhuri in care? | care.csv · CARE027 | About 13 months in residence. Treatment duration is unknown. |
| What did the feeding table specify? | feeding.csv · FEED077 | Adult lions and tigers share a historical entry of 8–10 kg on alternate days. |
| How large was a leopard paddock? | enclosures.csv · SPACE001 | Approximately 1,100 m² per paddock. This is a shared facility measurement. |

No additional rescue origin, exact rehabilitation stay or reusable species photograph was established. [Naturalis specimen images](https://turtles.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?cat=CTAB_MEDIA&epi=11&id=7912) are linked for Pelusios upembae. No rights to those images are conveyed.

## Version 1.9.0 · 29 December 2026

[Evidence coverage](https://vantara-open-data.pages.dev/quality) now includes three reproducible measures. Count nonblank portion in feeding.csv, area_low_sqft in enclosures.csv and event_date in rescues.csv. These measure field availability. Portions may be qualitative, areas may cover groups or proposed spaces, and event dates do not establish rehabilitation durations.

The [annual index](https://vantara.in/en/resources?section-resource-list-tag=Annual+Report) still ends at 2024–25. Spot checks include FEED077 (2024–25 PDF p. 29) and SPACE001 (2022–23 PDF p. 21). No new verified country, complete stay or photograph was added. The three illustrated entries remain Abronia aurita, Pelusios upembae and the ambiguous lion hybrid label. The website adds keyboard navigation and reading preferences.

Explore inventory reports, rescue locations and care at the Greens Zoological Rescue and Rehabilitation Centre (GZRRC), Jamnagar, India. [Species charts](https://vantara-open-data.pages.dev/#inventory) · [Country map](https://vantara-open-data.pages.dev/#countries) · [Time in care](https://vantara-open-data.pages.dev/#timing) · [Project and corrections](https://github.com/LimaniBhavik/vantara-open-data)

## Version 1.8.0 · 29 December 2026

Explore [search and evidence quality](https://vantara-open-data.pages.dev/quality). Four new tables use schema 1.0. The latest GZRRC report listed by Vantara remains 2024–25. No complete exact rehabilitation stay or new rescue origin was verified. Leopard feeding and observation context and African wild dog housing and diet are linked to existing studies. Staff observations, training and treatment milestones are distinct from a complete stay.

884 profiles have photo references. The horned viper image is a parent species reference only. No photograph establishes the identity of an animal at Vantara. Four tables support independent checks. The source registry contains non-media references, including comparison and licence links. A successful HTTP check does not validate content. The independent media register remains photo_index.csv.

### species_master.csv

Inventory labels and reference names. Join series_id to species_year and photo_index.

- series_id — Stable inventory series key
- common_name — Last reported common name
- inventory_name — Scientific label from inventory
- reference_name — Comparison name, falling back to inventory
- gbif_accepted_name — Exact accepted GBIF match for selected reviewed names only. Blank means unconfirmed
- taxon_link — GBIF match or identifier from an exact-name media record
- photo_scope — Relationship of reference image to inventory label
- year_count — Number of annual observations
- last_year — Latest reporting year for this label
- latest_record — Latest inventory row identifier
- profile_url — Public profile

### name_review.csv

Shared reference names after case folding. Review before aggregating.

- reference_name — Case-folded comparison label
- inventory_series — Distinct inventory IDs separated by |
- series_count — Number of inventory labels
- decision — Handling recommendation

### source_registry.csv

Evidence links grouped by full URL before page fragments. Link status is a point-in-time transport check.

- source_key — Stable key derived from URL
- domain — Host
- source_url — Original URL without fragment
- source_group — Host category, not an accuracy score
- tables — Tables referring to the URL separated by |
- link_check — HTTP code or check error. A failed request does not prove removal
- checked_on — Date of request

### data_quality.csv

Machine-readable release coverage. Missing evidence does not imply no care.

- schema_version — Version of the four new tables
- metric — Coverage measure
- count — Number satisfying the measure
- denominator — Number assessed
- unit — Population being measured

## Version 1.7.0 · 28 December 2026

- [Indian leopard study](https://cms.vantara.in/uploads/Positive_Reinforcement_Training_Improves_Behaviour_and_Welfare_of_Captive_Indian_Leopards_Panthera_pardus_fusca_6d4281c414.pdf#page=3) adds one rescue cohort from India (RES035). 28 of 35 accounts have rescue locations. Reports may overlap. Do not sum the animals across accounts.
- Table 1 identifies 12 animals in six housing groups. CARE122–127 link group members to SPACE009–012. They share these areas. FEED117 records reward size, CARE128 a 15-day platform adjustment period and CARE129 the platform dimensions. No total rehabilitation stay was established.
- 883 of 887 profiles have reference photos. Oedura and Trimeresurus are genus-only matches. [Daboia deserti](https://reptile-database.reptarium.cz/Daboia/mauritanica) follows the synonym treatment in The Reptile Database. Reference photographs depict taxa, not identified Vantara individuals. See photo_index.csv for attribution and licence.
- [Vantara's annual report listing](https://vantara.in/en/resources?section-resource-list-tag=Annual+Report) still ends with 2024–25.

## Version 1.6.0 · 28 December 2026

- [Shyamu](https://www.freepressjournal.in/indore/after-nine-years-in-ujjains-mahakal-processions-elephant-shyamu-moves-to-vantara-in-gujarat-for-treatment) travelled on 13 November 2026. [Leelavati](https://cms.vantara.in/uploads/Coffee_Table_Book_Oct_26_ed7e045946.pdf#page=22) brings the welfare and rescue index to 34 accounts, 27 mapped. No full rehabilitation duration was verified.
- [Infant baboon intake and food frequency](https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2026.1885581/full) refine FEED120 and FEED126. [Leopard facility corridor width](https://cms.vantara.in/uploads/Innovation_in_Zoo_Designing_76bb56e9c5.pdf#page=6) is excluded from animal floor area.
- 878 of 887 inventory profiles have photo references. Nine retain illustrations. The latest verified GZRRC annual report remains 2024–25.
- Corrected the documentation total to 1,381 species-year rows. Inventory values are unchanged.

## Version 1.5.0 · 28 December 2026

- 33 rescue and welfare accounts include [Shyamu in India](https://www.freepressjournal.in/indore/after-nine-years-in-ujjains-mahakal-processions-elephant-shyamu-moves-to-vantara-in-gujarat-for-treatment) and [Bahadur](https://www.deccanchronicle.com/lifestyle/environment/the-gentle-giants-of-vantara-the-stories-of-gauri-bahadur-madhuri-joymotis-rescue-rehabilitation-1982113). 27 have a documented country. Six remain unmapped.
- Seven new Commons references cover 876 of 887 profiles. The milk snake reference is species-level. Photos illustrate named taxa and do not identify individuals or confirm subspecies in the inventory.
- The latest verified annual report remains 2024–25. No new complete rehabilitation stays, measured rations or floor areas were confirmed.

## Version 1.4.0 · 27 December 2026

- [Gauri in Rajasthan](https://www.tribuneindia.com/news/india/vantara-unveils-edutainment-videos-to-make-a-difference-in-wildlife-preservation/) and [Rosie, Ari and Pedro](https://cms.vantara.in/uploads/Coffee_Table_Book_Oct_26_ed7e045946.pdf) bring the total to 31 rescue and transfer accounts. Only 26 are mapped. Country is missing for five. No exact complete rehabilitation interval was verified.
- [Baboon formula feeding](https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2026.1885581/full) precedes the transition foods already listed. [Leopard enclosure dimensions](https://cms.vantara.in/uploads/Innovation_in_Zoo_Designing_76bb56e9c5.pdf#page=4) distinguish cover height from floor area.
- The photo index covers 869 inventory labels. Separate series may point to the same taxon. Reference images may differ in colour, age or population. They do not establish individual identity. All images retain their original licences.
- The newest verified GZRRC annual filing is 2024–25.

## Version 1.3.0 · 27 December 2026

- [Malti (RES027)](https://www.petaindia.com/blog/victory-abused-amer-fort-elephant-malti-sent-to-a-sanctuary-for-rehabilitation-following-vigorous-peta-india-campaign/) adds one Indian welfare transfer. The map covers 25 of 27 accounts across seven countries. Exact full rehabilitation times remain unavailable.
- [Madhuri at Nandani](https://indianexpress.com/article/cities/pune/madhuris-nandani-satellite-rehab-centre-likely-in-six-eight-months-vantara-ceo-10876154/) adds one post-return menu and a proposed six-acre site. No new occupied Jamnagar floor area was verified.
- [Times of Vantara](https://cms.vantara.in/uploads/TIMES_OF_VANTARA_Apr_Jun_26_11mb_1da384ab38.pdf#page=13) describes three seal pools with a combined 276 m³ capacity. The giant otter fish intake figure on PDF page 10 is a general upper bound.
- photo_index.csv links 856 reference photos and 31 illustration-only profiles. Names are matched using taxonomic records. The original inventory is unchanged. Image licences are separate. No photograph is distributed in this archive.
- The latest verified inventory remains 2024–25.

## Version 1.2.1 · 27 December 2026

[RES026](https://www.petaindia.com/blog/after-killing-of-mahout-iskcon-mayapur-elephants-sent-to-vantara-for-rehabilitation-following-peta-india-campaign/) adds one Indian welfare transfer involving Bishnupriya and Lakshmipriya from Mayapur. There are 26 rescue and transfer accounts, including 24 with known rescue countries across seven countries. The reporting date is not a rehabilitation endpoint.

## Version 1.2.0 · 27 December 2026

[Times of Vantara, April–June 2026, PDF pp. 12–13](https://cms.vantara.in/uploads/TIMES_OF_VANTARA_Apr_Jun_26_11mb_1da384ab38.pdf#page=13) documents a Cape fur seal diet (FEED124) and a 574 m² paddock within a 3,800 m² campus (SPACE069–070). Kalu's soft diet was already recorded. The annual inventory still ends in 2024–25. No verified new rescue country or full rehabilitation interval was identified.

[Explore the illustrated atlas](https://vantara-open-data.pages.dev/species). Images and motion graphics are website features and excluded from the tabular data.

## Version 1.1.0 · 27 December 2026

RES025 documents Anna the jaguar. The rescue map includes 23 of 25 accounts. The source countries for Anna and David remain unknown. CARE113 and CARE114 describe Mohini before rescue in Jammu. These observations do not describe care at Vantara. No exact full rehabilitation interval was verified. The latest annual filing found covers 2024–25.

[Search the species atlas](https://vantara-open-data.pages.dev/species). Reference photographs are separately credited on the website and excluded from this dataset and its licence.

## Version 1.0.0 · 27 December 2026

[Browse 887 species profiles](https://vantara-open-data.pages.dev/species) or join species_year.csv by series_id and year. Use source_id to locate the annual filing. Compare closing inventory with historical feeding and space records by checking the species label and facility. Missing values are unknown. Planned space is not a welfare standard.

RES024 adds one Indian welfare transfer involving 20 captive elephants. The 24 accounts include group events. Exact full rehabilitation days remain unavailable. The last verified annual inventory covers 2024–25.

## Version 0.9.0 · 27 December 2026

- The annual report filter still lists 2024–25 as the latest GZRRC year. No inventory values were extrapolated.
- RES021–023 add three Indian accounts involving elephants and reptiles. Pune dates conflict with the filing year. Mumbai and Pune refer to the agencies credited with rescue, without a claim about the original country of the animals.
- CARE111 is an unspecified number of weeks before transfer. CARE112 records a strict lower bound (more than 28 days) for quarantine in Germany. Neither establishes complete rehabilitation.
- **weekday_feeding.csv** expands six 2021–22 schedules into 40 day entries. Join feeding_id to feeding.csv record_id. Each entry describes a component, not total intake. Only the leopard has an explicit Saturday fast. Sunday is unreported for the two canids. Do not add these rows to the parent counts.
- SPACE065–068 are four category averages in a planning table with zero current stock. They are excluded from the reported animal spaces filter.

## Version 0.8.0 · 22 December 2026

Vantara’s annual report listing still ends at 2024–25. No 2025–26 GZRRC inventory was verified.

- RES019 is a reported Indian seizure and transfer. CARE110 is an upper bound on transfer time. It cannot establish rehabilitation duration. RES020 gives Eastern Europe only. Nineteen of twenty accounts have a named rescue country.
- FEED123 and SPACE052 describe one leopard study. Twelve further averages from the master plan are planning figures. We excluded apparent conflicts, including a rhinoceros average that exceeds the facility footprint.
- **feeding_matches.csv** links 16 additional year citations to schedules with matching food groups and amounts. Join feeding_id to feeding.csv record_id to recover the schedule. The match refers to reported facts and does not imply identical wording or actual consumption. Count matches only for year coverage.

## Version 0.7.0 · 22 December 2026

- The Vantara annual report filter still ends in 2024–25. We found no verified 2025–26 filing for GZRRC.
- RES017 and RES018 cover Indian field interventions. A blank transfer origin means no verified movement. CARE108 and CARE109 record a field milestone and pre-transfer care. Neither measures complete rehabilitation.
- FEED115–117 cover leopard rations, enrichment and training. FEED118–122 index five previously published food observations. Join on prior_record_id before combining tables to avoid duplicate counts.
- SPACE038–051 add 14 selected category averages from the GZRRC master plan. We omitted zero-area entries and categories with multiple ambiguous rows within a facility. Keep facility and category together when comparing averages.

## Version 0.6.0 · 22 December 2026

The [annual report listing](https://vantara.in/en/resources?section-resource-list-tag=Annual+Report) still ends at 2024–25. The inventory remains unchanged.

- RES015 documents Joymoti in India. RES016 records a foundation statement about work in Venezuela. No transfer from Venezuela is established.
- CARE107 measures 706 elapsed days from rescue to repatriation, excluding the starting day. This includes care before Vantara and ends before rehabilitation was complete. It overlaps CARE090.
- FEED111–114 describe four parts of one elephant menu. The source gives no quantity for green fodder. Do not infer a total daily ration.
- SPACE025–034 record selected average enclosure areas from the GZRRC master plan, including quarantine. These averages may cover spaces described elsewhere. SPACE035–037 are proposed components. No current occupancy or regulatory minimum can be inferred.

## Species and years

Join **species_year.csv** to **annual_reports.csv** on source_id. The 1,381 observations cover 887 report labels across five financial years. Use series_id to look up a label across years. Use record_id to trace an observation across versions. Some labels represent subspecies, hybrids or alternate spellings. This is not a count of distinct biological species. A missing row means unknown. Individuals can appear in several years.

| Financial year | Rows | What the evidence supports |
| --- | ---: | --- |
| 2020–21 | 1 | 68 leopards. The reported closing date precedes the opening date. |
| 2021–22 | 30 | 1,873 animals. One repeated fox label had zero closing stock. |
| 2022–23 | 135 | 3,889 animals. All totals and 405 sex components also match the [national return](https://cza.nic.in/uploads/documents/inventory/inventoryreport2223.pdf). |
| 2023–24 | 334 | 10,360 animals. Two tiger groups share a scientific label and have separate series keys. |
| 2024–25 | 881 | All 882 national entries reviewed. One potential duplicate withheld. See limitations below. |

### What changed in 2024–25

The [archived CZA inventory](https://web.archive.org/web/20260510145452id_/https://cza.nic.in/uploads/documents/inventory/inventory2425.pdf) restored printed pages 343 and 347 (PDF pages 344 and 348). Rows 116–127 and 166–178 add 1,281 birds. The 213 bird entries sum to the printed 12,916. We checked opening and closing components and the balance of movements for every entry. Sex-specific movements differ for rows 627 and 650, although both overall counts balance. Printed pages use document numbering. PDF pages count from the cover.

The national return reports 34,370 animals. GZRRC’s introduction reports 34,357. The 881 included rows sum to 34,355 after withholding row 468, whose 20 numeric fields match southern white rhinoceros row 451. None of these figures establishes a definitive unique headcount. Keep pit viper rows 557 and 679 separate with possible overlap flagged. Serials 540 and 788 repeat across distinct labels. GZRRC PDF pages 133 and 134 repeat the same entries. We used the facility inventory only for comparison. The chimpanzee totals differ by one and lion and cobra groupings differ.

As of 28 December 2026, the newest report in [Vantara’s Annual Report filter](https://vantara.in/en/resources) covered 2024–25. The [CZA inventory index](https://cza.nic.in/page/hi/inventory-of-animals-in-zoos) lists 2025–26, but we could not verify a GZRRC filing for that year. No values were projected.

## Countries, timing and care

- **rescues.csv** covers 28 country-linked accounts in Venezuela, Bahrain, India, Mexico, Slovakia, South Africa and Tunisia. A case may cover a group or linked journeys. Heera and Rocky identify one orangutan. Madhuri and Mahadevi identify one elephant. A return can mean further managed care.
- **transfers.csv** contains 50 selected acquisition entries across 15 countries in 2023–24. Treat them separately from rescue geography and closing stock. Slovak entries ACQ24-194 and ACQ24-286 may overlap RES007. No shipment identifiers resolve repeated pairs such as 106–107, 189 and 191, or 276–277. Those pairs stay excluded.
- **country_labels.csv** supplies approximate country label positions for plotting. Locations of individual animals and travel paths cannot be inferred.
- **care.csv** contains 109 observations on food, housing, enrichment, care and timing. Reports describe particular cases and shared spaces. They do not set recommended diets or minimum space per animal.
- **care_intervals.csv** indexes 30 existing facts by record_id. CARE records link to care.csv and OBS112 to observations.csv. Do not count this view as additional observations. Press accounts describe stays of about 13 months for Madhuri and 19 months for Heera. No case establishes exact rehabilitation days. Follow-up and housing milestones describe different events. The turtle programme took place in Indonesia.
- **observations.csv** and **sources.csv** preserve 34 observations from five studies. Join them by source_id. The two tiger studies may include some of the same animals.

Version 0.5 added five rescue accounts and six timing records. Bahrain was the rescue location and the UAE provided temporary shelter. The marmoset and elephant studies identify the Jamnagar Trust separately from GZRRC. CARE102 reports healing within 14 days. CARE105 measures elapsed time between tests. Study windows do not establish lengths of stay.

- **feeding.csv** gives 126 historical feeding observations. Read portion with frequency and context. Missing quantities remain unknown. These records cannot establish a complete current diet plan.
- **enclosures.csv** distinguishes 14 reported animal spaces, six facility footprints, 40 master plan averages and 11 proposed components. Areas can overlap. Floor areas use the first two dimensions, rounded to square feet at 43,560 per acre or 10.76391 per square metre. Keep the precision of the original measurement.
- Use prior_record_id to identify overlapping evidence before combining tables. Each row cites its source and locator. These are descriptions of reported practice only.

## Citation

Bhavik Limani (2026), Vantara Open Data, v1.9.0. Retain the author credits, original evidence links and change notice in LICENSE.md. The CC BY 4.0 license covers the project contributions and attributed journal adaptations. Third-party publications retain their original terms. Independent project, unaffiliated with Vantara.

## Evidence for institutions

**institutions.csv** records relationships, milestones, services and reported areas. Publication dates and review dates are separate. The diagram shows affiliations and operational roles only. Footprints can overlap. The court’s December 2026 judgment refers to SC79 Doc. 6.3.4. We withheld unverified CITES code totals, export routes, legal classifications, individual care protocols and present-day staffing claims. The species inventory preserves report labels without inferring conservation status or rescue history. Historical press accounts remain attributed to their publishers. The source documents retain their original rights.
