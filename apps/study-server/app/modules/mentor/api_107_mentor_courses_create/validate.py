"""Xác thực quyền và dữ liệu tạo khóa của Mentor."""

from dataclasses import dataclass
from pathlib import PurePosixPath

from app.core.responses import error_response
from app.utils.auth import validate_current_user_request
from fastapi import UploadFile
from starlette.responses import JSONResponse

from .models import CreateMentorCourseRequest

MAX_COURSE_IMAGES = 10
MAX_COURSE_IMAGE_BYTES = 5 * 1024 * 1024
ALLOWED_COURSE_IMAGE_TYPES = frozenset({"image/jpeg", "image/png", "image/webp"})


# Lưu file đã kiểm tra để view không phải tin lại multipart headers.
@dataclass(frozen=True, slots=True)
class ValidatedCourseImage:
    """File khóa học có MIME, kích thước và chữ ký nội dung hợp lệ."""

    file: UploadFile
    name: str
    content_type: str
    size_bytes: int


# Xác thực quyền Mentor và tên khóa trước khi truy vấn hoặc lưu object.


def validate_create(
    authorization: str | None, payload: CreateMentorCourseRequest, *, trace_id: str
) -> tuple[int, CreateMentorCourseRequest] | JSONResponse:
    """Giới hạn tên khóa học và dùng Mentor từ JWT đã xác thực."""
    auth = validate_current_user_request(authorization, role="MENTOR", trace_id=trace_id)
    if isinstance(auth, JSONResponse):
        return auth
    if not payload.title.strip() or len(payload.title.strip()) > 200:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Tên khóa học bắt buộc và tối đa 200 ký tự.",
            trace_id=trace_id,
        )
    return auth[0], payload.model_copy(update={"title": payload.title.strip()})


# Kiểm tra chữ ký binary khớp MIME được khai báo trong multipart.
def _matches_image_signature(content_type: str, header: bytes) -> bool:
    """Chỉ chấp nhận magic bytes JPEG, PNG hoặc WebP tương ứng MIME."""

    if content_type == "image/jpeg":
        return header.startswith(b"\xff\xd8\xff")
    if content_type == "image/png":
        return header.startswith(b"\x89PNG\r\n\x1a\n")
    if content_type == "image/webp":
        return len(header) >= 12 and header.startswith(b"RIFF") and header[8:12] == b"WEBP"
    return False


# Kiểm tra số lượng, dung lượng và loại ảnh trước khi ghi storage.
def validate_course_images(
    images: list[UploadFile], *, trace_id: str
) -> list[ValidatedCourseImage] | JSONResponse:
    """Kiểm tra tối đa 10 ảnh JPEG/PNG/WebP, mỗi ảnh tối đa 5 MiB."""

    if len(images) > MAX_COURSE_IMAGES:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Mỗi khóa học chỉ nhận tối đa 10 ảnh.",
            trace_id=trace_id,
        )

    validated: list[ValidatedCourseImage] = []
    for image in images:
        content_type = (image.content_type or "").lower().strip()
        if content_type not in ALLOWED_COURSE_IMAGE_TYPES:
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Ảnh khóa học phải có định dạng JPEG, PNG hoặc WebP.",
                trace_id=trace_id,
            )
        try:
            image.file.seek(0, 2)
            size_bytes = image.file.tell()
            image.file.seek(0)
            header = image.file.read(12)
            image.file.seek(0)
        except (OSError, AttributeError):
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Không thể đọc tệp ảnh đã chọn.",
                trace_id=trace_id,
            )
        if size_bytes <= 0 or size_bytes > MAX_COURSE_IMAGE_BYTES:
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Mỗi ảnh phải có dung lượng lớn hơn 0 và không quá 5 MiB.",
                trace_id=trace_id,
            )
        if not _matches_image_signature(content_type, header):
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Nội dung tệp không khớp định dạng ảnh đã chọn.",
                trace_id=trace_id,
            )
        raw_name = (image.filename or "").replace("\\", "/").strip()
        name = PurePosixPath(raw_name).name or "course-image"
        validated.append(
            ValidatedCourseImage(
                file=image,
                name=name,
                content_type=content_type,
                size_bytes=size_bytes,
            )
        )
    return validated
