"""Chạy worker DB-backed cho Community Impact export Operations."""

from __future__ import annotations

import argparse
import hashlib
import json
import logging
import time
from collections.abc import Mapping
from datetime import datetime
from io import BytesIO
from typing import Any
from uuid import uuid4

from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

from app.core.database import get_session_factory, query_many, query_one
from app.modules.admin.api_102_admin_reports_community_impact.validate import (
    normalize_community_impact_filters,
)
from app.modules.admin.api_102_admin_reports_community_impact.view import (
    build_community_impact_report,
)
from app.modules.admin.api_114_admin_directory_export.query import (
    COUNT_ADMIN_EXPORT_COURSES,
    COUNT_ADMIN_EXPORT_USERS,
    LIST_ADMIN_EXPORT_COURSES,
    LIST_ADMIN_EXPORT_USERS,
)
from app.service.object_storage.upload import (
    UploadStorageProvider,
    UploadStorageUnavailableError,
    get_upload_storage_provider,
)
from app.service.report_export.query import (
    CLAIM_NEXT_COMMUNITY_EXPORT,
    COMPLETE_COMMUNITY_EXPORT,
    DELETE_EXPIRED_COMMUNITY_EXPORT_ASSET,
    FAIL_EXHAUSTED_COMMUNITY_EXPORTS,
    FIND_EXPIRED_COMMUNITY_EXPORT_ASSET,
    INSERT_COMMUNITY_EXPORT_ASSET,
    REQUEUE_OR_FAIL_COMMUNITY_EXPORT,
)
from app.service.report_export.render import render_community_impact_export
from app.service.report_export.render import render_admin_directory_csv

logger = logging.getLogger(__name__)
MAX_EXPORT_ATTEMPTS = 3
MAX_ADMIN_DIRECTORY_EXPORT_ROWS = 100_000


def _record_failure(db: Session, *, operation_id: Any, attempt: int) -> None:
    """Requeue tạm thời tối đa ba lượt rồi ghi trạng thái FAILED an toàn."""

    try:
        # Giữ lỗi chung trong result và không ghi SQL, storage key hoặc stack trace.
        query_one(
            db,
            REQUEUE_OR_FAIL_COMMUNITY_EXPORT,
            {
                "operation_id": operation_id,
                "attempt": attempt,
                "max_attempts": MAX_EXPORT_ATTEMPTS,
                "failure_result": json.dumps(
                    {
                        "reason": "EXPORT_FAILED",
                        "message": "Export could not be generated.",
                    }
                ),
            },
        )
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        logger.error("Community export failure state could not be persisted")


def _delete_uploaded_safely(storage: UploadStorageProvider, *, storage_key: str) -> None:
    """Xóa object tải lên khi metadata persistence thất bại."""

    try:
        storage.delete(storage_key=storage_key)
    except UploadStorageUnavailableError:
        logger.error("Community export orphan cleanup failed")


def _process_admin_directory_export(
    db: Session,
    *,
    job: Mapping[str, Any],
    request_data: Mapping[str, Any],
    attempt: int,
    storage: UploadStorageProvider,
) -> None:
    """Generate a bounded, formula-safe CSV for an Admin users or courses export."""

    operation_id = job.get("id")
    resource = request_data.get("resource")
    filters = request_data.get("filters")
    if resource not in {"users", "courses"} or not isinstance(filters, Mapping):
        _record_failure(db, operation_id=operation_id, attempt=attempt)
        return

    q = filters.get("q")
    params: dict[str, Any] = {
        "q": q if isinstance(q, str) and q else None,
        "q_pattern": f"%{q}%" if isinstance(q, str) and q else None,
        "status": filters.get("status") if isinstance(filters.get("status"), str) else None,
    }
    if resource == "users":
        role = filters.get("role")
        params["role"] = role if isinstance(role, str) else None
        count_query = COUNT_ADMIN_EXPORT_USERS
        list_query = LIST_ADMIN_EXPORT_USERS
    else:
        mentor = filters.get("mentor")
        category = filters.get("category")
        if mentor is not None and (type(mentor) is not int or not 1 <= mentor <= 2**63 - 1):
            _record_failure(db, operation_id=operation_id, attempt=attempt)
            return
        if category is not None and (type(category) is not int or not 1 <= category <= 2**63 - 1):
            _record_failure(db, operation_id=operation_id, attempt=attempt)
            return
        params.update({"mentor": mentor, "category": category})
        count_query = COUNT_ADMIN_EXPORT_COURSES
        list_query = LIST_ADMIN_EXPORT_COURSES

    try:
        count_row = query_one(db, count_query, params)
        total = count_row.get("total") if isinstance(count_row, Mapping) else None
        if type(total) is not int or total < 0 or total > MAX_ADMIN_DIRECTORY_EXPORT_ROWS:
            db.rollback()
            _record_failure(db, operation_id=operation_id, attempt=attempt)
            return
        rows = query_many(
            db,
            list_query,
            {**params, "limit": MAX_ADMIN_DIRECTORY_EXPORT_ROWS + 1},
        )
        if not isinstance(rows, list) or len(rows) != total:
            db.rollback()
            _record_failure(db, operation_id=operation_id, attempt=attempt)
            return
    except SQLAlchemyError:
        db.rollback()
        logger.error("Admin directory export query failed; operation_id=%s", operation_id)
        _record_failure(db, operation_id=operation_id, attempt=attempt)
        return

    storage_key = f"study-exports/admin-directory/{operation_id}/{resource}.csv"
    uploaded = False
    try:
        file_bytes, content_type = render_admin_directory_csv(resource, rows)
        checksum = hashlib.sha256(file_bytes).hexdigest()
        storage.upload(
            storage_key=storage_key,
            file_obj=BytesIO(file_bytes),
            content_type=content_type,
        )
        uploaded = True
        asset = query_one(
            db,
            INSERT_COMMUNITY_EXPORT_ASSET,
            {
                "id": uuid4(),
                "operation_id": operation_id,
                "format": "CSV",
                "storage_key": storage_key,
                "checksum_sha256": checksum,
                "size_bytes": len(file_bytes),
            },
        )
        if not isinstance(asset, Mapping) or not isinstance(asset.get("expires_at"), datetime):
            raise RuntimeError("Export asset metadata was not returned.")
        result = {"format": "CSV", "expires_at": asset["expires_at"].isoformat()}
        completed = query_one(
            db,
            COMPLETE_COMMUNITY_EXPORT,
            {"operation_id": operation_id, "result": json.dumps(result, separators=(",", ":"))},
        )
        if completed is None:
            raise RuntimeError("Export Operation completion was not returned.")
        db.commit()
    except (UploadStorageUnavailableError, SQLAlchemyError, RuntimeError, TypeError, ValidationError):
        db.rollback()
        if uploaded:
            _delete_uploaded_safely(storage, storage_key=storage_key)
        _record_failure(db, operation_id=operation_id, attempt=attempt)
    except Exception:
        db.rollback()
        if uploaded:
            _delete_uploaded_safely(storage, storage_key=storage_key)
        logger.error("Admin directory export generation failed; operation_id=%s", operation_id)
        _record_failure(db, operation_id=operation_id, attempt=attempt)


def process_one_community_export(
    db: Session,
    *,
    storage: UploadStorageProvider | None = None,
) -> bool:
    """Claim rồi xử lý tối đa một job; trả True nếu có job được claim."""

    storage_provider = storage or get_upload_storage_provider()
    try:
        # SKIP LOCKED cho phép nhiều worker claim job khác nhau một cách an toàn.
        job = query_one(
            db,
            CLAIM_NEXT_COMMUNITY_EXPORT,
            {"max_attempts": MAX_EXPORT_ATTEMPTS},
        )
        if job is None:
            db.rollback()
            return False
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        logger.error("Community export claim failed")
        return False

    operation_id = job.get("id")
    request_data = job.get("request_data")
    attempt = request_data.get("attempt", 1) if isinstance(request_data, Mapping) else 1
    if type(attempt) is not int or attempt < 1:
        attempt = 1
    if job.get("kind") == "ADMIN_DIRECTORY_EXPORT":
        if not isinstance(request_data, Mapping):
            _record_failure(db, operation_id=operation_id, attempt=attempt)
            return True
        _process_admin_directory_export(
            db,
            job=job,
            request_data=request_data,
            attempt=attempt,
            storage=storage_provider,
        )
        return True
    if job.get("kind") not in {None, "COMMUNITY_IMPACT_EXPORT"}:
        _record_failure(db, operation_id=operation_id, attempt=attempt)
        return True
    if not isinstance(request_data, Mapping) or not isinstance(
        request_data.get("filters"), Mapping
    ):
        _record_failure(db, operation_id=operation_id, attempt=attempt)
        return True

    filters = request_data["filters"]
    normalized = normalize_community_impact_filters(
        from_value=filters.get("from") if isinstance(filters.get("from"), str) else None,
        to_value=filters.get("to") if isinstance(filters.get("to"), str) else None,
        segment_value=(filters.get("segment") if isinstance(filters.get("segment"), str) else None),
        trace_id="00000000-0000-0000-0000-000000000000",
    )
    export_format = request_data.get("format")
    if isinstance(normalized, JSONResponse) or export_format not in {"CSV", "XLSX", "PDF"}:
        _record_failure(db, operation_id=operation_id, attempt=attempt)
        return True

    # Tính report qua cùng service và metric query mà dashboard #102 đang sử dụng.
    report = build_community_impact_report(
        db,
        query=normalized,
        trace_id="00000000-0000-0000-0000-000000000000",
    )
    if isinstance(report, JSONResponse):
        _record_failure(db, operation_id=operation_id, attempt=attempt)
        return True

    storage_key = (
        f"study-exports/community-impact/{operation_id}/report.{str(export_format).lower()}"
    )
    uploaded = False
    try:
        # Sinh bytes theo format đã lưu trong durable request_data.
        file_bytes, content_type = render_community_impact_export(
            report,
            export_format=export_format,
        )
        checksum = hashlib.sha256(file_bytes).hexdigest()
        storage_provider.upload(
            storage_key=storage_key,
            file_obj=BytesIO(file_bytes),
            content_type=content_type,
        )
        uploaded = True

        # Lưu metadata expiry 24 giờ và result, rồi hoàn tất job atomically trong DB.
        asset = query_one(
            db,
            INSERT_COMMUNITY_EXPORT_ASSET,
            {
                "id": uuid4(),
                "operation_id": operation_id,
                "format": export_format,
                "storage_key": storage_key,
                "checksum_sha256": checksum,
                "size_bytes": len(file_bytes),
            },
        )
        if not isinstance(asset, Mapping) or not isinstance(asset.get("expires_at"), datetime):
            raise RuntimeError("Export asset metadata was not returned.")
        result = {
            "format": asset["format"],
            "expires_at": asset["expires_at"].isoformat(),
        }
        completed = query_one(
            db,
            COMPLETE_COMMUNITY_EXPORT,
            {
                "operation_id": operation_id,
                "result": json.dumps(result, separators=(",", ":")),
            },
        )
        if completed is None:
            raise RuntimeError("Export Operation completion was not returned.")
        db.commit()
    except (
        UploadStorageUnavailableError,
        SQLAlchemyError,
        RuntimeError,
        TypeError,
        ValidationError,
    ):
        db.rollback()
        if uploaded:
            _delete_uploaded_safely(storage_provider, storage_key=storage_key)
        _record_failure(db, operation_id=operation_id, attempt=attempt)
    except Exception:
        # Bắt lỗi renderer/provider ngoài các adapter đã chuẩn hóa và giữ response nội bộ an toàn.
        db.rollback()
        if uploaded:
            _delete_uploaded_safely(storage_provider, storage_key=storage_key)
        logger.error("Community export generation failed; operation_id=%s", operation_id)
        _record_failure(db, operation_id=operation_id, attempt=attempt)
    return True


def cleanup_one_expired_export(
    db: Session,
    *,
    storage: UploadStorageProvider | None = None,
) -> bool:
    """Xóa tối đa một object hết hạn và metadata để giữ retention 24 giờ."""

    storage_provider = storage or get_upload_storage_provider()
    try:
        # Khóa metadata để nhiều worker không cleanup cùng một asset đồng thời.
        asset = query_one(db, FIND_EXPIRED_COMMUNITY_EXPORT_ASSET, {})
        if asset is None:
            db.rollback()
            return False
        storage_key = asset.get("storage_key")
        if not isinstance(storage_key, str) or not storage_key:
            db.rollback()
            return False
        storage_provider.delete(storage_key=storage_key)
        deleted = query_one(
            db,
            DELETE_EXPIRED_COMMUNITY_EXPORT_ASSET,
            {"asset_id": asset.get("id")},
        )
        if deleted is None:
            db.rollback()
            return False
        db.commit()
    except (UploadStorageUnavailableError, SQLAlchemyError):
        db.rollback()
        logger.error("Expired community export cleanup failed")
        return False
    return True


def run_community_export_worker(*, poll_interval_seconds: float = 2.0) -> None:
    """Liên tục poll Study DB, chạy export job và dọn artifact hết hạn."""

    session_factory = get_session_factory()
    while True:
        db = session_factory()
        try:
            processed = process_one_community_export(db)
            cleaned = cleanup_one_expired_export(db)
            try:
                # Hoàn tất những job stale đã tiêu hết retry sau crash liên tục.
                query_one(
                    db,
                    FAIL_EXHAUSTED_COMMUNITY_EXPORTS,
                    {"max_attempts": MAX_EXPORT_ATTEMPTS},
                )
                db.commit()
            except SQLAlchemyError:
                db.rollback()
                logger.error("Stale community export reconciliation failed")
        finally:
            db.close()
        if not processed and not cleaned:
            time.sleep(poll_interval_seconds)


def main() -> None:
    """Khởi chạy worker liên tục hoặc chạy một vòng với tùy chọn --once."""

    parser = argparse.ArgumentParser(description="Study community impact export worker")
    parser.add_argument("--once", action="store_true", help="process one export/cleanup cycle")
    parser.add_argument("--poll-seconds", type=float, default=2.0)
    args = parser.parse_args()
    if args.once:
        db = get_session_factory()()
        try:
            process_one_community_export(db)
            cleanup_one_expired_export(db)
        finally:
            db.close()
        return
    run_community_export_worker(poll_interval_seconds=max(0.1, args.poll_seconds))


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    main()
