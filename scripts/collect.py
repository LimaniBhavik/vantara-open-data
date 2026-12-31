"""One daily pass over public metadata, entirely separate from the reviewed data."""
import argparse
import hashlib
import json
import re
import sys
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from html import unescape
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlparse
from urllib.request import HTTPRedirectHandler, Request, build_opener
from urllib.robotparser import RobotFileParser

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "monitor/latest.json"
CHANNEL = "UCXOi5ukeGRUnXeQSV9H03Ww"
AGENT = "VantaraOpenData/0.2 (+https://github.com/LimaniBhavik/vantara-open-data)"
ENDPOINTS = {
    "vantara": "https://vantara.in/en",
    "resources": "https://vantara.in/en/resources",
    "gzrrc": "https://www.gzrrc.in/",
    "youtube": "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL,
    "literature": ("https://www.ebi.ac.uk/europepmc/webservices/rest/search?"
                   "query=AFF%3A%22Greens%20Zoological%22&sort=FIRST_PDATE_D%20desc&format=json&pageSize=25"),
}
DOI = re.compile(r"10\.\d{4,9}/[a-z0-9._()/:-]{1,130}", re.I)
VIDEO = re.compile(r"[a-zA-Z0-9_-]{11}")
PDF = re.compile(r"https://cms\.vantara\.in/uploads/[a-zA-Z0-9_-]{3,200}\.pdf")
LIMIT = 2_000_000


class SameSite(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        dest = urlparse(newurl)
        if dest.scheme != "https" or dest.netloc != urlparse(req.full_url).netloc:
            raise ValueError("Unexpected redirect")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch(url):
    opener = build_opener(SameSite())
    for attempt in range(2):
        try:
            request = Request(url, headers={"User-Agent": AGENT, "Accept-Encoding": "identity"})
            with opener.open(request, timeout=15) as response:
                raw = response.read(LIMIT + 1)
                if response.status != 200 or not raw or len(raw) > LIMIT:
                    raise ValueError("Unexpected response size or status")
                return raw.decode("utf-8-sig")
        except HTTPError as err:
            if err.code not in (500, 502, 503, 504) or attempt:
                raise
        except OSError:
            if attempt:
                raise
        time.sleep(2)


def robots(host, get):
    url = "https://" + host + "/robots.txt"
    rules = RobotFileParser(url)
    try:
        body = get(url)
        if "<html" in body.lower():
            raise ValueError("Invalid robots response")
        rules.parse(body.splitlines())
    except HTTPError as exc:
        if exc.code != 404:
            raise
        rules.parse([])
    return rules


def date_only(value, today):
    day = datetime.fromisoformat(value.replace("Z", "+00:00")).date().isoformat()
    if day > today or day < "2000-01-01":
        raise ValueError("Invalid publication date")
    return day


def parse(kind, body, today):
    """Keep only identifiers and dates. A content change is a review signal."""
    items = {}
    extra = ""
    if kind == "youtube":
        if "<!DOCTYPE" in body.upper() or "<!ENTITY" in body.upper():
            raise ValueError("Bad feed")
        root = ET.fromstring(body)
        if root.findtext("{*}author/{*}uri") != "https://www.youtube.com/channel/" + CHANNEL:
            raise ValueError("Wrong channel")
        for entry in root.findall("{*}entry"):
            key = entry.findtext("{*}videoId", "")
            if not VIDEO.fullmatch(key) or entry.findtext("{*}channelId") != CHANNEL:
                raise ValueError("Invalid channel entry")
            items[key] = date_only(entry.findtext("{*}published"), today)
    elif kind == "literature":
        # A PMC mirror and a PubMed entry can refer to one paper. Keep only DOI keys.
        for record in json.loads(body)["resultList"]["result"]:
            doi = (record.get("doi") or "").strip().lower()
            when = record.get("firstPublicationDate", "")
            if DOI.fullmatch(doi) and when and when <= today:
                items[doi] = min(items.get(doi, when), date_only(when, today))
    else:
        plain = re.sub(r"<(script|style|svg)\b[^>]*>.*?</\1>", " ", body, flags=re.I | re.S)
        extra = " ".join(unescape(re.sub("<[^>]*>", " ", plain)).lower().split())
        if len(extra) < 220 or ("gzrrc" if kind == "gzrrc" else "vantara") not in extra:
            raise ValueError("Missing expected site identity")
        if kind == "resources":
            for link in PDF.findall(unescape(body)):
                if "privacy" not in link.lower():
                    items[link] = None
    if not items and kind in ("resources", "youtube", "literature"):
        raise ValueError("No usable entries")
    ordered = sorted(items, key=lambda key: (items[key] or "", key), reverse=True)[:30]
    links = [{"id": key, "published": items[key]} for key in ordered]
    digest = hashlib.sha256((extra + json.dumps(links, sort_keys=True)).encode()).hexdigest()
    return digest, links


def collect(old, now, get=fetch):
    previous = old.get("sources", {})
    result = {"schema": 1, "checked_at": now, "sources": {}}
    policies = {}
    for name, url in ENDPOINTS.items():
        prior = previous.get(name, {})
        try:
            if name in ("resources", "vantara", "gzrrc"):
                host = urlparse(url).netloc
                if host not in policies:
                    policies[host] = None
                    policies[host] = robots(host, get)
                if not policies[host] or not policies[host].can_fetch(AGENT, url):
                    raise ValueError("Policy unavailable or disallows retrieval")
            fingerprint, links = parse(name, get(url), now[:10])
            changed = prior.get("digest") != fingerprint
            before = {row["id"]: row for row in prior.get("items", [])}
            for link in links:
                link["first_seen"] = before.get(link["id"], {}).get("first_seen", now[:10])
            data = {"state": "ok", "last_success": now, "digest": fingerprint,
                    "last_change": now if changed and prior.get("digest") else prior.get("last_change"),
                    "items": links}
        except (OSError, ValueError, TypeError, KeyError, AttributeError, ET.ParseError) as exc:
            print(name, "unavailable", type(exc).__name__, getattr(exc, "code", ""), file=sys.stderr)
            data = {**prior, "state": "unavailable"}
            data.setdefault("items", [])
        result["sources"][name] = data
        print(name, data["state"], len(data["items"]))
    if all(source["state"] != "ok" for source in result["sources"].values()):
        raise RuntimeError("All feeds failed. Keeping the last successful snapshot.")
    return result


def conservation_check(records, now, get=fetch):
    # Check a small rotating batch without changing the reviewed reference files.
    keys = sorted(k for k,r in records.items() if r.get('code') in ('CR','EN','VU'))
    if not keys:
        return []
    start = datetime.fromisoformat(now[:10]).toordinal()*5
    results = []
    for i in range(min(5,len(keys))):
        key = keys[(start+i) % len(keys)]
        row = records[key]
        result = {'id':key, 'state':'unavailable'}
        try:
            ref = json.loads(get('https://api.gbif.org/v1/species/'+row['key']+'/iucnRedListCategory'))
            if (isinstance(ref,dict) and ref.get('taxonomicStatus')=='ACCEPTED'
                    and str(ref.get('scientificName','')).startswith(row['name']+' ')
                    and ref.get('code') in ('LC','NT','VU','EN','CR','EW','EX','DD','NE')):
                result.update(state='matched' if ref['code']==row['code'] else 'review',code=ref['code'])
        except (OSError, ValueError):
            pass
        results.append(result)
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=TARGET)
    path = parser.parse_args().output
    prior = json.loads(path.read_text(encoding="utf8")) if path.exists() else {}
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    snapshot = collect(prior, now)
    records = json.loads((ROOT/'site/records33.json').read_text())
    snapshot['conservation'] = conservation_check(records,now)
    content = (json.dumps(snapshot, indent=2, sort_keys=True) + "\n").encode()
    if len(content) > 65536:
        raise ValueError("Snapshot too large")
    temp = path.with_suffix(".json.tmp")
    temp.write_bytes(content)
    temp.replace(path)


if __name__ == "__main__":
    main()
