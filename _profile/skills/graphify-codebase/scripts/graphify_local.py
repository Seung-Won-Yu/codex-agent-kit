#!/usr/bin/env python3
"""Bounded local-AST Graphify commands; generated files stay outside the repo."""

import argparse
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile


VERSION = "0.9.102"
RUNTIME = Path(os.environ.get("CODEX_HOME", Path.home() / ".codex")) / "tools" / "kit" / "bin" / "graphify"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    for name in ("build", "query", "path", "affected", "status"):
        command = commands.add_parser(name)
        command.add_argument("root", type=Path)
        if name == "query":
            command.add_argument("question")
        elif name == "path":
            command.add_argument("source")
            command.add_argument("target")
        elif name == "affected":
            command.add_argument("symbol")
    args = parser.parse_args()
    root = args.root.expanduser().resolve()
    if not root.is_dir():
        parser.error("root must be an existing source directory")
    key = hashlib.sha256(os.fsencode(root)).hexdigest()[:24]
    cache = Path(tempfile.gettempdir()) / "codex-graphify" / key
    if root == cache or root in cache.parents:
        parser.error("choose a narrower source root; cache must be outside it")
    graph = cache / "graph.json"
    metadata = cache / "local-build.json"
    if args.command == "status":
        print(json.dumps({"root": str(root), "cache": str(cache),
                          "graph_exists": graph.is_file(),
                          "build": json.loads(metadata.read_text()) if metadata.is_file() else None},
                         ensure_ascii=False, indent=2))
        return 0
    if not RUNTIME.is_file():
        parser.error("pinned Graphify runtime is missing: " + str(RUNTIME))
    if args.command != "build" and not graph.is_file():
        parser.error("no cached graph; run build for this root first")
    cache.mkdir(mode=0o700, parents=True, exist_ok=True)
    # Do not inherit graph/backend/cloud switches or plaintext query logging.
    env = {key: value for key, value in os.environ.items()
           if not key.startswith("GRAPHIFY_")}
    env["GRAPHIFY_OUT"] = str(cache)
    env["GRAPHIFY_BACKEND"] = "none"
    env["GRAPHIFY_NO_AUTO_REFRESH"] = "1"
    env["GRAPHIFY_QUERY_LOG_DISABLE"] = "1"
    if args.command == "build":
        argv = ["extract", str(root), "--code-only", "--no-cluster",
                "--max-workers", "2", "--out", str(cache)]
    elif args.command == "query":
        argv = ["query", args.question, "--budget", "1800", "--depth", "2"]
    elif args.command == "path":
        argv = ["path", args.source, args.target]
    else:
        symbol = args.symbol
        if Path(symbol).is_absolute():
            try:
                symbol = Path(symbol).resolve().relative_to(root).as_posix()
            except ValueError:
                parser.error("affected file path must be inside the source root")
        argv = ["affected", symbol, "--depth", "2"]
    if args.command != "build":
        argv += ["--graph", str(graph)]
    result = subprocess.run([str(RUNTIME), *argv], cwd=cache, env=env, check=False)
    if args.command == "build" and result.returncode == 0:
        if not graph.is_file():
            print("Graphify returned success without graph.json", file=sys.stderr)
            return 1
        metadata.write_text(json.dumps({"root": str(root), "version": VERSION,
                                       "built_at": datetime.now(timezone.utc).isoformat()},
                                      indent=2) + "\n")
    return result.returncode


if __name__ == "__main__":
    sys.exit(main())
