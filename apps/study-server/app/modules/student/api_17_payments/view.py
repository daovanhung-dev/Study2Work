from __future__ import annotations

import logging
from decimal import Decimal
from typing import Any
from uuid import uuid4

from app.core.config import get_settings
from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.student.api_17_payments.models import (
    CreatePaymentRequest,
    LocalPaymentResult,
)
from app.modules.student.api_17_payments.query import (
    FIND_ENROLLMENT,
    FIND_PAYMENT,
    INSERT_PAID_ENROLLMENT,
    INSERT_PAYMENT,
    INSERT_PROGRESS,
    LOCK_COURSE,
    LOCK_ORDER,
    MARK_ORDER_PAID,
)
from app.modules.student.api_17_payments.validate import validate_payment_request
from pydantic import ValidationError
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def create_payment(
    *,
    authorization: str | None,
    payload: CreatePaymentRequest,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Thanh toán thử nghiệm local theo order owner; lặp request không tạo giao dịch trùng."""
    # Xác thực Student và payload trước mọi side effect.
    validated = validate_payment_request(authorization, payload, trace_id=trace_id)
    if isinstance(validated, JSONResponse):
        return validated
    user_id, payload = validated
    settings = get_settings()
    # Không thể bật provider thử nghiệm ở staging/production, kể cả khi flag sai.
    if (
        payload.provider != "LOCAL_TEST"
        or not settings.local_test_payments_enabled
        or settings.app_env not in ("local", "test")
    ):
        return error_response(
            status_code=503,
            business_code="DESIGN_DEPENDENCY_UNAVAILABLE",
            message="Payment provider is unavailable.",
            trace_id=trace_id,
        )
    params = {"user_id": user_id, "order_id": payload.order_id}
    try:
        # Khóa đơn thuộc owner để mọi yêu cầu thanh toán của cùng order được tuần tự.
        order = query_one(db, LOCK_ORDER, params)
        if order is None:
            return error_response(
                status_code=404,
                business_code="DESIGN_RESOURCE_NOT_FOUND",
                message="Order not found.",
                trace_id=trace_id,
            )
        if order["payment_provider"] != "LOCAL_TEST":
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Provider does not match order.",
                trace_id=trace_id,
            )
        params.update({"course_id": order["course_id"], "amount": order["amount"]})
        course = query_one(db, LOCK_COURSE, params)
        payment = query_one(db, FIND_PAYMENT, params)
        enrollment = query_one(db, FIND_ENROLLMENT, params)
        # Kết quả đã commit được trả lại nguyên trạng; không thu/ghi thêm lần hai.
        if order["status"] == "PAID":
            if payment is None or enrollment is None:
                db.rollback()
                return _internal(trace_id)
        elif (
            order["status"] != "PENDING"
            or course is None
            or course["status"] != "PUBLISHED"
            or Decimal(str(course["price"])) != Decimal(str(order["amount"]))
        ):
            db.rollback()
            return error_response(
                status_code=409,
                business_code="DESIGN_STATE_CONFLICT",
                message="Order or course changed. Please review checkout.",
                trace_id=trace_id,
            )
        elif enrollment is not None:
            db.rollback()
            return error_response(
                status_code=409,
                business_code="DESIGN_STATE_CONFLICT",
                message="Already enrolled in this course.",
                trace_id=trace_id,
            )
        else:
            # Ghi payment, trạng thái order, enrollment và progress trong cùng transaction.
            payment = query_one(
                db,
                INSERT_PAYMENT,
                {**params, "transaction_code": "LOCAL-" + str(uuid4())},
            )
            marked = query_one(db, MARK_ORDER_PAID, params)
            enrollment = query_one(db, INSERT_PAID_ENROLLMENT, params)
            if payment is None or marked is None or enrollment is None:
                db.rollback()
                return _internal(trace_id)
            db.execute(text(INSERT_PROGRESS), params)
        result = LocalPaymentResult(
            order_id=order["id"],
            course_id=order["course_id"],
            payment_id=payment["id"],
            enrollment_id=enrollment["id"],
            amount=str(order["amount"]),
        )
        db.commit()
    except (SQLAlchemyError, ValidationError):
        db.rollback()
        logger.exception("Local test payment failed; trace_id=%s", trace_id)
        return _internal(trace_id)
    return success_response(
        business_code="DESIGN_RESOURCE_CREATED",
        message="Local test payment completed. No real money was charged.",
        data=result.model_dump(mode="json"),
        trace_id=trace_id,
    )


def _internal(trace_id: str) -> JSONResponse:
    """Thông báo lỗi an toàn, không báo thành công khi giao dịch chưa xác nhận."""
    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Payment could not be completed.",
        trace_id=trace_id,
    )
