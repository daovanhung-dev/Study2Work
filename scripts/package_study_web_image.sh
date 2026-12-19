#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WEB_DIR="$ROOT_DIR/apps/study-client"
WEB_IMAGE="study-web:local"
API_IMAGE="study-server:local"
AI_IMAGE="study-ai-server:local"
API_PATCH_IMAGE="study-server:cors-local"
OUTPUT_DIR="${STUDY_WEB_PACKAGE_DIR:-$ROOT_DIR/artifacts/study-web-package}"

fail() {
    printf 'Study Web packaging failed: %s\n' "$1" >&2
    exit 1
}

if ! command -v docker >/dev/null 2>&1; then
    fail "Docker CLI is required."
fi
if ! docker buildx version >/dev/null 2>&1; then
    fail "Docker Buildx is required."
fi
if ! docker image inspect "$API_IMAGE" >/dev/null 2>&1; then
    fail "The existing $API_IMAGE image is required to build the CORS runtime patch."
fi
if ! docker image inspect "$AI_IMAGE" >/dev/null 2>&1; then
    fail "The existing $AI_IMAGE image is required by the production Compose package; run package_study_images.sh first."
fi
if [[ -e "$OUTPUT_DIR" ]]; then
    fail "Output directory already exists; move it or set STUDY_WEB_PACKAGE_DIR to a new path."
fi

umask 077
API_BASE_ID="$(docker image inspect --format '{{.Id}}' "$API_IMAGE")"
API_BASE_TAG="study-server:base-cors-${API_BASE_ID#sha256:}"
API_BASE_TAG="${API_BASE_TAG:0:36}"
docker image tag "$API_IMAGE" "$API_BASE_TAG"
docker buildx build \
    --load \
    --build-arg "BASE_IMAGE=$API_BASE_TAG" \
    --tag "$API_PATCH_IMAGE" \
    --file "$ROOT_DIR/infra/docker/study-server/Dockerfile.cors-patch" \
    "$ROOT_DIR/apps/study-server"
docker image tag "$API_PATCH_IMAGE" "$API_IMAGE"

docker buildx build \
    --load \
    --tag "$WEB_IMAGE" \
    --file "$WEB_DIR/Dockerfile" \
    "$WEB_DIR"

mkdir -p "$OUTPUT_DIR"
docker save --output "$OUTPUT_DIR/study-server-cors.tar" "$API_IMAGE"
docker save --output "$OUTPUT_DIR/study-web.tar" "$WEB_IMAGE"
cp "$ROOT_DIR/infra/docker/study-server/compose.yaml" "$OUTPUT_DIR/compose.yaml"
cp "$ROOT_DIR/infra/docker/study-server/README.md" "$OUTPUT_DIR/README.md"
cp "$ROOT_DIR/infra/docker/study-server/.env.example" "$OUTPUT_DIR/.env.example"
cp "$ROOT_DIR/infra/docker/study-server/nginx-study-web.conf" "$OUTPUT_DIR/nginx-study-web.conf"
cp "$ROOT_DIR/infra/docker/study-server/Dockerfile.cors-patch" "$OUTPUT_DIR/Dockerfile.cors-patch"

{
    printf 'Study API image: %s\n' "$API_IMAGE"
    docker image inspect --format 'Study API image ID: {{.Id}}' "$API_IMAGE"
    printf 'Study Web image: %s\n' "$WEB_IMAGE"
    docker image inspect --format 'Study Web image ID: {{.Id}}' "$WEB_IMAGE"
    printf '\nSHA256 checksums:\n'
    (
        cd "$OUTPUT_DIR"
        sha256sum study-server-cors.tar study-web.tar compose.yaml README.md \
            .env.example nginx-study-web.conf Dockerfile.cors-patch
    )
} > "$OUTPUT_DIR/manifest.txt"

printf 'Created Study API patch and Study Web image archives at %s\n' "$OUTPUT_DIR"
