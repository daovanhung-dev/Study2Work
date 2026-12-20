from fastapi import APIRouter, Header
from fastapi.responses import StreamingResponse

from app.module.chat.chat import ChatLogRequest, chat_log_ai
from app.module.chat.model import SowiChatRequest
from app.module.chat.view import sowi_chat, sowi_chat_stream
from app.module.code.model import CodeRunRequest
from app.module.code.view import run_code

router = APIRouter(
    prefix="/api/v1",
    tags=["api v1"],
)
@router.post("/chat_log_ai")
async def chat_log_ai_router(chat_log_request: ChatLogRequest) -> dict[str, str]:
    return await chat_log_ai(chat_log_request=chat_log_request)


@router.post("/chat")
async def sowi_chat_router(
    sowi_chat_request: SowiChatRequest,
    authorization: str | None = Header(default=None),
) -> dict[str, str]:
    return await sowi_chat(
        sowi_chat_request=sowi_chat_request,
        study_authorization=authorization,
    )


@router.post("/chat/stream")
async def sowi_chat_stream_router(
    sowi_chat_request: SowiChatRequest,
    authorization: str | None = Header(default=None),
) -> StreamingResponse:
    return await sowi_chat_stream(
        sowi_chat_request=sowi_chat_request,
        study_authorization=authorization,
    )


@router.post("/code/run")
async def run_code_router(code_run_request: CodeRunRequest) -> dict[str, object]:
    return await run_code(code_run_request=code_run_request)
