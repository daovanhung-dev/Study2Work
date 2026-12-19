#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUTPUT_DIR="${STUDY_PRODUCTION_PACKAGE_DIR:-$ROOT_DIR/artifacts/study-production-package}"

fail() {
    printf 'Study production packaging failed: %s\n' "$1" >&2
    exit 1
}

if [[ -e "$OUTPUT_DIR" ]]; then
    fail "Output directory already exists; choose a new STUDY_PRODUCTION_PACKAGE_DIR."
fi

umask 077
TEMP_ROOT="$(mktemp -d "${TMPDIR:-/tmp}/study-production-package.XXXXXX")"
trap 'python3 -c "import shutil,sys; shutil.rmtree(sys.argv[1], ignore_errors=True)" "$TEMP_ROOT"' EXIT

SERVER_PACKAGE="$TEMP_ROOT/server"
WEB_PACKAGE="$TEMP_ROOT/web"
STUDY_PACKAGE_DIR="$SERVER_PACKAGE" bash "$ROOT_DIR/scripts/package_study_images.sh"
STUDY_WEB_PACKAGE_DIR="$WEB_PACKAGE" bash "$ROOT_DIR/scripts/package_study_web_image.sh"

mkdir -p "$OUTPUT_DIR"
cp "$SERVER_PACKAGE/study-server.tar" "$OUTPUT_DIR/study-server.tar"
cp "$SERVER_PACKAGE/study-postgres.tar" "$OUTPUT_DIR/study-postgres.tar"
cp "$SERVER_PACKAGE/study-ai-server.tar" "$OUTPUT_DIR/study-ai-server.tar"
cp "$WEB_PACKAGE/study-server-cors.tar" "$OUTPUT_DIR/study-server-cors.tar"
cp "$WEB_PACKAGE/study-web.tar" "$OUTPUT_DIR/study-web.tar"
cp "$WEB_PACKAGE/compose.yaml" "$OUTPUT_DIR/compose.yaml"
cp "$WEB_PACKAGE/README.md" "$OUTPUT_DIR/README.md"
cp "$WEB_PACKAGE/.env.example" "$OUTPUT_DIR/.env.example"
cp "$WEB_PACKAGE/nginx-study-web.conf" "$OUTPUT_DIR/nginx-study-web.conf"
cp "$WEB_PACKAGE/Dockerfile.cors-patch" "$OUTPUT_DIR/Dockerfile.cors-patch"

{
    printf 'Study API image: study-server:local\n'
    docker image inspect --format 'Study API image ID: {{.Id}}' study-server:local
    printf 'PostgreSQL image: study-postgres:17-local\n'
    docker image inspect --format 'PostgreSQL image ID: {{.Id}}' study-postgres:17-local
    printf 'AI Server image: study-ai-server:local\n'
    docker image inspect --format 'AI Server image ID: {{.Id}}' study-ai-server:local
    printf 'Study Web image: study-web:local\n'
    docker image inspect --format 'Study Web image ID: {{.Id}}' study-web:local
    printf '\nSHA256 checksums:\n'
    (
        cd "$OUTPUT_DIR"
        sha256sum \
            study-server.tar study-postgres.tar study-ai-server.tar \
            study-server-cors.tar study-web.tar compose.yaml README.md \
            .env.example nginx-study-web.conf Dockerfile.cors-patch
    )
} > "$OUTPUT_DIR/manifest.txt"

printf 'Created the complete Study production package at %s\n' "$OUTPUT_DIR"
