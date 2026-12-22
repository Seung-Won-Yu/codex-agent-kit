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
        for stage in ("before", "after"):
            predictions, usage, exact = report.summarize(self.data[stage], self.cases)
            primary = sum(predictions[c["id"]]["primary"] == c["primary"] for c in self.cases)
            for count in (exact, primary):
                self.assertIn(f"{count}/105", readme)
                self.assertIn(f"<td>{count} / 105</td>", page)
            for text in (readme, page):
                self.assertIn(f'{usage["gross"]:,}', text)
        self.assertIn('id="benchmark"', page)
        self.assertNotIn('class="hero-copy" data-reveal', page)
