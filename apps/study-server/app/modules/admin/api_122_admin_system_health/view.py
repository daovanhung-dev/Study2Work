"""Đọc health hệ thống cho Admin bằng các probe chỉ đọc."""

from __future__ import annotations

import asyncio
import logging
import os
from datetime import UTC, datetime
from typing import Any, Literal
from urllib.parse import urlsplit

import httpx
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.concurrency import run_in_threadpool
from starlette.responses import JSONResponse

from app.core.responses import error_response, success_response
from app.service.object_storage.upload import (
    UploadStorageProvider,
    get_upload_storage_provider,
)
from app.utils.auth import validate_current_user_request

logger = logging.getLogger(__name__)
HealthStatus = Literal["AVAILABLE", "UNAVAILABLE", "NOT_CONFIGURED"]


def _health_check(key: str, name: str, status: HealthStatus, message: str) -> dict[str, str]:
    """Tạo projection health ổn định, không chứa exception hay cấu hình hạ tầng."""

    return {"key": key, "name": name, "status": status, "message": message}


def _check_database(db: Session) -> bool:
    """Chạy SELECT 1 và rollback lỗi để session không giữ transaction dở."""

    try:
        db.execute(text("SELECT 1"))
    except SQLAlchemyError:
        try:
            db.rollback()
        except SQLAlchemyError:
            logger.error("Admin system health database rollback failed")
        return False
    return True


def _check_object_storage(provider: UploadStorageProvider) -> bool | None:
    """Gọi HEAD bucket có timeout ngắn, không ghi hoặc xóa object."""

    try:
        return provider.health_check()
    except Exception:
        return False


def _internal_error(trace_id: str) -> JSONResponse:
    """Trả lỗi health chung mà không đưa thông tin hạ tầng ra client."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="System health could not be retrieved.",
        trace_id=trace_id,
    )


async def _check_ai_server(url: str | None) -> HealthStatus:
    """Gọi URL readiness phía máy chủ và chỉ chấp nhận trạng thái công khai đã định nghĩa."""

    health_url = (url or "").strip()
    if not health_url:
        return "NOT_CONFIGURED"
    parsed_url = urlsplit(health_url)
    if parsed_url.scheme not in {"http", "https"} or not parsed_url.netloc:
        return "UNAVAILABLE"

    timeout = httpx.Timeout(3.0, connect=1.0)
    try:
        async with httpx.AsyncClient(timeout=timeout, follow_redirects=False) as client:
            response = await client.get(health_url)
        if response.status_code != 200:
            return "UNAVAILABLE"
        payload = response.json()
    except (httpx.HTTPError, ValueError, TypeError):
        return "UNAVAILABLE"

    if isinstance(payload, dict) and payload.get("status") == "available":
        return "AVAILABLE"
    return "UNAVAILABLE"


async def get_admin_system_health(
    *,
    authorization: str | None,
    db: Session,
    trace_id: str,
    storage_provider: UploadStorageProvider | None = None,
    ai_health_url: str | None = None,
) -> dict[str, Any] | JSONResponse:
    """Xác thực ADMIN rồi đọc PostgreSQL, Sowi readiness và bucket bằng probe chỉ đọc."""

    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="System health could not be retrieved.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    provider = storage_provider or get_upload_storage_provider()
    configured_ai_url = ai_health_url if ai_health_url is not None else os.getenv(
        "AI_SERVER_HEALTH_URL"
    )
    try:
        database_available, storage_result, ai_status = await asyncio.gather(
            run_in_threadpool(_check_database, db),
            run_in_threadpool(_check_object_storage, provider),
            _check_ai_server(configured_ai_url),
        )
    except Exception:
        logger.error("Admin system health probe failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    storage_status: HealthStatus
    if storage_result is None:
        storage_status = "NOT_CONFIGURED"
        storage_message = "Chưa cấu hình Object Storage."
    elif storage_result:
        storage_status = "AVAILABLE"
        storage_message = "Object Storage sẵn sàng nhận yêu cầu."
    else:
        storage_status = "UNAVAILABLE"
        storage_message = "Object Storage chưa phản hồi."

    ai_message = {
        "AVAILABLE": "Sowi/Ollama sẵn sàng trả lời.",
        "UNAVAILABLE": "Sowi/Ollama chưa sẵn sàng.",
        "NOT_CONFIGURED": "Chưa cấu hình kiểm tra Sowi/Ollama.",
    }[ai_status]
    checks = [
        _health_check("study_api", "Study API", "AVAILABLE", "Study Server phản hồi."),
        _health_check(
            "database",
            "Cơ sở dữ liệu",
            "AVAILABLE" if database_available else "UNAVAILABLE",
            "Cơ sở dữ liệu sẵn sàng." if database_available else "Cơ sở dữ liệu chưa phản hồi.",
        ),
        _health_check("sowi", "Sowi / Ollama", ai_status, ai_message),
        _health_check("object_storage", "Object Storage", storage_status, storage_message),
    ]
    overall_status = (
        "HEALTHY" if all(check["status"] == "AVAILABLE" for check in checks) else "DEGRADED"
    )
    return success_response(
        business_code="DESIGN_RESOURCE_RETRIEVED",
        message="System health retrieved.",
        trace_id=trace_id,
        data={
            "checked_at": datetime.now(UTC).isoformat(),
            "overall_status": overall_status,
            "checks": checks,
        },
    )
