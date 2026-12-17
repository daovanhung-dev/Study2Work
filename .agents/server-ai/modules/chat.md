# AI chat module

## `model.py:ChatLogRequest`
Pydantic model with one required field:

```text
prompt: str
```

No explicit min/max length/content validator exists.

## `chat.py`
Re-exports `ChatLogRequest` and `chat_log_ai`; contains no orchestration itself.

## Sowi multi-turn chat

`SowiChatRequest` accepts at least one `user` or `assistant` message. The
`sowi_chat` view prepends its server-owned system prompt and calls
`ai_service.chat(..., think=false)`. It returns `{response: string}` and maps
adapter connection, timeout and response exceptions to safe HTTP 503, 504 and
502 responses. Messages are not persisted.

`sowi_chat_stream` uses the same message builder and prompt, then opens
`ai_service.open_chat_stream(..., think=false)`. It converts Ollama NDJSON
message content into SSE `token` events followed by `done`; pre-stream errors
use the existing HTTP mapping and post-header errors become a safe SSE `error`
event. The response/client are closed when the stream ends or is cancelled.

## `view.py:chat_log_ai(chat_log_request)`
- async function.
- Calls singleton `ai_service.generate(prompt=chat_log_request.prompt)`.
- Reads returned `result["answer"]`.
- Returns `{"response": answer}`.
- No DB write/logging, auth, business code, trace ID or standard envelope.
- Ollama adapter exceptions are not caught here.

## `query.py`
`EMPTY_PLACEHOLDER` (zero-byte at snapshot).

## `validate.py`
`EMPTY_PLACEHOLDER` (zero-byte at snapshot).

Do not claim chat history persistence or validation layer exists.
