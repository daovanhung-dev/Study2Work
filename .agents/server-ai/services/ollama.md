# AI Ollama adapter

Source: `app/service/ai/ollama_service.py`.

## Configuration

- base URL: constructor -> `OLLAMA_BASE_URL` -> `http://127.0.0.1:11434`.
- default model: constructor -> `OLLAMA_MODEL` -> `qwen3.5:2b-q4_K_M`.
- timeout: constructor -> `OLLAMA_TIMEOUT` -> `180` seconds.
- singleton: `ai_service = OllamaService()` at import time.

## `generate(prompt, system=None, model=None, options=None)`
POST `/api/generate` with `{model,prompt,stream:false}` plus optional system/options. Returns normalized dict `{model, answer, done, raw}` where answer is Ollama `response` or empty string.

Used by the backward-compatible `/api/v1/chat_log_ai` endpoint.

## `chat(messages, ...)`
POST `/api/chat`; normalizes nested message into `{model, role, answer, done, raw}`. The Sowi `/api/v1/chat` endpoint uses it with `think=false` for direct conversational replies.

## `open_chat_stream(messages, ...)`
Opens Ollama `POST /api/chat` with `stream=true` and returns the still-open
`httpx.AsyncClient` and response so the chat view can forward NDJSON chunks as
SSE. Sowi passes `think=false`. The view owns closing both resources after
completion, upstream failure or client cancellation. Connection, timeout,
upstream HTTP and interrupted-request failures map to the existing adapter
exceptions.

## `list_models()` / `health_check()`
GET `/api/tags`; present but no runtime endpoint/caller.

## `_request`
Creates a new `httpx.AsyncClient(timeout=self.timeout)` per request. No retry/backoff/circuit breaker.

Error mapping:
- `httpx.ConnectError` -> `AIConnectionError`;
- timeout -> `AITimeoutError`;
- non-2xx -> `AIResponseError` including upstream status/text;
- invalid/non-object JSON -> `AIResponseError`.

Current FastAPI composition has no global adapter-specific exception handler, so these exceptions are not translated to a custom safe envelope by current source.
