# AI Server architecture

## Actual runtime path

```text
app/main.py
  -> FastAPI()
  -> GET /
  -> include app/api/v1.py:router
       -> POST /api/v1/chat_log_ai
          -> app/module/chat/chat.py re-export
          -> app/module/chat/view.py:chat_log_ai
          -> app/service/ai/ollama_service.py:ai_service.generate
          -> Ollama POST /api/generate
       -> POST /api/v1/chat
          -> app/module/chat/view.py:sowi_chat
          -> app/service/ai/ollama_service.py:ai_service.chat(think=false)
          -> Ollama POST /api/chat
       -> POST /api/v1/code/run
          -> app/module/code/view.py:run_code
          -> app/service/code/judge0_service.py
          -> Judge0 API at 127.0.0.1:2358
```

There is no verified runtime registration for:

- `app/core/middleware.py`;
- `app/core/exceptions.py`;
- `app/core/responses.py`;
- `app/core/security.py`;
- `app/core/database.py`;
- `app/core/trace.py`.

Those files are documented separately as `UNWIRED` copied core.

The local AI API is started at `127.0.0.1:3000`; its Ollama dependency remains
at the separately configured `OLLAMA_BASE_URL` (normally `127.0.0.1:11434`).
The local bootstrap starts the pinned Judge0 `1.13.1` Compose stack with a
generated ignored auth token. Judge0 binds to loopback; its submission network
access is disabled and fixed execution limits are configured in the tracked
`judge0.conf.example`. `scripts/start-local.sh` starts the AI API after Ollama
and the Judge0 language endpoint respond. Source wiring does not prove Judge0
runtime health until a local submission succeeds.

## Packaging discrepancy

`apps/ai-server/pyproject.toml` declares only FastAPI, httpx and uvicorn. Runtime paths are compatible with that minimal set plus Pydantic through FastAPI. Copied core references SQLAlchemy/pydantic-settings/JWT/security dependencies not declared here; importing/wiring it requires an explicit dependency decision.
