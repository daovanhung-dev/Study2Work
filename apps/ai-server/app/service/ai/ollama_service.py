from __future__ import annotations

import os
from typing import Any, Literal

import httpx

MessageRole = Literal["system", "user", "assistant"]


class AIConnectionError(Exception):
    """Không thể kết nối tới Ollama AI Server."""


class AITimeoutError(Exception):
    """Ollama xử lý quá thời gian cho phép."""


class AIResponseError(Exception):
    """Ollama trả về HTTP hoặc JSON không hợp lệ."""


class OllamaService:
    """Đối tượng dùng chung để gọi Ollama từ service, use case hoặc API."""

    def __init__(
        self,
        base_url: str | None = None,
        model: str | None = None,
        timeout: float | None = None,
    ) -> None:
        configured_base_url = (
            base_url
            or os.getenv(
                "OLLAMA_BASE_URL",
                "http://127.0.0.1:11434",
            )
            or "http://127.0.0.1:11434"
        )
        self.base_url = configured_base_url.rstrip("/")

        self.model = model or os.getenv(
            "OLLAMA_MODEL",
            "qwen3.5:2b-q4_K_M",
        )

        self.timeout = timeout if timeout is not None else float(os.getenv("OLLAMA_TIMEOUT", "180"))

    async def generate(
        self,
        prompt: str,
        *,
        system: str | None = None,
        model: str | None = None,
        options: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Gửi một prompt tới endpoint /api/generate."""

        payload: dict[str, Any] = {
            "model": model or self.model,
            "prompt": prompt,
            "stream": False,
        }

        if system:
            payload["system"] = system

        if options:
            payload["options"] = options

        data = await self._request(
            method="POST",
            endpoint="/api/generate",
            json=payload,
        )

        return {
            "model": data.get("model", model or self.model),
            "answer": data.get("response", ""),
            "done": data.get("done", False),
            "raw": data,
        }

    async def chat(
        self,
        messages: list[dict[str, str]],
        *,
        model: str | None = None,
        think: bool | None = None,
        options: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Gửi danh sách messages tới endpoint /api/chat."""

        payload: dict[str, Any] = {
            "model": model or self.model,
            "messages": messages,
            "stream": False,
        }

        if options:
            payload["options"] = options
        if think is not None:
            payload["think"] = think

        data = await self._request(
            method="POST",
            endpoint="/api/chat",
            json=payload,
        )

        message = data.get("message") or {}

        return {
            "model": data.get("model", model or self.model),
            "role": message.get("role", "assistant"),
            "answer": message.get("content", ""),
            "done": data.get("done", False),
            "raw": data,
        }

    async def open_chat_stream(
        self,
        messages: list[dict[str, str]],
        *,
        model: str | None = None,
        think: bool | None = None,
        options: dict[str, Any] | None = None,
    ) -> tuple[httpx.AsyncClient, httpx.Response]:
        """Mở phản hồi NDJSON từ Ollama và trả client/response còn hoạt động."""

        payload: dict[str, Any] = {
            "model": model or self.model,
            "messages": messages,
            "stream": True,
        }

        if options:
            payload["options"] = options
        if think is not None:
            payload["think"] = think

        client = httpx.AsyncClient(timeout=self.timeout)
        response: httpx.Response | None = None

        try:
            request = client.build_request(
                method="POST",
                url=f"{self.base_url}/api/chat",
                json=payload,
            )
            response = await client.send(request, stream=True)
            response.raise_for_status()
            return client, response
        except httpx.ConnectError as exc:
            if response is not None:
                await response.aclose()
            await client.aclose()
            raise AIConnectionError(
                f"Không kết nối được tới Ollama tại {self.base_url}.",
            ) from exc
        except httpx.TimeoutException as exc:
            if response is not None:
                await response.aclose()
            await client.aclose()
            raise AITimeoutError(
                f"Ollama không phản hồi trong {self.timeout} giây.",
            ) from exc
        except httpx.HTTPStatusError as exc:
            if response is not None:
                await response.aclose()
            await client.aclose()
            raise AIResponseError(
                f"Ollama trả về HTTP {exc.response.status_code}.",
            ) from exc
        except httpx.RequestError as exc:
            if response is not None:
                await response.aclose()
            await client.aclose()
            raise AIConnectionError(
                f"Kết nối tới Ollama tại {self.base_url} đã bị gián đoạn.",
            ) from exc
        except BaseException:
            if response is not None:
                await response.aclose()
            await client.aclose()
            raise

    async def model_is_available(self) -> bool:
        """Kiểm tra trong thời gian ngắn rằng Ollama đang có model được cấu hình."""

        timeout = httpx.Timeout(3.0, connect=1.0)
        try:
            async with httpx.AsyncClient(timeout=timeout) as client:
                response = await client.get(f"{self.base_url}/api/tags")
            response.raise_for_status()
            payload = response.json()
        except (httpx.HTTPError, ValueError, TypeError):
            return False

        models = payload.get("models") if isinstance(payload, dict) else None
        if not isinstance(models, list):
            return False
        return any(
            isinstance(model, dict)
            and isinstance(model.get("name"), str)
            and model["name"].strip() == self.model
            for model in models
        )

    async def list_models(self) -> list[str]:
        """Lấy danh sách model đang có trên Ollama Server."""

        data = await self._request(
            method="GET",
            endpoint="/api/tags",
        )

        return [
            item["name"]
            for item in data.get("models", [])
            if isinstance(item, dict) and item.get("name")
        ]

    async def health_check(self) -> dict[str, Any]:
        """Kiểm tra kết nối và trả về danh sách model."""

        models = await self.list_models()

        return {
            "available": True,
            "base_url": self.base_url,
            "default_model": self.model,
            "models": models,
        }

    async def _request(
        self,
        *,
        method: str,
        endpoint: str,
        json: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        try:
            async with httpx.AsyncClient(
                timeout=self.timeout,
            ) as client:
                response = await client.request(
                    method=method,
                    url=f"{self.base_url}{endpoint}",
                    json=json,
                )

            response.raise_for_status()

            data = response.json()

            if not isinstance(data, dict):
                raise AIResponseError(
                    "Ollama trả về JSON không đúng định dạng object.",
                )

            return data

        except httpx.ConnectError as exc:
            raise AIConnectionError(
                f"Không kết nối được tới Ollama tại {self.base_url}.",
            ) from exc

        except httpx.TimeoutException as exc:
            raise AITimeoutError(
                f"Ollama không phản hồi trong {self.timeout} giây.",
            ) from exc

        except httpx.HTTPStatusError as exc:
            raise AIResponseError(
                f"Ollama trả về HTTP {exc.response.status_code}: {exc.response.text}"
            ) from exc

        except ValueError as exc:
            raise AIResponseError(
                "Ollama trả về JSON không hợp lệ.",
            ) from exc


ai_service = OllamaService()
