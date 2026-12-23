#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_CODEX_HOME="${CODEX_HOME:-$HOME/.codex}"
STAMP="$(date +%Y%m%d-%H%M%S)-$$"
BACKUP_ROOT="$TARGET_CODEX_HOME/backups/codex-agent-kit-$STAMP"

EXACT_INSTALL=false
INSTALL_CONFIG=false
INSTALL_PLUGINS=false

usage() {
  cat <<'EOF'
Usage: ./scripts/install.sh [options]

Options:
  --exact        Archive existing personal agents, global skills, and packs first.
                 The built-in .system skill directory is preserved.
  --with-config  Back up config.toml and install this kit's portable base config.
  --plugins      Install and enable the 11 plugins used by this setup.
  -h, --help     Show this help.

Fresh environment only (replaces existing configuration):
  ./scripts/install.sh --exact --with-config --plugins
EOF
}

for argument in "$@"; do
  case "$argument" in
    --exact) EXACT_INSTALL=true ;;
    --with-config) INSTALL_CONFIG=true ;;
    --plugins) INSTALL_PLUGINS=true ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $argument" >&2
      usage >&2
      exit 2
      ;;
  esac
done

# Refuse linked destinations before creating directories or moving user files.
# Only inspect paths the selected installation can write.
python3 - "$ROOT_DIR" "$TARGET_CODEX_HOME" "$EXACT_INSTALL" "$INSTALL_CONFIG" <<'PYTHON'
from pathlib import Path
import sys
source, home = map(Path, sys.argv[1:3])
exact, config = sys.argv[3:]
targets = ["AGENTS.md", "xhigh.config.toml", "sol.config.toml", "astra.config.toml", "scripts", "scripts/validate-skills.py",
           "backups", "agents", "skills", "skill-packs"]
if config == "true":
    targets.append("config.toml")
if exact == "false":
    for folder in ("agents", "skills", "skill-packs"):
        targets.extend(p.relative_to(source) for p in (source/folder).rglob("*"))
for target in targets:
    if (home/target).is_symlink():
        sys.exit(f"Linked installation target, left unchanged: {home/target}")
PYTHON
umask 077

mkdir -p \
  "$TARGET_CODEX_HOME/agents/playbooks" \
  "$TARGET_CODEX_HOME/skills" \
  "$TARGET_CODEX_HOME/skill-packs" \
  "$TARGET_CODEX_HOME/scripts"

backup_file() {
  local source_file="$1"
  local relative_path="$2"
  if [ -e "$source_file" ]; then
    mkdir -p "$(dirname "$BACKUP_ROOT/$relative_path")"
    cp -R "$source_file" "$BACKUP_ROOT/$relative_path"
  fi
}

backup_file "$TARGET_CODEX_HOME/AGENTS.md" "AGENTS.md"
for profile in xhigh astra sol; do
  backup_file "$TARGET_CODEX_HOME/$profile.config.toml" "$profile.config.toml"
done

if [ "$EXACT_INSTALL" = true ]; then
  mkdir -p "$BACKUP_ROOT/skills"

  if [ -d "$TARGET_CODEX_HOME/agents" ]; then
    mv "$TARGET_CODEX_HOME/agents" "$BACKUP_ROOT/agents"
  fi

  if [ -d "$TARGET_CODEX_HOME/skill-packs" ]; then
    mv "$TARGET_CODEX_HOME/skill-packs" "$BACKUP_ROOT/skill-packs"
  fi

  for personal_skill in "$TARGET_CODEX_HOME"/skills/*; do
    if [ -e "$personal_skill" ]; then
      mv "$personal_skill" "$BACKUP_ROOT/skills/"
    fi
  done

  mkdir -p \
    "$TARGET_CODEX_HOME/agents/playbooks" \
    "$TARGET_CODEX_HOME/skills" \
    "$TARGET_CODEX_HOME/skill-packs"
fi

backup_file "$TARGET_CODEX_HOME/scripts/validate-skills.py" "scripts/validate-skills.py"
if [ "$EXACT_INSTALL" = false ]; then
  for parent in agents skills skill-packs; do
    for source in "$ROOT_DIR/$parent"/*; do
      relative="$parent/$(basename "$source")"
      backup_file "$TARGET_CODEX_HOME/$relative" "$relative"
    done
  done
fi

cp "$ROOT_DIR/AGENTS.md" "$TARGET_CODEX_HOME/AGENTS.md"
cp -R "$ROOT_DIR/agents/." "$TARGET_CODEX_HOME/agents/"
cp -R "$ROOT_DIR/skills/." "$TARGET_CODEX_HOME/skills/"
for pack in "$ROOT_DIR"/skill-packs/*/; do
  cp -R "${pack%/}" "$TARGET_CODEX_HOME/skill-packs/"
done
if [ ! -e "$TARGET_CODEX_HOME/skill-packs/manifest.yaml" ]; then
  cp "$ROOT_DIR/skill-packs/manifest.yaml" "$TARGET_CODEX_HOME/skill-packs/"
fi
cp "$ROOT_DIR/scripts/validate-skills.py" "$TARGET_CODEX_HOME/scripts/validate-skills.py"
for profile in xhigh astra sol; do
  cp "$ROOT_DIR/config/$profile.config.sample.toml" "$TARGET_CODEX_HOME/$profile.config.toml"
done

if [ "$INSTALL_CONFIG" = true ]; then
  backup_file "$TARGET_CODEX_HOME/config.toml" "config.toml"
  cp "$ROOT_DIR/config/codex.config.sample.toml" "$TARGET_CODEX_HOME/config.toml"
fi

if [ "$INSTALL_PLUGINS" = true ]; then
  "$ROOT_DIR/scripts/install-plugins.sh"
fi

echo
echo "Codex Agent Kit installed into $TARGET_CODEX_HOME"
echo "- AGENTS.md, 3 agents, 4 playbooks"
echo "- 34 global skills, 11 packed skills"
echo "- astra, sol and xhigh profiles and validation scripts"
if [ "$INSTALL_CONFIG" = true ]; then
  echo "- portable quality-first config.toml"
fi
if [ "$INSTALL_PLUGINS" = true ]; then
  echo "- 11 Codex plugins"
fi
if [ -d "$BACKUP_ROOT" ]; then
  echo "Previous files backed up to $BACKUP_ROOT"
fi
echo
echo "Edit skill-packs/manifest.yaml if your project paths differ, then restart Codex."
