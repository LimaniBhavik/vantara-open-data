"""Check the cross-file identities and evidence behind the public charts."""
import json
from datetime import date
from urllib.parse import urlsplit

ADDITIONS = {"annual_reports.csv", "species_year.csv", "rescues.csv", "transfers.csv", "care.csv"}


def require(ok, error):
    if not ok:
        raise ValueError(error)


def explorer(payload, old, records, index):
    for name in ("observations.csv", "sources.csv"):
        require(old[name] == payload[name], "Study data differ from the verified v0.2 files")
    tables = {name[:-4]: records(payload[name]) for name in sorted(ADDITIONS | {"observations.csv"})}
    ids = set()
    for key, rows in tables.items():
        if key == "observations":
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
    require(all(r["coverage"] == "partial" for r in counts if r["year"] == "2024-25"),
            "Do not present a reconciled GZRRC total for 2024-25")
    latest = [r for r in counts if r["year"] == "2024-25"]
    require(len(latest) == 856 and all(r["source_id"] == "CZA2025" and
                                      not r["locator"].endswith("row 468") for r in latest),
            "Check for duplicate national and facility rows")
    index(tables["rescues"], "subject")
    index(tables["care"], "species", "subject", "metric")
    index(tables["transfers"], "report_period", "scientific_name", "country_of_origin")
    require(all(t["animals"].isdigit() and t["country_of_origin"] for t in tables["transfers"]),
            "Invalid acquisition")
    require(all(bool(t["duration_days"]) == bool(t["duration_context"])
                and (not t["duration_days"] or t["duration_days"].isdigit()) for t in tables["rescues"]),
            "Duration needs evidence")
    require(all(t["value"] and t["context"] for t in tables["care"]), "Incomplete care evidence")
    return json.dumps(tables, ensure_ascii=False, separators=(",", ":")).encode("utf8")
