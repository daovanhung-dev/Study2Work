#!/bin/sh
set -eu

api_base_url="${STUDY_API_BASE_URL:-/api/v1}"

case "$api_base_url" in
    http://*|https://*|/api/v1) ;;
    *)
        echo "STUDY_API_BASE_URL must be an HTTP(S) URL or /api/v1." >&2
        exit 1
        ;;
esac

case "$api_base_url" in
    *[!A-Za-z0-9:/._-]*)
        echo "STUDY_API_BASE_URL contains unsupported characters." >&2
        exit 1
        ;;
esac

printf 'window.__STUDY_RUNTIME_CONFIG__ = { apiBaseUrl: "%s" };\n' "$api_base_url" \
    > /usr/share/nginx/html/runtime-config.js
