from typing import Any

from fastapi import HTTPException

from app.module.code.model import CodeRunRequest
from app.service.code.judge0_service import (
    Judge0ConnectionError,
    Judge0ResponseError,
    Judge0TimeoutError,
    judge0_service,
)


async def run_code(code_run_request: CodeRunRequest) -> dict[str, Any]:
    try:
        return await judge0_service.run(
            language=code_run_request.language,
            source_code=code_run_request.source_code,
            stdin=code_run_request.stdin,
        )
    except Judge0ConnectionError as error:
        raise HTTPException(
            status_code=503,
            detail="Bộ chạy mã Sowi chưa sẵn sàng. Vui lòng thử lại sau ít phút.",
        ) from error
    except Judge0TimeoutError as error:
        raise HTTPException(
            status_code=504,
            detail="Bộ chạy mã xử lý quá thời gian cho phép.",
        ) from error
    except Judge0ResponseError as error:
        raise HTTPException(
            status_code=502,
            detail="Bộ chạy mã chưa trả về kết quả hợp lệ.",
        ) from error
