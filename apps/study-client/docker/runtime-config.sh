#!/bin/sh
set -eu

api_base_url="${STUDY_API_BASE_URL:-/api/v1}"
study_app_env="${STUDY_APP_ENV:-production}"

case "$study_app_env" in
    local|test|staging|production) ;;
    *)
        echo "STUDY_APP_ENV must be local, test, staging, or production." >&2
        exit 1
        ;;
esac

case "$api_base_url" in
    http://*|https://*|/api/v1) ;;
    *)
        echo "STUDY_API_BASE_URL must be an HTTP(S) URL or /api/v1." >&2
        exit 1
        ;;
esac

case "$study_app_env:$api_base_url" in
    production:http://*|staging:http://*)
        echo "STUDY_API_BASE_URL must use HTTPS in staging and production." >&2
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
