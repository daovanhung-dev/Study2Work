# AI API surface

## `GET /`
Source: `app/main.py:root`.
Returns raw JSON `{message: "Wellcome to AI server"}`. No envelope/trace/auth.

## `POST /api/v1/chat_log_ai`

Status: `VERIFIED` from current source wiring (subject to Ollama availability).

### Input
JSON body validated by Pydantic `ChatLogRequest`:

```json
{"prompt":"..."}
```

Only type/required-field validation is explicit; no custom length/content rules.

### Flow

```text
FastAPI validation
-> chat_log_ai_router
-> chat_log_ai(ChatLogRequest)
-> ai_service.generate(prompt)
-> Ollama POST /api/generate
-> result["answer"]
```

### Success output
Raw JSON:

```json
{"response":"<ollama answer>"}
```

### Errors
- FastAPI/Pydantic handles malformed request body with default validation response.
- Ollama connection, timeout and response errors map to safe HTTP 503, 504 and 502 details.
- No declared business code, custom HTTP mapping, trace ID or standard API envelope.

## `POST /api/v1/chat`

Status: `SOURCE_WIRED`; local Qwen response verified through the Study Web development proxy.

### Input

```json
{"messages":[{"role":"user|assistant","content":"..."}]}
```

The request must contain at least one message. Browser messages may only use
`user` or `assistant`; the server prepends the fixed Sowi system prompt and
calls `OllamaService.chat(..., think=false)`.

### Success output

```json
{"response":"<assistant answer>"}
```

### Errors

Ollama connection, timeout and invalid upstream response map to HTTP 503, 504
and 502. The endpoint uses no persistence, Study data retrieval, auth envelope
or chat-history storage.

Do not copy Study's declared `/chat_log_ai` semantics: Study route takes a plain `prompt` parameter and points to a missing log module; these are different implementations.

## `POST /api/v1/chat/stream`

Status: `SOURCE_WIRED`; current source shares the `/chat` request model and
Sowi prompt. Focused route/transport tests cover token ordering and terminal
events; a live Ollama stream remains a separate runtime check.

### Input and output

Input is the same `{ "messages": [...] }` body as `/api/v1/chat`, with browser
roles limited to `user` and `assistant`. The response uses
`Content-Type: text/event-stream` and emits UTF-8 SSE events:

```text
event: token\ndata: {"text":"<partial answer>"}
event: done\ndata: {}
event: error\ndata: {"message":"<safe user-facing error>"}
```

### Flow and errors

The server prepends the same fixed Sowi system prompt and opens Ollama
`/api/chat` with `stream=true` and `think=false`. Ollama NDJSON content is
forwarded as `token` events. Connection/timeout/upstream failures before the
SSE response opens keep the existing HTTP 503/504/502 mapping; failures after
the first response headers are sent use a terminal `error` event. The stream
does not persist chat history.
## Readiness endpoint

`GET /health/ready` returns `{"status":"available"}` only when the configured
Ollama model appears in `/api/tags`. Ollama is probed with a three-second
timeout. Missing models, invalid responses and upstream failures return HTTP
503 with only `{"status":"unavailable"}`; no upstream URL, model name or
exception detail is exposed. This endpoint supports the Study Admin health
dashboard and does not change chat or code-run contracts.
