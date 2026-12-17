# AI tests

```text
TEST_STATUS: SOURCE_PRESENT
```

`apps/ai-server/tests/test_sowi.py` uses the standard library `unittest` runner
and FastAPI's ASGI transport. It covers server-owned system prompt, role
validation, safe Ollama failures, `chat_log_ai` compatibility, Sowi SSE token
and error events, and the code-run proxy contract. The Ollama stream transport
test confirms `stream=true` and the Sowi `think=false` option. The exact command is:

```bash
uv run python -m unittest discover -s tests -p 'test_*.py'
```

Judge0 submission behavior remains a separate local runtime smoke check; the
unit test mocks the runner service.

For an AI coding task, validation should at minimum target the exact changed layer:
- model validation for request changes;
- service tests mocking `httpx`/Ollama for adapter changes;
- FastAPI route tests for API behavior;
- explicit error mapping tests if custom handlers are introduced.

Do not claim runtime health solely because source imports look simple; Ollama availability is an external condition.
