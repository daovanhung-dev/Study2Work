#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_IMAGE="study-server:local"
POSTGRES_IMAGE="study-postgres:17-local"
OUTPUT_DIR="${STUDY_PACKAGE_DIR:-$ROOT_DIR/dist/study-server-package}"
SECRET_DIR="$(mktemp -d "${TMPDIR:-/tmp}/study-image-secrets.XXXXXX")"

cleanup() {
    rm -rf -- "$SECRET_DIR"
}
trap cleanup EXIT INT TERM

fail() {
    printf 'Packaging failed: %s\n' "$1" >&2
    exit 1
}

if ! command -v docker >/dev/null 2>&1; then
    fail "Docker CLI is required."
fi
if ! docker buildx version >/dev/null 2>&1; then
    fail "Docker Buildx is required for BuildKit secret mounts."
fi
if [[ -e "$OUTPUT_DIR" ]]; then
    fail "Output directory already exists; move it or set STUDY_PACKAGE_DIR to a new path."
fi

umask 077
if [[ -n "${STUDY_ADMIN_PASSWORD_FILE:-}" ]]; then
    [[ -r "$STUDY_ADMIN_PASSWORD_FILE" ]] || fail "STUDY_ADMIN_PASSWORD_FILE is not readable."
    cat -- "$STUDY_ADMIN_PASSWORD_FILE" > "$SECRET_DIR/admin-password"
else
    [[ -t 0 ]] || fail "Run with a terminal or provide STUDY_ADMIN_PASSWORD_FILE."
    read -r -s -p "Study admin password: " admin_password
    printf '\n'
    read -r -s -p "Confirm Study admin password: " admin_password_confirmation
    printf '\n'
    [[ -n "$admin_password" ]] || fail "The Study admin password cannot be empty."
    [[ "$admin_password" == "$admin_password_confirmation" ]] || fail "The passwords do not match."
    printf '%s' "$admin_password" > "$SECRET_DIR/admin-password"
    unset admin_password admin_password_confirmation
fi

python3 -c 'import secrets; print(secrets.token_hex(32))' > "$SECRET_DIR/study-db-password"
python3 -c 'import secrets; print(secrets.token_hex(32))' > "$SECRET_DIR/postgres-superuser-password"
build_secret_revision="$(python3 -c 'import secrets; print(secrets.token_hex(16))')"
chmod 0400 "$SECRET_DIR"/*

docker buildx build \
    --progress=plain \
    --load \
    --tag "$APP_IMAGE" \
    --build-arg "BUILD_SECRET_REVISION=$build_secret_revision" \
    --secret "id=study_db_password,src=$SECRET_DIR/study-db-password" \
    --file "$ROOT_DIR/apps/study-server/Dockerfile" \
    "$ROOT_DIR/apps/study-server"

docker buildx build \
    --progress=plain \
    --load \
    --tag "$POSTGRES_IMAGE" \
    --build-arg "BUILD_SECRET_REVISION=$build_secret_revision" \
    --secret "id=study_db_password,src=$SECRET_DIR/study-db-password" \
    --secret "id=postgres_superuser_password,src=$SECRET_DIR/postgres-superuser-password" \
    --secret "id=study_admin_password,src=$SECRET_DIR/admin-password" \
    --file "$ROOT_DIR/infra/postgres/study-server/Dockerfile" \
    "$ROOT_DIR/infra/postgres/study-server"

mkdir -p "$OUTPUT_DIR"
docker save --output "$OUTPUT_DIR/study-server.tar" "$APP_IMAGE"
docker save --output "$OUTPUT_DIR/study-postgres.tar" "$POSTGRES_IMAGE"
cp "$ROOT_DIR/infra/docker/study-server/compose.yaml" "$OUTPUT_DIR/compose.yaml"
cp "$ROOT_DIR/infra/docker/study-server/README.md" "$OUTPUT_DIR/README.md"

{
    printf 'Study Server image: %s\n' "$APP_IMAGE"
    docker image inspect --format 'Study Server image ID: {{.Id}}' "$APP_IMAGE"
    printf 'PostgreSQL image: %s\n' "$POSTGRES_IMAGE"
    docker image inspect --format 'PostgreSQL image ID: {{.Id}}' "$POSTGRES_IMAGE"
    printf '\nSHA256 checksums:\n'
    sha256sum "$OUTPUT_DIR/study-server.tar" "$OUTPUT_DIR/study-postgres.tar"
} > "$OUTPUT_DIR/manifest.txt"

printf 'Created the two image archives and Compose package at %s\n' "$OUTPUT_DIR"
