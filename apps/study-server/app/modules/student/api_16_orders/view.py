from __future__ import annotations

import logging
from decimal import Decimal, InvalidOperation
from typing import Any

from app.core.config import get_settings
from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.student.api_16_orders.models import Order
from app.modules.student.api_16_orders.query import (
    FIND_ORDER_COURSE,
    GET_OWNED_ORDER,
    INSERT_ORDER,
)
from app.modules.student.api_16_orders.validate import validate_order_request
from app.modules.student.learning_extensions.validate import validate_read
from app.utils.auth import validate_current_user_request
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def create_order(
    *, authorization: str | None, payload: Any, db: Session, trace_id: str
) -> dict[str, Any] | JSONResponse:
    validated = validate_order_request(authorization, payload, trace_id=trace_id)
    if isinstance(validated, JSONResponse):
        return validated
    user_id, body = validated
    # Chỉ có nhà cung cấp thử nghiệm được bật tường minh ở local/test.
    settings = get_settings()
    if (
        body.payment_provider != "LOCAL_TEST"
        or not settings.local_test_payments_enabled
        or settings.app_env not in ("local", "test")
    ):
        return error_response(
            status_code=503,
            business_code="DESIGN_DEPENDENCY_UNAVAILABLE",
            message="Payment provider is unavailable.",
            trace_id=trace_id,
        )
    try:
        course = query_one(db, FIND_ORDER_COURSE, {"course_id": body.course_id})
        if course is None or str(course.get("status", "")).upper() != "PUBLISHED":
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Course is not eligible for a paid order.",
                trace_id=trace_id,
            )
        amount = Decimal(str(course.get("price", "0")))
        if not amount.is_finite() or amount <= 0:
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Course is not eligible for a paid order.",
                trace_id=trace_id,
            )
        row = query_one(
            db,
            INSERT_ORDER,
            {
                "user_id": user_id,
                "course_id": body.course_id,
                "amount": amount,
                "payment_provider": body.payment_provider,
            },
        )
        if row is None:
            db.rollback()
            return _internal_error(trace_id)
        # Order PENDING trùng được dùng lại; giá/provider khác phải xác nhận lại.
        if (
            Decimal(str(row["amount"])) != amount
            or row.get("payment_provider") != body.payment_provider
        ):
            db.rollback()
            return error_response(
                status_code=409,
                business_code="DESIGN_STATE_CONFLICT",
                message="Pending order has changed.",
                trace_id=trace_id,
            )
        order = Order.model_validate({**row, "test_mode": True})
        db.commit()
    except (SQLAlchemyError, ValidationError, InvalidOperation, TypeError):
        db.rollback()
        logger.exception("Create Order failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)
    return success_response(
        business_code="DESIGN_RESOURCE_CREATED",
        message="Order created.",
        trace_id=trace_id,
        data=order.model_dump(mode="json"),
    )


def _internal_error(trace_id: str) -> JSONResponse:
    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Order could not be created.",
        trace_id=trace_id,
    )


# API #108 payment_providers
def get_payment_providers(
    *, authorization: str | None, trace_id: str
) -> dict[str, Any] | JSONResponse:
    """Công bố provider khả dụng cho Student, không thực hiện thanh toán."""
    auth = validate_current_user_request(authorization, role="STUDENT", trace_id=trace_id)
    if isinstance(auth, JSONResponse):
        return auth
    settings = get_settings()
    enabled = settings.local_test_payments_enabled and settings.app_env in (
        "local",
        "test",
    )
    providers = (
        [
            {
                "code": "LOCAL_TEST",
                "label": "Thanh toán thử nghiệm local",
                "test_mode": True,
            }
        ]
        if enabled
        else []
    )
    return success_response(
        business_code="DESIGN_RESOURCE_RETRIEVED",
        message="Payment providers retrieved.",
        data={"providers": providers},
        trace_id=trace_id,
    )


# API #109 order_detail
def get_order_detail(
    *, authorization: str | None, order_id_raw: str | int, db: Session, trace_id: str
) -> dict[str, Any] | JSONResponse:
    """Đọc đơn hàng của chính Student; ID của người khác trả 404."""
    valid = validate_read(authorization, order_id_raw, trace_id=trace_id)
    if isinstance(valid, JSONResponse):
        return valid
    user_id, order_id = valid
    try:
        row = query_one(db, GET_OWNED_ORDER, {"user_id": user_id, "order_id": order_id})
        if row is None:
            return error_response(
                status_code=404,
                business_code="DESIGN_RESOURCE_NOT_FOUND",
                message="Order not found.",
                trace_id=trace_id,
            )
        result = Order.model_validate(
            {**row, "test_mode": row.get("payment_provider") == "LOCAL_TEST"}
        )
    except (SQLAlchemyError, ValidationError):
        db.rollback()
        return _internal_error(trace_id)
    return success_response(
        business_code="DESIGN_RESOURCE_RETRIEVED",
        message="Order retrieved.",
        data=result.model_dump(mode="json"),
        trace_id=trace_id,
    )
