from pydantic import BaseModel


class CreatePaymentRequest(BaseModel):
    order_id: int
    provider: str


class LocalPaymentResult(BaseModel):
    """Kết quả hoàn tất giao dịch local, không đại diện tiền thật."""

    order_id: int
    course_id: int
    payment_id: int
    enrollment_id: int
    amount: str
    currency: str = "VND"
    status: str = "PAID"
    test_mode: bool = True
