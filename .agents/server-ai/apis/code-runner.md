# AI code runner API

## `POST /api/v1/code/run`

Status: `SOURCE_WIRED`; Judge0 runtime requires local Docker services.

### Input

```json
{"language":"c|cpp|python","source_code":"...","stdin":"..."}
```

`language` is required and restricted to the three listed values. Source is
limited to 20,000 characters; stdin is limited to 4,000 characters. The API
resolves a matching language ID from Judge0's `/languages` response and submits
with `wait=true`; it never starts a compiler or interpreter in the AI Server
process.

### Success output

```json
{
  "status":{"id":3,"description":"Accepted"},
  "stdout":"...",
  "stderr":"",
  "compile_output":"",
  "message":"",
  "time":"...",
  "memory":1234
}
```

The exact status, timing and memory values come from Judge0. Output fields may
be empty when the program produces none.

### Errors

- Invalid request fields use FastAPI/Pydantic validation responses.
- Judge0 connection failure maps to HTTP 503, timeout to 504, and invalid or
  non-success upstream response to 502.
- The response is raw JSON with no Study envelope, persistence or callback.

## Local runner

`docker-compose.yml` pins Judge0 `1.13.1`, PostgreSQL and Redis. The runner API
binds to `127.0.0.1:2358`, requires a random token generated into ignored
`.env.local`, disables submission network access/callbacks and applies fixed
CPU, wall-time, memory, process, queue and file limits. Run
`scripts/start-local.sh` from this app or follow the AI Server README. Compose
configuration is not evidence that a running submission has completed. Docker
needs several GB free to download and unpack the pinned Judge0 image.
