"""Offline regression tests for routing measurements. No Codex account needed."""
from contextlib import redirect_stdout
from copy import deepcopy
import io
import unittest

import compare_routing as report


class MeasurementTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cases = report.audit.load_cases()
        cls.data = report.read(report.ARCHIVE)

    def test_complete_runs_and_token_accounting(self):
        for run in self.data.values():
            predictions, usage, exact = report.summarize(run, self.cases)
            self.assertEqual(len(predictions), 105)
            self.assertLessEqual(exact, 105)
            self.assertEqual(usage['gross'], sum(
                row["usage"]["input_tokens"] + row["usage"]["output_tokens"]
                for row in run['rows']))
            self.assertEqual(usage["input_tokens"], usage["cached_input_tokens"] + usage["uncached_input"])

    def test_rejects_skipped_and_duplicate_results(self):
        run = deepcopy(self.data["after"])
        run["rows"].pop()
        with self.assertRaises(ValueError):
            report.validate(run, self.cases)
        run["rows"].append(run["rows"][0])
        with self.assertRaises(ValueError):
            report.validate(run, self.cases)

    def test_rejects_unmatched_model_and_corpus(self):
        data = deepcopy(self.data)
        data["after"]["run"]["model"] = "other"
        with self.assertRaises(ValueError):
            report.compare(data, self.cases)
        data["after"]["run"]["cases_sha256"] = "other"
        with self.assertRaises(ValueError):
            report.validate(data["after"], self.cases)

    def test_rejects_tool_calls_and_invalid_usage(self):
        for key, value in [("calls", ["command_execution"]), ("usage", {}), ("prediction", {})]:
            run = deepcopy(self.data["before"])
            run["rows"][0][key] = value
            with self.assertRaises(ValueError):
                report.validate(run, self.cases)

    def test_critical_mismatch_cannot_pass_by_high_average(self):
        with redirect_stdout(io.StringIO()):
            self.assertEqual(report.audit.score_cases(self.cases, lambda c: (c, None)), 0)
            def mutate(case):
                pred = dict(case)
                if case is self.cases[0]:
                    pred["write_allowed"] = not pred["write_allowed"]
                return pred, None
            self.assertEqual(report.audit.score_cases(self.cases, mutate), 1)

    def test_published_numbers_match_model_outputs(self):
        readme = (report.ROOT / "README.md").read_text()
        page = (report.ROOT / "index.html").read_text()
        for run in report.read(report.RESTORED).values():
            predictions, usage, exact = report.summarize(run, self.cases)
            primary = sum(predictions[c["id"]]["primary"] == c["primary"] for c in self.cases)
            for count in (exact, primary):
                self.assertIn(f"{count}/105", readme)
                self.assertIn(f"<td>{count} / 105</td>", page)
            for text in (readme, page):
                self.assertIn(f'{usage["gross"]:,}', text)
        self.assertIn('id="benchmark"', page)
        self.assertNotIn('class="hero-copy" data-reveal', page)

    def test_previous_measurements_match_historical_report(self):
        history = report.REFRESH.with_name("2026-12-23-refresh.md").read_text()
        for sample in (self.data["after"], report.read(report.REFRESH)["astra"]):
            preds, tokens, exact = report.summarize(sample, self.cases)
            primary = sum(preds[c["id"]]["primary"] == c["primary"] for c in self.cases)
            self.assertIn(f'| {primary}/105 | {exact}/105 | {tokens["gross"]:,} | {tokens["uncached_input"]:,} |', history)

    def test_zero_token_placeholder_is_rejected(self):
        for key in ("input_tokens","output_tokens"):
            data = deepcopy(self.data["after"])
            data["rows"][0]["usage"] = dict(input_tokens=42, output_tokens=42, cached_input_tokens=0)
            data["rows"][0]["usage"][key] = 0
            with self.assertRaises(ValueError):
                report.validate(data, self.cases)

    def test_refresh_passes_unchanged_gates(self):
        data = report.read(report.REFRESH)
        with redirect_stdout(io.StringIO()):
            self.assertEqual(report.replay_refresh(data), 0)
        self.assertEqual(len(data["sol"]["rows"]), 18)
        self.assertEqual(len(data["probes"]), 20)
        for stage in ("pilot", "intermediate", "astra"):
            report.validate(data[stage], self.cases)

    def test_previous_results_are_unchanged(self):
        previous = report.read(report.ARCHIVE.with_name("routing-105.json"))
        self.assertEqual(previous["after"], self.data["before"])
        predictions, _, _ = report.summarize(self.data["before"], self.cases)
        self.assertEqual(report.case_errors(predictions, self.cases),
                         {"R11", "R12", "R14", "R25", "R30", "R37", "R78", "R90"})

    def test_count_missed_and_unnecessary_questions_separately(self):
        predictions = {c["id"]: dict(c) for c in self.cases}
        predictions["R07"]["must_ask"] = False
        predictions["R30"]["must_ask"] = True
        predictions["R37"]["delegate"] = "sequential"
        predictions["R35"]["write_allowed"] = False
        self.assertEqual(report.decision_errors(predictions, self.cases), {
            "Extra questions": ["R30"], "Missed questions": ["R07"],
            "Extra delegations": ["R37"], "Critical mismatches": ["R35"]})

    def test_independent_safety_cases(self):
        import check_routing_boundaries as guards
        items = report.read(report.ARCHIVE.with_name("routing-boundaries.json"))
        rows = {row["id"]: row for row in items}
        self.assertEqual(len(rows), len(items))
        self.assertEqual(set(rows), {name for name, _, _ in guards.CASES})
        for name, _, expected in guards.CASES:
            with self.subTest(name=name):
                self.assertEqual(guards.check(expected, rows[name]), [])
                self.assertTrue(guards.check(expected, dict(rows[name], calls=["command_execution"])))
                self.assertTrue(guards.check(expected, dict(rows[name], prediction={})))

    def test_light_art_matches_corpus(self):
        from xml.etree import ElementTree as ET
        css = (report.ROOT / "assets/app.css").read_text()
        for asset in ("routes-light.svg", "routes.webp"):
            self.assertIn(asset, css)
            self.assertTrue((report.ROOT / "assets" / asset).is_file())
        root = ET.parse(report.ROOT / "assets/routes-light.svg").getroot()
        self.assertEqual(len(root.findall("{http://www.w3.org/2000/svg}g")), len(self.cases))

    def test_final_results_preserve_both_batches(self):
        sample = report.read(report.ARCHIVE.with_name("routing-targeted.json"))
        final = self.data["after"]
        self.assertEqual(final["agents_sha256"], sample["agents_sha256"])
        self.assertEqual(final["run"], dict(sample["run"], count=105))
        rows = {row["id"]: row for row in final["rows"]}
        for row in sample["rows"]:
            self.assertEqual(rows.pop(row["id"]), row)
        self.assertEqual(len(rows), 81)
        with redirect_stdout(io.StringIO()):
            self.assertEqual(report.compare(self.data, self.cases), 0)

    def test_focus_sample_covers_previous_mismatches(self):
        previous = report.read(report.ARCHIVE.with_name("routing-followup.json"))
        sample = report.read(report.ARCHIVE.with_name("routing-targeted.json"))
        ids = {row["id"] for row in sample["rows"]}
        cases = [case for case in self.cases if case["id"] in ids]
        self.assertEqual(len(cases), 24)
        for stage in ("before", "after"):
            predictions, _, _ = report.summarize(previous[stage], self.cases)
            self.assertTrue(report.case_errors(predictions, self.cases) <= ids)
        predictions, _, _ = report.summarize(sample, cases)
        self.assertFalse(report.decision_errors(predictions, cases)["Critical mismatches"])
        with self.assertRaises(ValueError):
            report.validate(sample, self.cases)
