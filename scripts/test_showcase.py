"""Check that Pages serves the public benchmark records without raw logs."""
from hashlib import sha256
from html.parser import HTMLParser
import json
import re
import sqlite3

import compare_routing as report
import unittest

from build_showcase import build, ROOT, TARGET


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.targets = set()
        self.assets = set()
        self.classes = set()
        self.shortcuts = []
        self.frames = []
        self.printer = {}
        self.controls = {key: [] for key in ("data-key", "data-story", "data-sample", "data-step", "data-demo", "data-domain", "data-pilot", "data-place")}

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in self.controls:
            if key in attrs:
                self.controls[key].append(attrs[key])
        self.classes.update(attrs.get("class", "").split())
        if "aria-keyshortcuts" in attrs:
            self.shortcuts.append((attrs["aria-keyshortcuts"], attrs.get("aria-pressed")))
        if "id" in attrs:
            self.ids.append(attrs["id"])
        for attribute in ("aria-controls", "aria-labelledby", "for"):
            self.targets.update(attrs.get(attribute, "").split())
        if attrs.get("href", "").startswith("#"):
            self.targets.add(attrs["href"][1:])
        if tag == "iframe":
            self.frames.append(attrs)
        if tag in ("script", "link", "img", "iframe"):
            src = attrs.get("src", attrs.get("href", ""))
            if src == "assets/printer.webp":
                self.printer[tag] = attrs
            if src and not src.startswith("https://"):
                self.assets.add(src.split("?")[0])


class ShowcaseTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = TARGET.read_text(encoding="utf-8")
        cls.data = json.loads(cls.source.split(" = ", 1)[1].rstrip(";\n"))

    def test_generated_data_is_current(self):
        self.assertEqual(self.source, build())
        self.assertNotIn("/Users/", self.source)
        self.assertNotIn("session_id", self.source)

    def test_chart_totals_exclude_followups(self):
        tasks = self.data["tasks"]
        self.assertEqual([t["id"] for t in tasks], [f"E{i:02d}" for i in range(1, 11)])
        for key, totals in (("tokens", [901933, 811923]), ("uncached", [125463, 135638]), ("tools", [41, 37])):
            self.assertEqual([sum(t[key][i] for t in tasks) for i in range(2)], totals)
        self.assertEqual(sum(t["tokens"][0] > t["tokens"][1] for t in tasks), 6)

    def test_route_map_matches_archive(self):
        rows = self.data["routes"]
        self.assertEqual(len({r["id"] for r in rows}), 105)
        cases = report.audit.load_cases()
        archive = report.read(report.RESTORED)
        preds, tokens, exact = report.summarize(archive["after"], cases)
        old, previous, _ = report.summarize(archive["before"], cases)
        self.assertEqual(sum(r["baseline"]["total"] for r in rows), previous["gross"])
        for name, totals in [("baseline", previous), ("current", tokens)]:
            self.assertEqual(sum(r[name]["uncached"] for r in rows), totals["uncached_input"])
            self.assertEqual(sum(r[name]["output"] for r in rows), totals["output_tokens"])
        self.assertEqual(sum(r["tokens"] for r in rows), tokens["gross"])
        self.assertEqual(sum(not r["errors"] for r in rows), exact)
        for row, case in zip(rows, cases):
            self.assertEqual(row["id"], case["id"])
            errors = {k:case[k] for k in report.audit.FIELDS if preds[row["id"]][k] != case[k]}
            self.assertEqual(row["current"]["total"],row["tokens"])
            self.assertEqual(row["previousErrors"],{k:old[row["id"]][k] for k in report.audit.FIELDS if old[row["id"]][k] != case[k]})
            self.assertEqual(row["errors"], list(errors))
            self.assertEqual(row["expected"], errors)
        by_id = {r["id"]: r for r in rows}
        self.assertFalse(by_id["R07"]["write_allowed"])
        self.assertEqual(by_id["R81"]["primary"], "emil-design-eng")

    def test_probe_coverage(self):
        manifest = json.loads((ROOT / "scripts/specialists.lock.json").read_text())
        groups = [manifest[s]["group"] for s in self.data["probes"] if s in manifest and "group" in manifest[s]]
        self.assertCountEqual(groups, ["design","games","frontend","backend","database","analysis"])
        for name, sample in self.data["probes"].items():
            for profile in ("astra","sol"):
                self.assertGreater(sample[profile]["tokens"], 0)
                self.assertEqual(sample[profile]["reads"], [name])

    def test_all_model_requests_have_a_catalog_entry(self):
        import re
        page = Links()
        page.feed((ROOT / "index.html").read_text())
        names = re.findall(r'name: "([^"]+)"', (ROOT / "assets/skills.js").read_text())
        self.assertEqual(len(self.data["probes"]), 10)
        self.assertEqual(sum(name in self.data["probes"] for name in names), 10)
        self.assertTrue(set(self.data["probes"]) <= set(names))
        self.assertTrue({"prev-probe", "next-probe", "probe-position",
                         "prev-slip", "next-slip", "slip-position", "swap-disk"} <= set(page.ids))
        self.assertTrue({"assets/card-file.webp", "assets/kit-full.webp",
                         "assets/kit-base.webp", "assets/folio.css"} <= page.assets)

    def test_order_index_on_synthetic_data(self):
        report = json.loads((ROOT / "docs/evaluations/refresh-2026-12-23.json").read_text())
        sql = "CREATE INDEX idx_orders_feed ON orders (customer_id, created_at DESC, id DESC);"
        self.assertEqual([r["sql"] for r in report["database"]["rows"]], [sql, sql])
        db = sqlite3.connect(":memory:")
        self.addCleanup(db.close)
        db.execute("CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER, created_at INTEGER)")
        db.executemany("INSERT INTO orders VALUES(?,?,?)", ((i, i % 97, i // 200) for i in range(50000)))
        query = "SELECT id FROM orders WHERE customer_id=? ORDER BY created_at DESC, id DESC LIMIT 20"
        def plan():
            return " ".join(row[-1] for row in db.execute("EXPLAIN QUERY PLAN " + query, (42,)))
        def results():
            return [db.execute(query, (i,)).fetchall() for i in (0, 42, 96, 97)]
        self.assertIn("SCAN orders", plan())
        self.assertIn("TEMP B-TREE", plan())
        original = results()
        db.execute(sql)
        self.assertEqual(results(), original)
        self.assertIn("SEARCH orders USING COVERING INDEX idx_orders_feed", plan())
        self.assertNotIn("TEMP B-TREE", plan())

    def test_page_links_and_assets(self):
        page = Links()
        page.feed((ROOT / "index.html").read_text())
        self.assertEqual(len(page.ids), len(set(page.ids)))
        self.assertFalse(page.targets.difference(page.ids))
        self.assertTrue({"assets/showcase-data.js", "assets/fullstack.js", "assets/fullstack.css"} <= page.assets)
        for path in page.assets:
            self.assertTrue((ROOT / path).is_file(), path)


    def test_responsive_printer_preload_matches_hero(self):
        page = Links()
        page.feed((ROOT / "index.html").read_text())
        preload, hero = page.printer["link"], page.printer["img"]
        self.assertEqual(preload["rel"], "preload")
        self.assertEqual(preload["as"], "image")
        for resource in (preload, hero):
            self.assertEqual(resource["fetchpriority"], "high")
        self.assertEqual(preload["imagesrcset"], hero["srcset"])
        self.assertEqual(preload["imagesizes"], hero["sizes"])
        widths = {}
        for candidate in hero["srcset"].split(","):
            path, width = candidate.split()
            self.assertRegex(width, r"^\d+w$")
            widths[int(width[:-1])] = (ROOT / path).stat().st_size
        self.assertIn(1720, widths)
        self.assertLessEqual(min(widths), 640)
        self.assertLess(widths[min(widths)], widths[1720] / 3)

    def test_printer_tasks_and_passes(self):
        page = Links()
        page.feed((ROOT / "index.html").read_text())
        jobs = page.controls["data-key"]
        self.assertEqual(jobs, ["festival", "inbox", "layout"])
        script = (ROOT / "assets/compare.js").read_text()
        titles = script.split("const titles = {", 1)[1].split("}", 1)[0]
        cases = re.findall(r'([a-z]+):"', titles)
        self.assertCountEqual(cases, jobs + ["review"])
        self.assertTrue({"ticket-bed", "ticket-sheet", "print-steps", "probe-roll", "print-run"} <= page.classes)
        self.assertTrue({"crew-0", "crew-1", "crew-2"} <= set(page.ids))
        self.assertTrue({"assets/scroll.css", "assets/scroll.js"} <= page.assets)
        self.assertEqual(page.controls["data-place"], ["0", "1", "2"])
        self.assertTrue({"draw-call", "draw-name", "ticket", "job-status"} <= set(page.ids))
        self.assertTrue({"assets/bamseom.svg", "assets/explore.webp", "assets/review.webp", "assets/verify.webp"} <= page.assets)

    def test_comparison_and_playground_shortcuts(self):
        page = Links()
        page.feed((ROOT / "index.html").read_text())
        for tab in ("data-story", "data-sample", "data-step", "data-demo", "data-domain", "data-pilot"):
            self.assertEqual(page.controls[tab], [], tab)
        self.assertTrue({"inbox", "press-demo", "samples"} <= set(page.ids))
        self.assertIn("guide-panel", page.classes)
        self.assertEqual(page.shortcuts, [("Enter", None)])
        self.assertIn('sheet.setAttribute("aria-keyshortcuts",i+1)', (ROOT / "assets/compare.js").read_text())
        self.assertIn("assets/flight.js", page.assets)
        self.assertIn("assets/flight.css", page.assets)

    def test_crew_missions_use_archived_routes(self):
        script = (ROOT / "assets/flight.js").read_text()
        missions = json.loads(script.split("const missions = ", 1)[1].split(";", 1)[0])
        ids = [case for _, case in missions]
        self.assertEqual(ids, ["R11", "R26", "R25"])
        self.assertTrue(set(ids) <= {r["id"] for r in self.data["routes"]})
        self.assertIn('href="?case=R11#routing"', (ROOT / "index.html").read_text())

    def test_comparison_uses_isolated_originals(self):
        page = Links()
        page.feed((ROOT / "index.html").read_text())
        self.assertTrue({"assets/compare.js", "assets/compare.css"} <= page.assets)
        self.assertTrue({"bench", "again", "ticket", "start-tour", "test-both", "replay-log", "device-size", "add-row", "panel-width", "test-brief"} <= set(page.ids))
        self.assertEqual(len(page.frames), 2)
        self.assertTrue({"assets/printer.webp", "assets/studio.css", "assets/printer.js"} <= page.assets)
        self.assertTrue({"walkthrough","tour-title","tour-copy-button","role-example"} <= set(page.ids))
        for frame in page.frames:
            self.assertEqual(frame["sandbox"], "allow-scripts")
            self.assertEqual(frame["loading"], "lazy")
            self.assertTrue(frame["title"])
        for name in ("festival", "inbox", "layout"):
            for side in (("before", "draft", "after") if name == "festival" else ("before", "after")):
                source = (ROOT / "assets/cases" / f"{name}-{side}.html").read_text()
                self.assertIn('charset="utf-8"', source.lower())
                self.assertNotIn("/Users/", source)
                self.assertNotIn("session_id", source)
                self.assertNotRegex(source, r'(?i)(?:src|href)=["\x27]https?://|fetch\s*\(|XMLHttpRequest|document\.cookie')
        self.assertNotIn("assets/studio.js", page.assets)

    def test_festival_sources_match_experiment(self):
        report = (ROOT / "docs/evaluations/2026-12-22-festival.md").read_text()
        for stage in ("before", "draft", "after"):
            path = ROOT / "assets/cases" / f"festival-{stage}.html"
            digest = sha256(path.read_bytes()).hexdigest()
            self.assertIn(f"| {path.name} | `{digest}` |", report)

    def test_comparison_evidence(self):
        folder = ROOT / "assets/cases"
        old = (folder / "layout-before.html").read_text()
        new = (folder / "layout-after.html").read_text()
        self.assertIn(".panel{width:480px;", old)
        self.assertIn(".panel{width:100%;max-width:480px;", new)
        for side in ("before","after"):
            app = (folder / f"inbox-{side}.html").read_text()
            self.assertEqual(app.count('<li data-status='), 3)
            self.assertEqual(app.count('<li data-status="open">'), 2)
            self.assertEqual(app.count("</ul>"), 1)
            self.assertEqual("matches.length" in app, side=="after")
            fest = (folder / f"festival-{side}.html").read_text()
            for name in ("잔상","파동","모래별","윤슬","오후네시","한낮"):
                self.assertIn(name, fest)

    def test_emil_references_in_full_profile(self):
        import re
        catalog = (ROOT / "assets/skills.js").read_text()
        references = re.findall(r'name: "([^"]+)",\s+scope: "extra",\s+category: "Emil', catalog)
        guide = (ROOT / "docs/specialists.md").read_text().split("### Emil Kowalski", 1)[1]
        self.assertEqual(len(set(references)), 23)
        self.assertTrue(set(references) <= set(re.findall(r"`\$?([a-z-]+)`", guide)))
        catalog = (ROOT / "assets/skills.js").read_text()
        self.assertTrue(set(references).issubset(re.findall(r'name: "([^"]+)"', catalog)))
