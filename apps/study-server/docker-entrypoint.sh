#!/bin/sh
set -eu

load_secret() {
    name="$1"
    file="$2"
    if [ -z "$file" ] || [ ! -r "$file" ]; then
        printf 'Required runtime secret is unavailable: %s\n' "$name" >&2
        exit 1
    fi

    value=$(cat -- "$file")
    if [ -z "$value" ]; then
        printf 'Required runtime secret is empty: %s\n' "$name" >&2
        exit 1
    fi
    export "$name=$value"
    unset value
}

load_secret DB_PASSWORD "${DB_PASSWORD_FILE:-}"
load_secret JWT_SECRET_KEY "${JWT_SECRET_KEY_FILE:-}"
load_secret REFRESH_TOKEN_PEPPER "${REFRESH_TOKEN_PEPPER_FILE:-}"
if [ -n "${OBJECT_STORAGE_SECRET_ACCESS_KEY_FILE:-}" ]; then
    load_secret OBJECT_STORAGE_SECRET_ACCESS_KEY "$OBJECT_STORAGE_SECRET_ACCESS_KEY_FILE"
fi

exec "$@"
