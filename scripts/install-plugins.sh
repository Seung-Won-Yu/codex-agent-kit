#!/usr/bin/env bash
set -euo pipefail
command -v codex >/dev/null || { echo 'Codex CLI required' >&2; exit 1; }
root="$(cd "$(dirname "$0")/.." && pwd)"
# Reuse only local app-provided marketplaces on this machine. Never copy source credentials.
home="${CODEX_HOME:-$HOME/.codex}"
market="$HOME/.cache/codex-runtimes/codex-primary-runtime/plugins/openai-primary-runtime"
if [[ -f "$market/.agents/plugins/marketplace.json" ]] && ! grep -Fq '[marketplaces.openai-primary-runtime]' "$home/config.toml" 2>/dev/null; then
  codex plugin marketplace add "$market"
fi
list="$(mktemp)"
trap 'rm -f "$list"' EXIT
codex plugin list > "$list"
plugins() {
  sed -n 's/^\[plugins\."\([^"]*\)"\]$/\1/p' "$root/config/codex.config.sample.toml"
}
status=0
while read -r plugin; do
  if awk -v p="$plugin" '$1==p && $2=="installed," && $3=="enabled"{ok=1} END{exit !ok}' "$list"; then
    continue
  fi
  if ! codex plugin add "$plugin"; then
    echo "Unavailable: $plugin" >&2
    status=1
  fi
done < <(plugins)
codex plugin list > "$list"
while read -r plugin; do
  if ! awk -v p="$plugin" '$1==p && $2=="installed," && $3=="enabled"{ok=1} END{exit !ok}' "$list"; then
    echo "Not enabled: $plugin" >&2
    status=1
  fi
done < <(plugins)
if [[ "$status" == 0 ]]; then echo "Verified 11 enabled plugins"; fi
exit "$status"
