"""Accept a durable owner-bound CSV export operation for Admin directories."""

from __future__ import annotations

import json
import logging
from uuid import uuid4

from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_114_admin_directory_export.models import AdminDirectoryExportEnvelope
from app.modules.admin.api_114_admin_directory_export.query import INSERT_ADMIN_DIRECTORY_EXPORT
from app.modules.admin.api_114_admin_directory_export.validate import validate_admin_directory_export_request
from app.modules.shared.api_18_operations.models import Operation
from fastapi.encoders import jsonable_encoder
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def request_admin_directory_export(
    *,
    authorization: str | None,
    resource_value: str | None,
    filters_value: str | None,
    db: Session,
    trace_id: str,
) -> JSONResponse:
    """Commit a queued CSV job only after its Operation response validates."""

    validated = validate_admin_directory_export_request(
        authorization,
        resource_value=resource_value,
        filters_value=filters_value,
        trace_id=trace_id,
    )
    if isinstance(validated, JSONResponse):
        return validated
    owner_id, resource, filters = validated
    operation_id = uuid4()
    request_data = {
        "resource": resource,
        "filters": filters,
        "format": "CSV",
        "attempt": 0,
    }
    try:
        row = query_one(
            db,
            INSERT_ADMIN_DIRECTORY_EXPORT,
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
        envelope = AdminDirectoryExportEnvelope.model_validate(
            success_response(
                business_code="DESIGN_OPERATION_ACCEPTED",
                message="Directory export was accepted.",
                trace_id=trace_id,
                data=operation.model_dump(mode="json", exclude_none=True),
            )
        )
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        logger.error("Admin directory export acceptance failed; trace_id=%s", trace_id)
        return error_response(
            status_code=503,
            business_code="DESIGN_DEPENDENCY_UNAVAILABLE",
            message="Export queue is unavailable.",
            trace_id=trace_id,
        )
    except (TypeError, ValidationError):
        db.rollback()
        logger.error("Admin directory export Operation mapping failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Directory export could not be accepted.",
            trace_id=trace_id,
        )

    return JSONResponse(
        status_code=202,
        content=jsonable_encoder(envelope.model_dump(exclude_none=True)),
    )
