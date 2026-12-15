"""Admin authorization and path validation for Course review detail API #119."""

from app.modules.admin.api_74_admin_course_detail.validate import (
    parse_admin_course_id,
    validate_admin_request,
)

__all__ = ["parse_admin_course_id", "validate_admin_request"]
