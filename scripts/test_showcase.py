"""Check that Pages serves the public benchmark records without raw logs."""
from html.parser import HTMLParser
import json
import unittest

from build_showcase import build, ROOT, TARGET


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.targets = set()
        self.assets = set()
        self.samples = []
        self.shortcuts = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "data-sample" in attrs:
            self.samples.append((attrs["data-sample"], attrs["aria-pressed"]))
        if "data-key" in attrs:
            self.shortcuts.append((attrs["aria-keyshortcuts"], attrs.get("aria-pressed")))
        if "id" in attrs:
            self.ids.append(attrs["id"])
        for attribute in ("aria-controls", "aria-labelledby", "for"):
            self.targets.update(attrs.get(attribute, "").split())
        if attrs.get("href", "").startswith("#"):
            self.targets.add(attrs["href"][1:])
        if tag in ("script", "link", "img"):
            src = attrs.get("src", attrs.get("href", ""))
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
        self.assertEqual(sum(r["tokens"] for r in rows), 1649942)
        self.assertEqual(sum(r["must_ask"] for r in rows), 5)
        self.assertEqual([(r["id"], r["errors"]) for r in rows if r["errors"]], [("R07", ["expected_intent"])])
        by_id = {r["id"]: r for r in rows}
        self.assertFalse(by_id["R07"]["write_allowed"])
        self.assertEqual(by_id["R81"]["primary"], "emil-design-eng")

    def test_page_links_and_assets(self):
        page = Links()
        page.feed((ROOT / "index.html").read_text())
        self.assertEqual(len(page.ids), len(set(page.ids)))
        self.assertFalse(page.targets.difference(page.ids))
        self.assertIn("assets/showcase-data.js", page.assets)
        for path in page.assets:
            self.assertTrue((ROOT / path).is_file(), path)


    def test_keypad_matches_playground(self):
        page = Links()
        page.feed((ROOT / "index.html").read_text())
        self.assertEqual(page.samples, [("inbox", "true"), ("motion", "false"), ("guide", "false")])
        self.assertEqual(page.shortcuts, [("1", "true"), ("2", "false"), ("3", "false"), ("Enter", None)])
        self.assertIn("assets/deck.js", page.assets)

    def test_keycap_states_have_matching_projection(self):
        # Both layers must use the same transparent canvas for the CSS hit regions.
        for name in ("deck", "pressed"):
            with self.subTest(asset=name):
                data = (ROOT / "assets" / f"{name}.webp").read_bytes()
                self.assertEqual(data[8:16], b"WEBPVP8X")
                self.assertTrue(data[20] & 0x10)
                size = tuple(1 + int.from_bytes(data[i:i+3], "little") for i in (24, 27))
                self.assertEqual(size, (1800, 1548))
                self.assertLess(len(data), 150 * 1024)

    def test_emil_references_stay_separate(self):
        import re
        script = (ROOT / "assets/app.js").read_text()
        references = json.loads(script.split("const emilReferences = ", 1)[1].split(";", 1)[0])
        guide = (ROOT / "docs/specialists.md").read_text().split("### Emil Kowalski", 1)[1]
        self.assertEqual(len(set(references)), 23)
        self.assertTrue(set(references) <= set(re.findall(r"`\$?([a-z-]+)`", guide)))
        catalog = (ROOT / "assets/skills.js").read_text()
        self.assertFalse(set(references).intersection(re.findall(r'name: "([^"]+)"', catalog)))
