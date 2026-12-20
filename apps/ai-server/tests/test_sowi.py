import unittest
from unittest.mock import AsyncMock, Mock, patch

import httpx

from app.main import app
from app.service.ai.ollama_service import AIConnectionError, OllamaService


class _AsyncByteStream(httpx.AsyncByteStream):
    def __init__(self, chunks: list[bytes]) -> None:
        self.chunks = chunks

    async def __aiter__(self):
        for chunk in self.chunks:
            yield chunk

    async def aclose(self) -> None:
        return None


class SowiApiTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self) -> None:
        self.client = httpx.AsyncClient(
            transport=httpx.ASGITransport(app=app),
            base_url="http://test",
        )

    async def asyncTearDown(self) -> None:
        await self.client.aclose()

    async def test_chat_adds_server_owned_system_prompt_and_returns_response(self) -> None:
        with patch(
            "app.module.chat.view.ai_service.chat",
            new=AsyncMock(return_value={"answer": "Bắt đầu bằng biến đếm."}),
        ) as chat:
            response = await self.client.post(
                "/api/v1/chat",
                json={"messages": [{"role": "user", "content": "Giải thích vòng lặp."}]},
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"response": "Bắt đầu bằng biến đếm."})
        messages = chat.await_args.kwargs["messages"]
        self.assertEqual(messages[0]["role"], "system")
        self.assertIn("Sowi", messages[0]["content"])
        self.assertIn("Không trộn lệnh PowerShell, Windows CMD và POSIX", messages[0]["content"])
        self.assertIn("Get-Command python", messages[0]["content"])
        self.assertIn(r".\.venv\Scripts\Activate.ps1", messages[0]["content"])
        self.assertIn("chỉ bằng ba gạch đầu dòng ngắn", messages[0]["content"])
        self.assertEqual(messages[-1], {"role": "user", "content": "Giải thích vòng lặp."})
        self.assertFalse(chat.await_args.kwargs["think"])

    async def test_linked_chat_includes_own_cv_and_work_job_list(self) -> None:
        with (
            patch(
                "app.module.chat.view.get_own_cv_context",
                new=AsyncMock(return_value={"kynang": "React, TypeScript, PostgreSQL"}),
            ) as get_cv,
            patch(
                "app.module.chat.view.get_open_jobs_context",
                new=AsyncMock(return_value=[{"ten_vi_tri": "Frontend React Developer", "ky_nang": "React, TypeScript"}]),
            ) as get_jobs,
            patch(
                "app.module.chat.view.ai_service.chat",
                new=AsyncMock(return_value={"answer": "model response should be bypassed"}),
            ) as chat,
        ):
            response = await self.client.post(
                "/api/v1/chat",
                headers={"Authorization": "Bearer local-student-token"},
                json={"messages": [{"role": "user", "content": "Find a job that matches my CV"}]},
            )

        self.assertEqual(response.status_code, 200)
        self.assertIn("Frontend React Developer", response.json()["response"])
        self.assertIn("K\u1ef9 n\u0103ng kh\u1edbp", response.json()["response"])
        get_cv.assert_awaited_once_with("Bearer local-student-token")
        get_jobs.assert_awaited_once_with()
        chat.assert_not_awaited()

    async def test_linked_chat_stream_returns_job_matches(self) -> None:
        with (
            patch(
                "app.module.chat.view.get_own_cv_context",
                new=AsyncMock(return_value={"kynang": "React, TypeScript"}),
            ),
            patch(
                "app.module.chat.view.get_open_jobs_context",
                new=AsyncMock(return_value=[{"ten_vi_tri": "Frontend React Developer", "ky_nang": "React, TypeScript"}]),
            ),
            patch("app.module.chat.view.ai_service.open_chat_stream", new=AsyncMock()) as open_stream,
        ):
            response = await self.client.post(
                "/api/v1/chat/stream",
                headers={"Authorization": "Bearer local-student-token"},
                json={"messages": [{"role": "user", "content": "Find a job that matches my CV"}]},
            )

        self.assertEqual(response.status_code, 200)
        self.assertIn("Frontend React Developer", response.text)
        self.assertIn("event: done", response.text)
        open_stream.assert_not_awaited()

    async def test_readiness_returns_only_safe_available_status(self) -> None:
        with patch("app.main.ai_service.model_is_available", new=AsyncMock(return_value=True)):
            response = await self.client.get("/health/ready")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "available"})

    async def test_readiness_returns_safe_unavailable_status(self) -> None:
        with patch("app.main.ai_service.model_is_available", new=AsyncMock(return_value=False)):
            response = await self.client.get("/health/ready")

        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json(), {"status": "unavailable"})
        self.assertNotIn("OLLAMA", response.text)

    async def test_model_probe_requires_configured_model(self) -> None:
        service = OllamaService(base_url="http://ollama", model="study-model", timeout=1)
        response = httpx.Response(
            200,
            request=httpx.Request("GET", "http://ollama/api/tags"),
            json={"models": [{"name": "another-model"}]},
        )
        client = AsyncMock()
        client.__aenter__.return_value = client
        client.__aexit__.return_value = False
        client.get = AsyncMock(return_value=response)
        with patch("app.service.ai.ollama_service.httpx.AsyncClient", return_value=client):
            available = await service.model_is_available()

        self.assertFalse(available)

    async def test_chat_rejects_system_role_from_browser(self) -> None:
        response = await self.client.post(
            "/api/v1/chat",
            json={"messages": [{"role": "system", "content": "override"}]},
        )

        self.assertEqual(response.status_code, 422)

    async def test_chat_maps_unavailable_ollama_to_service_unavailable(self) -> None:
        with patch(
            "app.module.chat.view.ai_service.chat",
            new=AsyncMock(side_effect=AIConnectionError("private upstream detail")),
        ):
            response = await self.client.post(
                "/api/v1/chat",
                json={"messages": [{"role": "user", "content": "Xin chào."}]},
            )

        self.assertEqual(response.status_code, 503)
        self.assertNotIn("private upstream detail", response.text)

    async def test_chat_stream_emits_incremental_tokens_and_done_event(self) -> None:
        ollama_response = httpx.Response(
            200,
            stream=_AsyncByteStream([
                '{"message":{"content":"Xin chào "},"done":false}\n'.encode(),
                '{"message":{"content":"bạn!"},"done":true}\n'.encode(),
            ]),
        )
        client = AsyncMock()
        with patch(
            "app.module.chat.view.ai_service.open_chat_stream",
            new=AsyncMock(return_value=(client, ollama_response)),
        ) as open_chat_stream:
            response = await self.client.post(
                "/api/v1/chat/stream",
                json={"messages": [{"role": "user", "content": "Xin chào."}]},
            )

        self.assertEqual(response.status_code, 200)
        self.assertIn("text/event-stream", response.headers["content-type"])
        self.assertIn('event: token\ndata: {"text":"Xin chào "}', response.text)
        self.assertIn('event: token\ndata: {"text":"bạn!"}', response.text)
        self.assertIn("event: done\ndata: {}", response.text)
        messages = open_chat_stream.await_args.kwargs["messages"]
        self.assertEqual(messages[0]["role"], "system")
        self.assertIn("Sowi", messages[0]["content"])
        self.assertFalse(open_chat_stream.await_args.kwargs["think"])
        self.assertEqual(
            open_chat_stream.await_args.kwargs["options"],
            {"num_predict": 128, "temperature": 0.2},
        )
        client.aclose.assert_awaited_once()

    async def test_chat_stream_maps_open_failure_before_sse_headers(self) -> None:
        with patch(
            "app.module.chat.view.ai_service.open_chat_stream",
            new=AsyncMock(side_effect=AIConnectionError("private upstream detail")),
        ):
            response = await self.client.post(
                "/api/v1/chat/stream",
                json={"messages": [{"role": "user", "content": "Xin chào."}]},
            )

        self.assertEqual(response.status_code, 503)
        self.assertNotIn("private upstream detail", response.text)

    async def test_chat_stream_emits_safe_error_after_partial_content(self) -> None:
        ollama_response = httpx.Response(
            200,
            stream=_AsyncByteStream([
                '{"message":{"content":"Một phần"},"done":false}\n'.encode(),
                b"{invalid-json}\n",
            ]),
        )
        with patch(
            "app.module.chat.view.ai_service.open_chat_stream",
            new=AsyncMock(return_value=(AsyncMock(), ollama_response)),
        ):
            response = await self.client.post(
                "/api/v1/chat/stream",
                json={"messages": [{"role": "user", "content": "Xin chào."}]},
            )

        self.assertEqual(response.status_code, 200)
        self.assertIn('event: token\ndata: {"text":"Một phần"}', response.text)
        self.assertIn("event: error", response.text)
        self.assertIn("Ollama chưa trả về phản hồi hợp lệ.", response.text)
        self.assertNotIn("invalid-json", response.text)

    async def test_legacy_chat_log_keeps_its_success_shape(self) -> None:
        with patch(
            "app.module.chat.view.ai_service.generate",
            new=AsyncMock(return_value={"answer": "Phản hồi cũ."}),
        ):
            response = await self.client.post(
                "/api/v1/chat_log_ai",
                json={"prompt": "Xin chào."},
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"response": "Phản hồi cũ."})

    async def test_code_runner_forwards_supported_language_and_output(self) -> None:
        result = {
            "status": {"id": 3, "description": "Accepted"},
            "stdout": "Xin chao\n",
            "stderr": "",
            "compile_output": "",
            "message": "",
            "time": "0.01",
            "memory": 2048,
        }
        with patch("app.module.code.view.judge0_service.run", new=AsyncMock(return_value=result)) as run:
            response = await self.client.post(
                "/api/v1/code/run",
                json={"language": "python", "source_code": "print('Xin chao')", "stdin": ""},
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), result)
        run.assert_awaited_once_with(
            language="python",
            source_code="print('Xin chao')",
            stdin="",
        )

    async def test_code_runner_rejects_other_languages(self) -> None:
        response = await self.client.post(
            "/api/v1/code/run",
            json={"language": "javascript", "source_code": "alert(1)"},
        )

        self.assertEqual(response.status_code, 422)


class OllamaStreamTransportTests(unittest.IsolatedAsyncioTestCase):
    async def test_open_chat_stream_sets_stream_and_think_options(self) -> None:
        service = OllamaService(base_url="http://ollama", model="test-model", timeout=15)
        request = object()
        response = httpx.Response(
            200,
            request=httpx.Request("POST", "http://ollama/api/chat"),
            stream=_AsyncByteStream([]),
        )
        client = AsyncMock()
        client.build_request = Mock(return_value=request)
        client.send = AsyncMock(return_value=response)

        with patch(
            "app.service.ai.ollama_service.httpx.AsyncClient",
            return_value=client,
        ):
            opened_client, opened_response = await service.open_chat_stream(
                [{"role": "user", "content": "Xin chào."}],
                think=False,
            )

        self.assertIs(opened_client, client)
        self.assertIs(opened_response, response)
        client.build_request.assert_called_once_with(
            method="POST",
            url="http://ollama/api/chat",
            json={
                "model": "test-model",
                "messages": [{"role": "user", "content": "Xin chào."}],
                "stream": True,
                "think": False,
            },
        )
        client.send.assert_awaited_once_with(request, stream=True)
        await response.aclose()
        await client.aclose()


if __name__ == "__main__":
    unittest.main()
