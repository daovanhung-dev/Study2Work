#!/bin/sh
set -eu

set -a
. /run/study/runtime.env
set +a

exec "$@"
