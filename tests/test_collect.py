import contextlib
import io
import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import collect as c

DAY = "2026-12-20"
ITEM = f"""<entry><channelId>{c.CHANNEL}</channelId><videoId>123456789ab</videoId>
<published>{DAY}T00:00:00Z</published><title>Private placeholder</title></entry>"""
ATOM = f"""<feed><author><uri>https://www.youtube.com/channel/{c.CHANNEL}</uri></author>{ITEM*2}</feed>"""


class FeedTests(unittest.TestCase):
    def test_video_identity_and_duplicates(self):
        _, items = c.parse("youtube", ATOM, DAY)
        self.assertEqual(items, [{"id": "123456789ab", "published": DAY}])
        for bad in (ATOM.replace(c.CHANNEL, "wrong", 1), ATOM.replace("123456789ab", "../../../"),
                    ATOM.replace(DAY, "2099-01-01"), "<!DOCTYPE feed>" + ATOM):
            with self.assertRaises(ValueError):
                c.parse("youtube", bad, DAY)

    def test_doi_and_mirror(self):
        records = [{"doi": doi, "firstPublicationDate": DAY}
                   for doi in ("10.1234/Paper.1", "10.1234/paper.1", "", "not a DOI")]
        body = json.dumps({"resultList": {"result": records}})
        self.assertEqual(c.parse("literature", body, DAY)[1],
                         [{"id": "10.1234/paper.1", "published": DAY}])

    def test_resources(self):
        url = "https://cms.vantara.in/uploads/report.pdf"
        body = "Vantara " * 50 + (url + " ") * 3 + "https://example.com/other.pdf"
        self.assertEqual(c.parse("resources", body, DAY)[1], [{"id": url, "published": None}])

    def test_failure_keeps_previous_success(self):
        def fixture(url):
            if url.endswith("robots.txt"):
                return "User-agent: *\nDisallow: /en/resources"
            if url == c.ENDPOINTS["youtube"]:
                return ATOM
            if url == c.ENDPOINTS["resources"]:
                self.fail("Disallowed page was fetched")
            raise OSError("offline")

        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):
            old = c.collect({}, DAY + "T01:00:00Z", fixture)
            self.assertNotIn("Private placeholder", json.dumps(old))
            offline = lambda url: (_ for _ in ()).throw(OSError("offline"))
            with self.assertRaises(RuntimeError):
                c.collect(old, DAY, offline)
            new = c.collect(old, DAY + "T02:00:00Z",
                            lambda url: "User-agent: *\nAllow: /" if url.endswith("robots.txt")
                            else ("Vantara " * 50 if url == c.ENDPOINTS["vantara"] else offline(url)))
        entry = new["sources"]["youtube"]
        self.assertEqual(entry["state"], "unavailable")
        self.assertEqual(entry["last_success"], old["checked_at"])
        self.assertEqual(entry["items"], old["sources"]["youtube"]["items"])
