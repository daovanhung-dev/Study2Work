"""Xác thực và ghi durable Operation cho yêu cầu export API #103."""

from __future__ import annotations

import json
import logging
from uuid import uuid4

from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_103_admin_reports_community_impact_export.models import (
    CommunityExportOperationEnvelope,
)
from app.modules.admin.api_103_admin_reports_community_impact_export.query import (
    INSERT_COMMUNITY_EXPORT_OPERATION,
)
from app.modules.admin.api_103_admin_reports_community_impact_export.validate import (
    validate_community_export_request,
)
from app.modules.shared.api_18_operations.models import Operation
from fastapi.encoders import jsonable_encoder
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


# API #103 admin_reports_community_impact_export
def request_community_impact_export(
    *,
    authorization: str | None,
    filters_value: str | None,
    format_value: str | None,
    db: Session,
    trace_id: str,
) -> JSONResponse:
    """Xác thực ADMIN, chuẩn hóa filters rồi commit một Operation mới trước HTTP 202."""

    # Kiểm tra role và toàn bộ input trước khi tạo durable job.
    validated = validate_community_export_request(
        authorization,
        filters_value=filters_value,
        format_value=format_value,
        trace_id=trace_id,
    )
    if isinstance(validated, JSONResponse):
        return validated
    owner_id, community_query, export_format = validated
    operation_id = uuid4()
    request_data = {
        "filters": {
            "from": community_query.period.from_date.isoformat(),
            "to": community_query.period.to_date.isoformat(),
            "segment": community_query.segment,
        },
        "format": export_format,
        "attempt": 0,
    }

    try:
        # Chỉ trả 202 khi INSERT Operation đã có projection và commit bền vững.
        row = query_one(
            db,
            INSERT_COMMUNITY_EXPORT_OPERATION,
            {
                "id": operation_id,
                "owner_id": owner_id,
                "request_data": json.dumps(request_data, separators=(",", ":")),
            },
        )
        if row is None:
            db.rollback()
            return error_response(
                status_code=503,
                business_code="DESIGN_DEPENDENCY_UNAVAILABLE",
                message="Export queue is unavailable.",
                trace_id=trace_id,
            )
        operation = Operation.model_validate(row)
        envelope = CommunityExportOperationEnvelope.model_validate(
            success_response(
                business_code="DESIGN_OPERATION_ACCEPTED",
                message="Community impact export was accepted.",
                trace_id=trace_id,
                data=operation.model_dump(mode="json", exclude_none=True),
            )
        )
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        logger.error("Community impact export acceptance failed; trace_id=%s", trace_id)
        return error_response(
            status_code=503,
            business_code="DESIGN_DEPENDENCY_UNAVAILABLE",
            message="Export queue is unavailable.",
            trace_id=trace_id,
        )
    except (TypeError, ValidationError):
        db.rollback()
        logger.error("Community impact export Operation mapping failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Community report export could not be accepted.",
            trace_id=trace_id,
        )

    # Giữ HTTP status 202 để client bắt đầu poll Operation qua API #18.
    return JSONResponse(
        status_code=202, content=jsonable_encoder(envelope.model_dump(exclude_none=True))
    )
