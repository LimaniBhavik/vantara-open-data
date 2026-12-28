"""Check the cross-file identities and evidence behind the public charts."""
import json
from datetime import date
from urllib.parse import urlsplit

ADDITIONS = {"annual_reports.csv", "species_year.csv", "rescues.csv", "transfers.csv", "care.csv"}


def require(ok, error):
    if not ok:
        raise ValueError(error)


def explorer(payload, old, records, index):
    for name in ("observations.csv", "sources.csv", "transfers.csv"):
        require(old[name] == payload[name], "Unexpected change to previously released observations or transfers")
    tables = {name[:-4]: records(payload[name]) for name in sorted(ADDITIONS | {"weekday_feeding.csv","feeding_matches.csv","feeding.csv","enclosures.csv","observations.csv", "country_labels.csv", "care_intervals.csv"})}
    ids = set()
    for key, rows in tables.items():
        if key in ("observations", "country_labels", "care_intervals"):
            continue
        require(rows, "Empty table " + key)
        field = "source_id" if key == "annual_reports" else "record_id"
        index(rows, field)
        for r in rows:
            require(r[field] and r[field] not in ids, "Invalid ID in " + key)
            ids.add(r[field])
            require(all(not v.lstrip().startswith(("=", "+", "-", "@")) for v in r.values()),
                    "Formula-like cell in " + key)
            if key != "species_year":
                url = urlsplit(r["source_url"])
                require(url.scheme == "https" and url.hostname and not url.username, "Invalid source URL")
                date.fromisoformat(r["checked_on"])
            if key != "annual_reports":
                require(r["species"] and r["locator"], "Missing subject or locator")
    reports = index(tables["annual_reports"], "source_id")
    counts = tables["species_year"]
    index(counts, "year", "series_id")
    index(counts, "source_id", "page", "locator")
    for r in counts:
        src = reports[r["source_id"]]
        require(r["year"] == src["year"] and r["coverage"] == src["coverage"]
                and r["page_type"] in ("printed", "PDF") and int(r["page"]) > 0
                and r["closing"].isdigit() and r["scientific_name"] and r["series_id"],
                "Invalid annual observation " + r["record_id"])
    checks = {"2020-21": (1, 68), "2021-22": (30, 1873),
              "2022-23": (135, 3889), "2023-24": (334, 10360)}
    require(set(r["year"] for r in counts) == checks.keys() | {"2024-25"}, "Missing or extra year")
    for fy, expected in checks.items():
        group = [int(r["closing"]) for r in counts if r["year"] == fy]
        require((len(group), sum(group)) == expected, "Closing figures disagree for " + fy)
    require(all(r["coverage"] == "reviewed_with_exclusion" for r in counts if r["year"] == "2024-25"),
            "Do not present a reconciled GZRRC total for 2024-25")
    latest = [r for r in counts if r["year"] == "2024-25"]
    require(len(latest) == 881 and all(r["source_id"] == "CZA2025" and
                                      not r["locator"].endswith("row 468") for r in latest),
            "Check for duplicate national and facility rows")
    serials = [int(r["locator"].split("row ")[1].split(",")[0]) for r in latest]
    require(set(serials) == set(range(1, 880)) - {468} and serials.count(540) == 3
            and serials.count(788) == 2, "Unexpected numbers or duplicated CZA serials")
    birds = [r for r in latest if ", Aves," in r["locator"]]
    recovered = [r for r in birds if r["page"] in {"343", "347"}]
    require(len(birds) == 213 and sum(int(r["closing"]) for r in birds) == 12916
            and len(recovered) == 25 and sum(int(r["closing"]) for r in recovered) == 1281
            and sum(int(r["closing"]) for r in latest) == 34355, "Inventory cross-check failed")
    prior = {r["record_id"]: r for r in records(old["species_year.csv"])}
    current = index(counts, "record_id")
    require(all(k in current and current[k]["closing"] == row["closing"] for k,row in prior.items()),
            "Previous record lost or changed count")
    require(reports["CZA2025"]["archive_url"].startswith("https://web.archive.org/"), "Missing archive")
    for group in ("care", "rescues"):
        require(tables[group][:len(records(old[group+".csv"]))] == records(old[group+".csv"]),
                "Unexpected change to earlier case evidence")
    index(tables["rescues"], "subject")
    index(tables["care"], "species", "subject", "metric")
    index(tables["transfers"], "report_period", "scientific_name", "country_of_origin")
    require(all(t["animals"].isdigit() and t["country_of_origin"] for t in tables["transfers"]),
            "Invalid acquisition")
    require(all(bool(t["duration_days"]) == bool(t["duration_context"])
                and (not t["duration_days"] or t["duration_days"].isdigit()) for t in tables["rescues"]),
            "Duration needs evidence")
    require(all(t["value"] and t["context"] for t in tables["care"]), "Incomplete care evidence")
    labels = index(tables["country_labels"], "country")
    index(tables["country_labels"], "iso3")
    countries = {r["country_of_origin"] for r in tables["transfers"]}
    countries.update(r[k] for r in tables["rescues"] for k in ("rescue_country", "return_country", "transfer_from") if r[k])
    require(set(labels) == countries and all(-180 <= float(r["longitude"]) <= 180 and
            -63 <= float(r["latitude"]) <= 87 and r["source_url"].startswith("https://raw.githubusercontent.com/nvkelso/")
            for r in labels.values()), "Missing or invalid map point")
    cases = index(tables["rescues"], "record_id")
    require(len(cases) == 35 and not any(r["duration_days"] for r in cases.values()),
            "No verified exact rehabilitation days in this release")
    evidence = {**index(tables["care"], "record_id"), **index(tables["observations"], "observation_id")}
    index(tables["feeding"],"species","subject")
    index(tables["enclosures"],"species","subject","space_type")
    for r in tables["enclosures"]:
        require(0 < int(r["area_low_sqft"]) <= int(r["area_high_sqft"]), "Invalid floor area")
    for table in ("feeding", "enclosures", "care_intervals", "country_labels"):
        prior = records(old[table+".csv"])
        # The published transition paragraph gives a separate frequency for each food group.
        if table == "feeding":
            for row in prior:
                if row["record_id"] == "FEED120":
                    row.update(frequency="From week eight, fruit and vegetables three times daily, boiled chicken and eggs once daily (CARE011)",
                               checked_on="2026-12-28")
                if row["record_id"] == "FEED117":
                    row.update(context="Rewards were weighed as part of the diet, sometimes with extra meat. Habituation pieces measured about 2 × 2 cm. See CARE104 and RES035. This is not a daily ration.",
                               source_url="https://cms.vantara.in/uploads/Positive_Reinforcement_Training_Improves_Behaviour_and_Welfare_of_Captive_Indian_Leopards_Panthera_pardus_fusca_6d4281c414.pdf#page=5",
                               locator="PDF p. 5, Creating training conditions, opening paragraph and paragraph on weighed rewards", checked_on="2026-12-28")
        require(tables[table][:len(prior)] == prior, "Prior evidence changed")
    require(len(tables["feeding"]) == 126 and len(tables["enclosures"]) == 71, "Incomplete care tables")
    for r in tables["feeding"]:
        if r["prior_record_id"]:
            prior = evidence[r["prior_record_id"]]
            require(prior["source_url"] == r["source_url"] and prior["metric"] == "reported_foods", "Broken feeding link")
    by_feed = index(tables["feeding"],"record_id")
    matches = index(tables["feeding_matches"],"species","subject")
    require(len(matches)==16, "Missing annual feeding matches")
    for r in matches.values():
        parent = by_feed[r["feeding_id"]]
        require(parent["species"]==r["species"] and parent["source_url"] != r["source_url"]
                and not any((f["species"],f["subject"])==(r["species"],r["subject"]) for f in by_feed.values()),
                "Duplicate or mismatched annual feeding evidence")
    week = index(tables["weekday_feeding"],"feeding_id","weekday")
    require(len(week)==40, "Missing weekday entries")
    for r in week.values():
        parent = by_feed[r["feeding_id"]]
        require(r["species"]==parent["species"] and r["source_url"]==parent["source_url"]
                and (r["component"]=="fast") == (not r["food"] and not r["portion"]),
                "Incorrect feeding rotation")
    periods = index(tables["care_intervals"], "record_id")
    require(len(periods) == 29 and len(tables["care"]) == 104, "Missing care evidence")
    for key, row in periods.items():
        parent = evidence[key]
        require(row["source_url"] == parent["source_url"] and
                row["locator"] == parent.get("locator", parent.get("source_locator")) and
                row["amount"] == (parent["value"] if parent["value"].isdigit() else "") and
                (row["unit"] == parent["unit"] or key == "CARE067") and
                (not row["rescue_id"] or row["rescue_id"] in cases), "Invalid time reference " + key)
    stays = {(r["rescue_id"],r["amount"],r["precision"],r["unit"]) for r in periods.values()
             if r["time_type"] == "reported_stay"}
    require(stays == {("RES009","13","approximate","months"),("RES001","19","approximate","months")},
            "Keep rounded stays separate from clinical milestones")
    return json.dumps(tables, ensure_ascii=False, separators=(",", ":")).encode("utf8")
