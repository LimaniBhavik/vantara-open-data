# Interface foundations and v1.8 audit

Use the shared discovery.css tokens for navigation, search, evidence summaries and source previews. Forest green marks primary actions, fern links to records, mist groups related items and amber highlights review tasks. Use visible text alongside colour. Use Georgia for display titles and system fonts for interface copy. Wrap long taxonomic names and URLs. Preserve visible focus, labels, 44 px controls where feasible, a reduced-motion path and native disclosure controls. The public pages use the shared menu, discovery search, breadcrumbs, evidence links and credits.

## Interaction checks

Open Search or press / outside an input. Type CARE131. The single result opens the sampling record under Indian leopard. A timing reference to that same ID is excluded from search duplication. Escape closes the dialog. Try a missing term. In the quality register filter to links requiring review, page through results and narrow to cza.nic.in. Reset the filter before checking the full list. A blocked request alone does not prove removal.

The review identified duplicate care and interval hits, a search Escape conflict and a missing script on the atlas template. All three were corrected and retested. The quality dashboard lists each numerator and denominator. Source details remain usable without JavaScript. Search and interactive filters need JavaScript.

## Local performance baseline

Chromium via Playwright, 29 December 2026. One navigation per route and width, local file interception in a browser, 920 CSS px viewport height. Times in milliseconds. Rows are single-run measurements. The final column is the median of five first-search interactions including opening, entering CARE131 and waiting for a result. Navigation ends at DOMContentLoaded. These figures do not measure internet latency, visual completion or physical device performance.

| Width | Home | Quality | Species | Organisations | Viper | Search |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 320 | 34 | 14 | 12 | 37 | 12 | 92 |
| 390 | 47 | 16 | 11 | 25 | 14 | 86 |
| 768 | 46 | 15 | 12 | 29 | 14 | 81 |
| 1024 | 21 | 15 | 14 | 24 | 14 | 85 |
| 1280 | 45 | 15 | 11 | 24 | 13 | 90 |
| 1440 | 49 | 21 | 13 | 25 | 12 | 86 |
| 1920 | 48 | 15 | 13 | 24 | 13 | 76 |
| 3840 | 51 | 15 | 12 | 23 | 14 | 90 |

The next audit should cover screen readers, 200% zoom, slow networks, larger translated strings, full keyboard navigation through every chart and physical TV or projector testing. No accessibility certification is claimed.

## Reading controls in v1.9

Use Explore all → Reading settings. Native dialog and form elements support keyboard selection. Escape and Done return focus to Explore all. Reset restores daylight, standard size and system motion. Preferences stay in local storage. Presentation size enlarges reading text and widens profile layouts. For a static presentation also select Reduce motion. The system reduced motion setting takes priority for CSS animations.

Test the first Tab and Enter on a profile to reach its heading, then use Shift+Tab to return through the breadcrumb. Check the menu by keyboard, change themes, close with Escape and navigate across pages. Check search, charts and paginated results at 320–3840 CSS pixels. Screen reader testing on physical devices remains open.
