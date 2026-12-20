# Version 0.2 plan: new evidence and verified history

Historical plan prepared 19 December 2026. Version 0.2.0 shipped on 20 December 2026. The [current workflow](../README.md#daily-source-checks) now collects discovery metadata, while new research observations require review.

## Starting point

[Release v0.1.0](../publication.json) contains five observations about one tiger study. [Kaggle version 1](https://www.kaggle.com/datasets/bhaviklimani/vantara-gzrrc-tiger-study-open-data-pilot/versions/1) and the [website](https://vantara-open-data.pages.dev/) use the same six files. Use these hashes and the [evidence review](EVIDENCE_REVIEW.md) as the comparison baseline. Keep published files immutable. Preserve the GitHub commit and website deployment identifiers with each verification record.

## Milestones and completion criteria

| Milestone | Work | Completion evidence |
| --- | --- | --- |
| 1. Define the next scope | Identify which questions suitable public evidence can answer. Start with licensed research and documented animal groups, care or outcomes. Keep general guidance separate from Vantara-specific practice. | A short scope statement and coverage table with unknowns visible. If scope extends beyond the existing tiger-study dataset title, revise the public description or create a clearly separate dataset. |
| 2. Review source eligibility | Register original publishers, stable URLs, publication dates, document locators, collection methods, reuse terms and required credit. Prefer primary sources with explicit compatible licenses. | Every proposed source has a recorded inclusion basis. Unresolved sources remain outside the public payload. Absence of an open license is not itself a conclusion that factual information is unpublishable. |
| 3. Recheck the baseline | Revisit every v0.1.0 observation and its supporting passage, including source publication status, corrections and license notice. | One field-level verification result per existing observation, with reviewer, check date and evidence locator. |
| 4. Collect and reconcile candidates | Add supported observations without inventing missing values. Resolve identities, units, reporting scope and potential overlaps. | Candidate rows pass structural checks and have an explicit include, hold, revise or retire decision. No target row count justifies padding. |
| 5. Review the change set | Compare the candidate against the last approved release. Review new or changed meanings, corrections, conflicting claims and attribution. | A reviewable diff describing what changed, why and which source supports it. Semantic changes receive human review before publication. |
| 6. Publish one consistent version | Generate the Kaggle files and website data from the same approved release directory. Publish and verify each destination. | Matching release ID and manifest across GitHub, Kaggle and the website, with hosted URLs and publication status recorded. |

## Source collection and the proposed daily check

A future daily job should discover changes and produce a review queue. It should not treat newly fetched text as automatically approved data. Enable this only after the source inventory, permitted collection methods and platform connections are configured.

- Prefer documented APIs, feeds, downloadable files or permitted lightweight page retrieval. Verify official social-account identities before considering their posts.
- Record the allowed method, request frequency, access conditions and manual fallback for each source. Respect source and platform restrictions; do not bypass access controls or depend on paid access to keep the first version running.
- Use conditional requests where supported. An HTTP `304`, unchanged page digest or successful download is an access/change signal, not proof that every claim remains correct.
- Collect candidates separately from approved data. Record event dates, publication dates, collection dates and review dates independently, retaining month/year precision when exact dates are absent.
- Store only the evidence needed and permitted for traceability: source references, locators, relevant fingerprints and review notes. Preserve a source snapshot only when its reuse/storage conditions support that choice.
- If reliable free automation is unavailable, use a documented manual check. A source without a suitable collector must not appear as automatically monitored.

## Verify old observations at field level

Each observation keeps a stable ID and an explicit link to its evidence. A verification entry should contain `observation_id`, `source_id`, `checked_at`, `access_result`, `verification_status`, `reviewed_at`, `reviewer`, `source_locator`, and a concise change note. Where permitted, a source revision identifier or content fingerprint helps distinguish the reviewed version.

Keep these states separate:

| Situation | Required handling |
| --- | --- |
| Source is reachable and the relevant passage still supports the field | Record `verified_against_source` and a new field-review date. This verifies transcription against that source, not independent truth. |
| Page appears unchanged but no field review occurred | Record the successful check separately. Do not advance the field's last-verified date. |
| Source changes | Record `needs_review`; compare the supporting passage, value, unit, population, time period and qualification before revising the field. |
| Temporary network, rate-limit or server failure | Record `source_unreachable`, apply bounded retries and retain the last approved value with its existing date. Do not replace it with zero. |
| Source is removed or a locator no longer resolves | Record `source_removed` or `evidence_missing`; seek a permitted archive or replacement source and flag the evidence gap. Removal does not prove an animal left or a programme ended. |
| Publisher issues a correction, withdrawal or retraction | Record the notice and its scope. Flag affected observations promptly; review whether to correct, annotate or retire them in a versioned release. Do not silently erase the history. |
| Reuse conditions appear to change or become uncertain | Record `rights_review_required`, retain the previously recorded license evidence, and review the affected material before including it in a new release. |
| Sources disagree | Preserve distinct dated claims and mark the disagreement. Do not average them, prefer the largest value or label one as confirmed without a basis. |

The website should distinguish **last source check**, **last field verification**, and **last published data version**. Avoid a single “updated today” label that hides old data or an unsuccessful check.

## Identity, taxonomy and aggregation rules

- Model an animal, rescue/transfer event, release event, facility and research cohort as different subjects. Multiple attributes or repeated posts about a subject are not additional animals or events.
- Compare candidate duplicates using subject identity, species/group, location, event dates, quantities, participating organizations and source cross-references. Similar numbers alone do not establish identity.
- Keep a possible-overlap group until evidence supports a match. Preserve the source assertions; choose a canonical event view only with a documented rationale. Exclude unresolved overlaps from additive totals.
- A cohort total and its subgroups overlap. Site and internal-facility areas can overlap. Resident counts, historic releases, cumulative rescues and animals treated elsewhere have different scopes. Unit equality alone never makes them additive.
- Retain the scientific name as reported. Add accepted names, synonym mappings and animal groups only from a documented taxonomy authority, with its version/date and reuse basis. Do not infer a precise species from a broad common name.
- Separate rescue location, transfer origin, prior facility, native range, birthplace and release destination. A country partnership does not establish a completed animal transfer.
- Preserve distinctions between planned, completed-as-reported and descriptive claims. Calculate rehabilitation duration only when a matched admission/outcome pair and the duration definition are documented.
- Keep actual enclosure measurements separate from site acreage and contextual standards. Keep published diets descriptive; do not generate clinical feeding prescriptions to fill gaps.

## Release checks and synchronization

The release candidate should include a data dictionary, source register, attribution/license notices, changelog and file manifest. Every included row must pass the current eligibility decision; no held research files should enter the publish directory.

Checks should cover stable/unique IDs, source references, dates and precision, units, qualifiers, duplicate/overlap decisions, cohort reconciliations, schema compatibility and attribution completeness. Tests should also confirm that an excluded row or unexpected file cannot enter the package, and that changed inputs require a new review.

Use one approved version identifier for the GitHub release/tag, Kaggle dataset version notes and website data. Record each platform's native ID as well; Kaggle's version numbering and a Git tag need not have the same format. Verify the hosted file list and counts after upload, and verify the website's displayed version after deployment.

If one destination fails, record the partial state and retry that destination. Do not describe the whole release as synchronized until all intended destinations are verified. Keep the website on the last approved deployment while the next data release is incomplete. A correction or rollback should retain an explanation and point to the replacement version.

## Cost and operating boundaries

Continue with static website assets and small downloadable data subsets. Check provider limits and free-tier terms when configuring deployment or scheduled work; do not promise unlimited storage, build minutes or permanent zero cost.

Before enabling daily checks, set a source request budget, job timeout, bounded retries and artifact-retention limit. Fetch once per source when several observations share it, and build/deploy only when approved content changes. Keep bulk research material outside the public website. Monitor usage and pause or reduce optional collection before a free-tier limit is exceeded; any paid upgrade is a separate decision.

Publishing credentials belong in the platform's supported secret store, never in dataset files or public code. Collection failures must remain visible in the review log while the last approved public release continues to serve.

## Definition of done for v0.2

Version 0.2 is ready when all retained baseline observations have a recorded recheck result, every new public row has sufficient evidence and an inclusion basis, semantic changes and overlaps have been reviewed, package checks pass, and the hosted versions are verified as consistent. Missing diet, space, duration or inventory data remains explicitly unknown. Expansion should follow evidence quality rather than a fixed quantity target.
