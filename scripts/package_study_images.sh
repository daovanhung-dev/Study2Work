#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_IMAGE="study-server:local"
POSTGRES_IMAGE="study-postgres:17-local"
AI_IMAGE="study-ai-server:local"
OUTPUT_DIR="${STUDY_PACKAGE_DIR:-$ROOT_DIR/dist/study-server-package}"

fail() {
    printf 'Packaging failed: %s\n' "$1" >&2
    exit 1
}

if ! command -v docker >/dev/null 2>&1; then
    fail "Docker CLI is required."
fi
if ! docker buildx version >/dev/null 2>&1; then
    fail "Docker Buildx is required to build the Study images."
fi
if [[ -e "$OUTPUT_DIR" ]]; then
    fail "Output directory already exists; move it or set STUDY_PACKAGE_DIR to a new path."
fi

docker buildx build \
    --progress=plain \
    --load \
    --tag "$APP_IMAGE" \
    --file "$ROOT_DIR/apps/study-server/Dockerfile" \
    "$ROOT_DIR/apps/study-server"

docker buildx build \
    --progress=plain \
    --load \
    --tag "$POSTGRES_IMAGE" \
    --file "$ROOT_DIR/infra/postgres/study-server/Dockerfile" \
    "$ROOT_DIR/infra/postgres/study-server"

docker buildx build \
    --progress=plain \
    --load \
    --tag "$AI_IMAGE" \
    --file "$ROOT_DIR/apps/ai-server/Dockerfile" \
    "$ROOT_DIR/apps/ai-server"

mkdir -p "$OUTPUT_DIR"
docker save --output "$OUTPUT_DIR/study-server.tar" "$APP_IMAGE"
docker save --output "$OUTPUT_DIR/study-postgres.tar" "$POSTGRES_IMAGE"
docker save --output "$OUTPUT_DIR/study-ai-server.tar" "$AI_IMAGE"
cp "$ROOT_DIR/infra/docker/study-server/compose.yaml" "$OUTPUT_DIR/compose.yaml"
cp "$ROOT_DIR/infra/docker/study-server/README.md" "$OUTPUT_DIR/README.md"
cp "$ROOT_DIR/infra/docker/study-server/.env.example" "$OUTPUT_DIR/.env.example"

{
    printf 'Study Server image: %s\n' "$APP_IMAGE"
    docker image inspect --format 'Study Server image ID: {{.Id}}' "$APP_IMAGE"
    printf 'PostgreSQL image: %s\n' "$POSTGRES_IMAGE"
    docker image inspect --format 'PostgreSQL image ID: {{.Id}}' "$POSTGRES_IMAGE"
    printf 'AI Server image: %s\n' "$AI_IMAGE"
    docker image inspect --format 'AI Server image ID: {{.Id}}' "$AI_IMAGE"
    printf '\nSHA256 checksums:\n'
    sha256sum \
        "$OUTPUT_DIR/study-server.tar" \
        "$OUTPUT_DIR/study-postgres.tar" \
        "$OUTPUT_DIR/study-ai-server.tar" \
        "$OUTPUT_DIR/compose.yaml" \
        "$OUTPUT_DIR/README.md" \
        "$OUTPUT_DIR/.env.example"
} > "$OUTPUT_DIR/manifest.txt"

printf 'Created the Study API, PostgreSQL, AI Server image archives and Compose package at %s\n' "$OUTPUT_DIR"
