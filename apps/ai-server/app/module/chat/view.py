import json
from collections.abc import AsyncIterator
from typing import Any

import httpx
from fastapi import HTTPException
from fastapi.responses import StreamingResponse

from app.module.chat.model import ChatLogRequest, SowiChatRequest
from app.service.ai.ollama_service import (
    AIConnectionError,
    AIResponseError,
    AITimeoutError,
    ai_service,
)


async def chat_log_ai(
    chat_log_request: ChatLogRequest
) -> dict[str, Any]:
    try:
        result = await ai_service.generate(prompt=chat_log_request.prompt)
    except (AIConnectionError, AITimeoutError, AIResponseError) as error:
        raise map_ai_error(error) from error

    return {
        "response": result["answer"]
    }


SOWI_SYSTEM_PROMPT = """Bạn là Sowi, trợ lý AI học tập của Study2Work.
Trả lời bằng tiếng Việt rõ ràng, thân thiện và phù hợp với người học, mentor hoặc quản trị viên Study2Work.
Giải thích từng bước, ưu tiên gợi ý giúp người dùng tự hiểu và tự sửa bài.
Bạn chỉ biết nội dung người dùng gửi trong cuộc trò chuyện; không khẳng định đã xem khóa học, tài khoản hay dữ liệu Study2Work.
Khi hỗ trợ C, C++ hoặc Python, nêu rõ giả định và cảnh báo lỗi có thể ảnh hưởng tới kết quả chạy.
"""


def build_sowi_messages(sowi_chat_request: SowiChatRequest) -> list[dict[str, str]]:
    return [
        {"role": "system", "content": SOWI_SYSTEM_PROMPT},
        *[
            {"role": message.role, "content": message.content}
            for message in sowi_chat_request.messages
        ],
    ]


async def sowi_chat(sowi_chat_request: SowiChatRequest) -> dict[str, Any]:
    messages = build_sowi_messages(sowi_chat_request)

    try:
        result = await ai_service.chat(messages=messages, think=False)
    except (AIConnectionError, AITimeoutError, AIResponseError) as error:
        raise map_ai_error(error) from error

    return {"response": result["answer"]}


async def sowi_chat_stream(sowi_chat_request: SowiChatRequest) -> StreamingResponse:
    messages = build_sowi_messages(sowi_chat_request)

    try:
        client, response = await ai_service.open_chat_stream(messages=messages, think=False)
    except (AIConnectionError, AITimeoutError, AIResponseError) as error:
        raise map_ai_error(error) from error

    async def events() -> AsyncIterator[bytes]:
        try:
            async for line in response.aiter_lines():
                if not line:
                    continue

                try:
                    payload = json.loads(line)
                except json.JSONDecodeError as error:
                    raise AIResponseError("Ollama trả về một phần stream không hợp lệ.") from error

                if not isinstance(payload, dict):
                    raise AIResponseError("Ollama trả về một phần stream không hợp lệ.")
                if payload.get("error"):
                    raise AIResponseError("Ollama không thể hoàn tất câu trả lời.")

                message = payload.get("message")
                if message is not None and not isinstance(message, dict):
                    raise AIResponseError("Ollama trả về một phần stream không hợp lệ.")

                content = (message or {}).get("content", "")
                if not isinstance(content, str):
                    raise AIResponseError("Ollama trả về một phần stream không hợp lệ.")
                if content:
                    yield _sse_event("token", {"text": content})

                if payload.get("done") is True:
                    yield _sse_event("done", {})
                    return

            raise AIResponseError("Ollama đã kết thúc stream trước khi hoàn tất.")
        except (AIConnectionError, AITimeoutError, AIResponseError) as error:
            yield _sse_event("error", {"message": map_ai_error(error).detail})
        except httpx.TimeoutException:
            yield _sse_event("error", {"message": map_ai_error(AITimeoutError()).detail})
        except httpx.RequestError:
            yield _sse_event("error", {"message": map_ai_error(AIConnectionError()).detail})
        except Exception as error:
            yield _sse_event("error", {"message": map_ai_error(AIResponseError(str(error))).detail})
        finally:
            await response.aclose()
            await client.aclose()

    return StreamingResponse(
        events(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache, no-transform",
            "X-Accel-Buffering": "no",
        },
    )


def _sse_event(event: str, payload: dict[str, str]) -> bytes:
    data = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    return f"event: {event}\ndata: {data}\n\n".encode("utf-8")


def map_ai_error(error: Exception) -> HTTPException:
    if isinstance(error, AIConnectionError):
        return HTTPException(status_code=503, detail="Dịch vụ AI Sowi hiện chưa kết nối được tới Ollama.")
    if isinstance(error, AITimeoutError):
        return HTTPException(status_code=504, detail="Ollama xử lý quá thời gian cho phép. Vui lòng thử lại.")
    return HTTPException(status_code=502, detail="Ollama chưa trả về phản hồi hợp lệ.")
