"""Khai báo purpose và response model cho API #34."""

from enum import StrEnum

from pydantic import BaseModel, ConfigDict, field_validator

MAX_INT64 = 9_223_372_036_854_775_807


class UploadPurpose(StrEnum):
    """Các mục đích upload được API #34 chấp nhận."""

    SUBMISSION = "SUBMISSION"
    LECTURE = "LECTURE"


class UploadAssetResponse(BaseModel):
    """Biểu diễn UploadAsset metadata với ID decimal string chính xác."""

    id: str
    name: str
    url: str
    content_type: str
    size_bytes: int
    status: str

    model_config = ConfigDict(extra="forbid")

    @field_validator("id", mode="before")
    @classmethod
    def serialize_int64_id_as_decimal_text(cls, value: object) -> str:
        """Normalize database integers while preserving canonical int64 text exactly."""

        if type(value) is int:
            if 1 <= value <= MAX_INT64:
                return str(value)
            raise ValueError("UploadAsset ID must be a positive signed-int64 value")
        if isinstance(value, str):
            if (
                not value
                or len(value) > 19
                or not value.isascii()
                or not value.isdigit()
                or value[0] not in "123456789"
                or int(value) > MAX_INT64
            ):
                raise ValueError("UploadAsset ID must be canonical positive signed-int64 text")
            return value
        raise ValueError("UploadAsset ID must be an integer or canonical decimal text")
