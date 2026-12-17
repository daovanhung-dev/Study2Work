# AI Server agent entry

Route map: read [`MAP.md`](MAP.md) first; open only the task-matched pages.

Source root: `apps/ai-server/`

```text
CONTEXT_MODE: DEEP
RUNTIME_STATUS: SOURCE_WIRED_CHAT_AND_CODE_RUNNER; LOCAL_CHAT_VERIFIED
COPIED_CORE_STATUS: UNWIRED
DATABASE_RUNTIME_USAGE: NONE
TEST_STATUS: ROUTE_TESTS_PRESENT
```

Canonical page graph: `INDEX.md`.

## Load theo task

| Task | Context |
|---|---|
| composition/copied infra | `architecture.md`, `core/copied-core.md` |
| chat module/API | `modules/chat.md`, `apis/chat.md` |
| code execution API | `apis/code-runner.md` |
| Ollama behavior | `services/ollama.md` |
| DB | `database.md` |
| testing | `tests.md` |

## Critical rules

- Runtime-active means reachable from `app/main.py`; do not infer activation from file existence.
- Current main does not register copied middleware, exception handlers, DB, security or standard envelope.
- `query.py` and `validate.py` are empty placeholders; do not invent their future responsibilities beyond filenames.
- `pyproject.toml` only declares FastAPI/httpx/uvicorn. Copied core imports packages not in this dependency set.
- Current chat and runner responses are raw AI-service JSON, not the shared Work/Study envelope.
