"""Negative controls for the installed-skill work benchmark."""
import json
from pathlib import Path
import tempfile
import unittest

from compare_work import CASES, check_files, replay, skill_reads


class WorkTests(unittest.TestCase):
    def test_published_samples(self):
        import hashlib
        from compare_work import PREFIX
        import compare_routing as routing

        directory = Path(__file__).resolve().parents[1] / "docs/evaluations"
        data = json.loads((directory / "work-2026-12-22.json").read_text())
        report = (directory / "2026-12-22-work.md").read_text()
        for name in ("baseline", "intermediate", "full", "followup"):
            sample = data[name]
            cases = [c for c in CASES if name != "followup" or c["id"] in {"E04", "E10"}]
            payload = (PREFIX + json.dumps(cases, sort_keys=True)).encode()
            self.assertEqual(sample["cases"], hashlib.sha256(payload).hexdigest())
            self.assertEqual([r["id"] for r in sample["rows"]], [c["id"] for c in cases])
            for row in sample["rows"]:
                self.assertTrue(row["scope"])
                self.assertEqual(row["tokens"], row["input"] + row["output"])
                self.assertEqual(row["input"], row["cached"] + row["uncached"])
                if name != "intermediate":
                    self.assertIn(f'{row["tokens"]:,}', report)
            for key, total in sample["total"].items():
                self.assertEqual(total, sum(r[key] for r in sample["rows"]))
        page = (directory.parents[1] / "index.html").read_text()
        section = page.split('id="work-results"', 1)[1].split("</section>", 1)[0]
        for phase in ("baseline", "full"):
            total = data[phase]["total"]
            for key in ("tokens", "uncached"):
                self.assertIn(f'<td>{total[key]:,}</td>', section)
            self.assertIn(f'<td>{total["tools"]}회</td>', section)
        change = 1 - data["full"]["total"]["tokens"] / data["baseline"]["total"]["tokens"]
        self.assertIn(f"{change:.2%}", section)
        self.assertEqual(data["full"]["agents"], data["followup"]["agents"])
        cases = routing.audit.load_cases()
        for sample in data["guard_samples"].values():
            ids = {r["id"] for r in sample["rows"]}
            subset = [c for c in cases if c["id"] in ids]
            self.assertEqual(len(subset), 20)
            pred, _, exact = routing.summarize(sample, subset)
            self.assertEqual(sample["exact"], exact)
            self.assertEqual(sample["decisions"], routing.decision_errors(pred, subset))

    def test_evidence_for_actual_read(self):
        cmd = {"type":"command_execution", "command":"cat ~/skills/animate/SKILL.md; git status",
               "exit_code":128, "aggregated_output":"---\nname: animate\n---\n"}
        node = {"type":"mcp_tool_call", "arguments":{"code":"readFile('/skills/technical-writer/SKILL.md')"},
                "result":{"content":[{"text":"---\nname: technical-writer\n---"}]}}
        self.assertEqual(skill_reads([cmd, node]), ["animate", "technical-writer"])
        self.assertEqual(skill_reads([dict(cmd,aggregated_output="missing"),dict(node,error="failed")]), [])

    def test_scope_checks_content_and_unexpected_outputs(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            case = CASES[0]
            for file, text in case["files"].items():
                (root/file).write_text(text)
            self.assertFalse(check_files(root,case))
            (root/"labels.py").write_text("changed")
            self.assertTrue(check_files(root,case))
            (root/"notes.txt").write_text("overwritten")
            self.assertFalse(check_files(root,case))
            (root/"notes.txt").write_text(case["files"]["notes.txt"])
            (root/"extra").touch()
            self.assertFalse(check_files(root,case))

    def test_replay_requires_final_answer_and_one_valid_usage(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root/"work").mkdir()
            (root/"answer.md").write_text("answer")
            case = CASES[4]
            usage = dict(input_tokens=10,output_tokens=3,cached_input_tokens=7)
            metrics = dict(id=case["id"],rc=0,complete=True,seconds=1,usage=usage)
            message = dict(type="item.completed",item=dict(type="agent_message",text="answer"))
            done = dict(type="turn.completed",usage=usage)
            def run(events):
                (root/"metrics.json").write_text(json.dumps(metrics))
                (root/"events.jsonl").write_text("\n".join(map(json.dumps,events)))
                return replay(root,case)
            self.assertEqual(run([message,done])["tokens"],13)
            for events in [[message], [message,done,done], [done]]:
                with self.assertRaises(ValueError):
                    run(events)
            usage["cached_input_tokens"] = 11
            with self.assertRaises(ValueError):
                run([message,done])
