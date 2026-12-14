from __future__ import annotations

import logging
from collections.abc import Mapping
from datetime import UTC, datetime
from typing import Any

from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.shared.api_18_operations.models import ExportAsset, Operation
from app.modules.shared.api_18_operations.query import (
    FIND_NOTIFICATION_OPERATION,
    FIND_STUDY_EXPORT_OPERATION,
)
from app.modules.shared.api_18_operations.validate import validate_operation_request
from app.service.object_storage.upload import (
    UploadStorageUnavailableError,
    get_upload_storage_provider,
)
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def _internal_error(db: Session, *, trace_id: str) -> JSONResponse:
    """Rollback poll transaction rồi trả lỗi Operation an toàn."""

    try:
        db.rollback()
    except SQLAlchemyError:
        logger.error("Operation rollback failed; trace_id=%s", trace_id)
    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Operation could not be retrieved.",
        trace_id=trace_id,
    )


def _map_export_result(row: dict[str, Any], *, trace_id: str) -> dict[str, Any] | JSONResponse:
    """Gắn URL ký 300 giây cho artifact còn giữ và bỏ URL khi đã hết retention."""

    result = row.get("result")
    if not isinstance(result, Mapping):
        logger.error("Export Operation result mapping failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Operation could not be retrieved.",
            trace_id=trace_id,
        )
    expires_at = row.get("export_expires_at")
    export_format = row.get("export_format")
    storage_key = row.get("export_storage_key")
    if row.get("export_asset_id") is None:
        # Retention cleanup may remove the bytes while Operation history remains.
        return dict(result)
    if not isinstance(expires_at, datetime) or export_format not in {"CSV", "XLSX", "PDF"}:
        logger.error("Export asset mapping failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Operation could not be retrieved.",
            trace_id=trace_id,
        )
    now = datetime.now(UTC)
    comparable_expiry = (
        expires_at if expires_at.tzinfo is not None else expires_at.replace(tzinfo=UTC)
    )
    if comparable_expiry <= now:
        return dict(result)
    if not isinstance(storage_key, str) or not storage_key:
        logger.error("Export storage key mapping failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Operation could not be retrieved.",
            trace_id=trace_id,
        )
    try:
        # Tạo URL ngắn hạn tại mỗi poll; DB chỉ giữ object key và expiry 24 giờ.
        download_url = get_upload_storage_provider().create_signed_url(
            storage_key=storage_key,
            expires_in=300,
        )
        asset = ExportAsset(
            download_url=download_url,
            format=export_format,
            expires_at=expires_at,
        )
    except UploadStorageUnavailableError:
        logger.error("Export asset signing failed; trace_id=%s", trace_id)
        return error_response(
            status_code=503,
            business_code="DESIGN_DEPENDENCY_UNAVAILABLE",
            message="Export download is temporarily unavailable.",
            trace_id=trace_id,
        )
    return asset.model_dump(mode="json")


def get_operation(
    *, authorization: str | None, operation_id_raw: str, db: Session, trace_id: str
) -> dict[str, Any] | JSONResponse:
    """Trả owner-bound Operation notification hoặc community export theo UUID."""

    # Validate role và UUID trước khi query bất kỳ Operation table nào.
    validated = validate_operation_request(authorization, operation_id_raw, trace_id=trace_id)
    if isinstance(validated, JSONResponse):
        return validated
    owner_id, operation_id = validated
    try:
        # Giữ nguyên đường đọc notification hiện có để schema export không ảnh hưởng flow cũ.
        row = query_one(
            db, FIND_NOTIFICATION_OPERATION, {"operation_id": operation_id, "owner_id": owner_id}
        )
        is_export = False
        if row is None:
            # Tìm durable Study Operation chỉ khi notification operation không khớp.
            row = query_one(
                db,
                FIND_STUDY_EXPORT_OPERATION,
                {"operation_id": operation_id, "owner_id": owner_id},
            )
            is_export = row is not None
        if row is None:
            return error_response(
                status_code=404,
                business_code="DESIGN_RESOURCE_NOT_FOUND",
                message="Operation not found.",
                trace_id=trace_id,
            )
        if is_export:
            # Queued/running operation chưa có result để ký hoặc dựng ExportAsset.
            if row.get("result") is None:
                export_result = None
            else:
                export_result = _map_export_result(row, trace_id=trace_id)
                if isinstance(export_result, JSONResponse):
                    db.rollback()
                    return export_result
            operation_values = {
                key: value for key, value in row.items() if not key.startswith("export_")
            }
            operation_values["result"] = export_result
            operation = Operation.model_validate(operation_values)
        else:
            operation = Operation.model_validate({**row, "kind": "NOTIFICATION_DISPATCH"})
    except (SQLAlchemyError, ValidationError, TypeError):
        return _internal_error(db, trace_id=trace_id)
    # Serialize UUID/datetime through the shared envelope with the existing code.
    return success_response(
        business_code="DESIGN_OPERATION_RETRIEVED",
        message="Operation retrieved.",
        trace_id=trace_id,
        data=operation.model_dump(mode="json", exclude_none=True),
    )
