from __future__ import annotations

import os
from typing import Any

import httpx


class Judge0ConnectionError(Exception):
    """Không thể kết nối tới bộ chạy Judge0 cục bộ."""


class Judge0TimeoutError(Exception):
    """Judge0 không trả kết quả trong thời gian cho phép."""


class Judge0ResponseError(Exception):
    """Judge0 trả về HTTP hoặc JSON không hợp lệ."""


class Judge0Service:
    """Gửi mã nguồn tới Judge0 thay vì chạy mã trong tiến trình AI Server."""

    def __init__(
        self,
        base_url: str | None = None,
        auth_header: str | None = None,
        auth_token: str | None = None,
        timeout: float | None = None,
    ) -> None:
        self.base_url = (
            base_url or os.getenv("JUDGE0_API_URL", "http://127.0.0.1:2358")
        ).rstrip("/")
        header_name = auth_header or os.getenv("JUDGE0_AUTHN_HEADER", "X-Auth-Token")
        token = auth_token if auth_token is not None else os.getenv("JUDGE0_AUTHN_TOKEN", "")
        self.headers = {header_name: token} if token else {}
        self.timeout = timeout if timeout is not None else float(os.getenv("JUDGE0_TIMEOUT", "30"))

    async def run(self, *, language: str, source_code: str, stdin: str = "") -> dict[str, Any]:
        language_id = await self._language_id(language)
        submission = await self._request(
            "POST",
            "/submissions",
            params={"base64_encoded": "false", "wait": "true"},
            json={
                "language_id": language_id,
                "source_code": source_code,
                "stdin": stdin,
            },
        )

        if not isinstance(submission, dict) or not isinstance(submission.get("status"), dict):
            raise Judge0ResponseError("Judge0 không trả về trạng thái bài chạy.")

        return {
            "status": submission.get("status"),
            "stdout": submission.get("stdout") or "",
            "stderr": submission.get("stderr") or "",
            "compile_output": submission.get("compile_output") or "",
            "message": submission.get("message") or "",
            "time": submission.get("time"),
            "memory": submission.get("memory"),
        }

    async def _language_id(self, language: str) -> int:
        languages = await self._request("GET", "/languages")
        if not isinstance(languages, list):
            raise Judge0ResponseError("Judge0 không trả về danh sách ngôn ngữ.")

        def matches(name: str) -> bool:
            normalized = name.strip().casefold()
            if language == "c":
                return normalized.startswith("c (")
            if language == "cpp":
                return normalized.startswith("c++")
            return normalized.startswith("python")

        candidates = [
            (item.get("id"), item.get("name"))
            for item in languages
            if isinstance(item, dict)
            and isinstance(item.get("id"), int)
            and isinstance(item.get("name"), str)
            and matches(item["name"])
        ]
        if not candidates:
            raise Judge0ResponseError(f"Judge0 chưa cài trình chạy cho ngôn ngữ {language}.")

        return max(candidates, key=lambda candidate: candidate[0])[0]

    async def _request(
        self,
        method: str,
        path: str,
        *,
        params: dict[str, str] | None = None,
        json: dict[str, Any] | None = None,
    ) -> Any:
        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                response = await client.request(
                    method=method,
                    url=f"{self.base_url}{path}",
                    headers=self.headers,
                    params=params,
                    json=json,
                )
            response.raise_for_status()
            return response.json()
        except httpx.ConnectError as error:
            raise Judge0ConnectionError("Không thể kết nối tới Judge0.") from error
        except httpx.TimeoutException as error:
            raise Judge0TimeoutError("Judge0 xử lý quá thời gian cho phép.") from error
        except httpx.HTTPError as error:
            raise Judge0ResponseError("Judge0 trả về lỗi HTTP.") from error
        except ValueError as error:
            raise Judge0ResponseError("Judge0 trả về JSON không hợp lệ.") from error


judge0_service = Judge0Service()
