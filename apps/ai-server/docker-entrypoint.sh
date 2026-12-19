#!/bin/sh
set -eu

token_file="${JUDGE0_AUTHN_TOKEN_FILE:-}"
if [ -n "$token_file" ]; then
    if [ ! -r "$token_file" ]; then
        printf 'Judge0 auth token secret is unavailable.\n' >&2
        exit 1
    fi

    token=$(cat -- "$token_file")
    if [ -z "$token" ]; then
        printf 'Judge0 auth token secret is empty.\n' >&2
        exit 1
    fi

    export JUDGE0_AUTHN_TOKEN="$token"
    unset token
fi

exec "$@"
