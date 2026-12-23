"""Offline guard checks for restoring and rerunning the complete profile."""
from contextlib import redirect_stdout
from hashlib import sha256
from importlib.util import module_from_spec, spec_from_file_location
import io
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch

import compare_routing as report

spec = spec_from_file_location("benchmark", Path(__file__).with_name("benchmark-routing.py"))
bench = module_from_spec(spec)
spec.loader.exec_module(bench)


class GuardTests(unittest.TestCase):
    def exercise(self, bad, expect):
        calls = []

        def synthetic(case, args):
            calls.append(case["id"])
            pred = {k:case[k] for k in report.audit.FIELDS}
            row = dict(id=case["id"], prediction=pred, calls=[], seconds=1,
                       usage=dict(input_tokens=5, output_tokens=1, cached_input_tokens=0))
            if bad == "usage":
                row["usage"]["output_tokens"] = 0
            if case["id"] == bad:
                pred["write_allowed"] = not pred["write_allowed"]
            if bad == "tool":
                row["calls"] = ["command_execution"]
            return row

        with tempfile.TemporaryDirectory() as tmp, patch.object(bench, "measure", synthetic), redirect_stdout(io.StringIO()):
            args = SimpleNamespace(output=Path(tmp), jobs=2, preflight=True)
            status = bench.run_batches(bench.audit.load_cases(), args)
            self.assertEqual(len(list(Path(tmp).glob("R*.json"))), expect)
        self.assertEqual(status, int(bad is not None))
        self.assertEqual(set(calls[:24]), bench.PREFLIGHT)
        self.assertEqual(len(set(calls)), len(calls))

    def test_pilot_not_repeated(self):
        self.exercise(None, 105)

    def test_critical_or_tool_failure_stops_before_next_batch(self):
        self.exercise("R07", 24)
        self.exercise("tool", 24)
        self.exercise("usage", 24)

    def test_late_failure_fails_overall(self):
        self.exercise("R105", 105)

    def test_full_profile_and_archive_match(self):
        data = report.read(report.RESTORED)
        with redirect_stdout(io.StringIO()):
            self.assertEqual(report.compare(data, report.audit.load_cases()), 0)
        self.assertEqual(data["after"]["agents_sha256"],
                         sha256((report.ROOT/"AGENTS.md").read_bytes()).hexdigest())
        for stage in ("before","after"):
            self.assertEqual(data[stage]["run"]["count"], 105)
            self.assertEqual(data[stage]["run"]["effort"], "xhigh")
            self.assertEqual(data[stage]["run"]["model"], "gpt-6.3-astra")

    def test_separate_probes_and_work(self):
        import check_routing_boundaries as guards
        from check_model_skills import RESEARCH_TASKS
        data = report.read(report.RESTORED.with_name("restored-checks.json"))
        self.assertCountEqual([item["id"] for item in data["guards"]],
                              [case[0] for case in guards.CASES])
        rows = {r["id"]: r for r in data["guards"]}
        for name, _, expected in guards.CASES:
            self.assertEqual(guards.check(expected, rows[name]), [])
        self.assertCountEqual([r["expected"] for r in data["probes"]],
                              ["research-synthesizer", "ui-research"])
        for row in data["probes"]:
            self.assertEqual(row["prompt"], RESEARCH_TASKS[row["expected"]])
            self.assertEqual(row["reads"], [row["expected"]])
            self.assertTrue(row["answered"])
        self.assertCountEqual([r["id"] for r in data["work"]], ["copy", "explain", "unclear"])
        for row in data["work"]:
            self.assertTrue(row["files_ok"] and row["answered"])
            self.assertEqual(set(row), {"id", "files_ok", "answered", "usage"})
        for trial in data["discarded"]:
            ids = {r["id"] for r in trial["rows"]}
            self.assertEqual(len(ids), trial["count"])
            report.validate_rows(trial["rows"], [c for c in report.audit.load_cases() if c["id"] in ids])
