#!/usr/bin/env bash
set -euo pipefail

APP_ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$APP_ROOT"

if (( $# > 1 )); then
  echo "Usage: $0 [--chat-only]" >&2
  exit 2
fi

case "${1:-}" in
  ""|--chat-only)
    ;;
  -h|--help)
    echo "Usage: $0 [--chat-only]"
    exit 0
    ;;
  *)
    echo "Usage: $0 [--chat-only]" >&2
    exit 2
    ;;
esac

if [[ "${1:-}" == "--chat-only" ]]; then
  command -v curl >/dev/null || {
    echo "curl is required for local dependency checks." >&2
    exit 1
  }
  command -v uv >/dev/null || {
    echo "uv is required to run the AI Server." >&2
    exit 1
  }
  command -v python3 >/dev/null || {
    echo "Python 3 is required to inspect the Ollama model list." >&2
    exit 1
  }

  if [[ -f ./.env.local ]]; then
    set -a
    # Reuse existing local Ollama overrides without creating runner secrets.
    # shellcheck disable=SC1091
    . ./.env.local
    set +a
  fi

  OLLAMA_BASE_URL="${OLLAMA_BASE_URL:-http://127.0.0.1:11434}"
  OLLAMA_MODEL="${OLLAMA_MODEL:-qwen3.5:2b-q4_K_M}"
  OLLAMA_TIMEOUT="${OLLAMA_TIMEOUT:-180}"
  export OLLAMA_BASE_URL OLLAMA_MODEL OLLAMA_TIMEOUT

  if ! curl --silent --show-error --fail "${OLLAMA_BASE_URL%/}/api/tags" \
    | python3 -c 'import json,sys; model=sys.argv[1]; data=json.load(sys.stdin); sys.exit(0 if any(item.get("name") == model for item in data.get("models", [])) else 1)' "$OLLAMA_MODEL"; then
    echo "Ollama does not report $OLLAMA_MODEL at $OLLAMA_BASE_URL. Start Ollama and install the model first." >&2
    exit 1
  fi

  exec uv run uvicorn app.main:app --host 127.0.0.1 --port 3000
fi

command -v docker >/dev/null || {
  echo "Docker is required to start the local Judge0 runner." >&2
  exit 1
}
docker compose version >/dev/null
command -v curl >/dev/null || {
  echo "curl is required for local dependency checks." >&2
  exit 1
}
command -v uv >/dev/null || {
  echo "uv is required to run the AI Server." >&2
  exit 1
}

python3 scripts/ensure-local-config.py
set -a
# This generated file contains shell-safe key/value pairs without secrets in source control.
# shellcheck disable=SC1091
. ./.env.local
set +a

if ! curl --silent --show-error --fail "${OLLAMA_BASE_URL%/}/api/tags" \
  | python3 -c 'import json,sys; model=sys.argv[1]; data=json.load(sys.stdin); sys.exit(0 if any(item.get("name") == model for item in data.get("models", [])) else 1)' "$OLLAMA_MODEL"; then
  echo "Ollama does not report $OLLAMA_MODEL at $OLLAMA_BASE_URL. Start Ollama and install the model first." >&2
  exit 1
fi

docker compose -f docker-compose.yml up -d

judge0_ready=false
for _ in $(seq 1 120); do
  if curl --silent --fail \
    -H "$JUDGE0_AUTHN_HEADER: $JUDGE0_AUTHN_TOKEN" \
    "$JUDGE0_API_URL/languages" >/dev/null; then
    judge0_ready=true
    break
  fi
  sleep 1
done

if [[ "$judge0_ready" != true ]]; then
  echo "Judge0 did not become ready. Inspect its local containers with docker compose logs." >&2
  exit 1
fi

exec uv run uvicorn app.main:app --host 127.0.0.1 --port 3000
