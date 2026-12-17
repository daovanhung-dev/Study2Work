"""Parse ID khóa học theo contract signed-int64 API #121."""

import re

_SIGNED_INTEGER_PATTERN = re.compile(r"[+-]?[0-9]+\Z")


# Chuyển path ID thành signed int64 hoặc None khi sai định dạng.
def parse_course_id(value: str) -> int | None:
    """Trả ID signed-int64 hợp lệ để API ánh xạ path sai thành 404."""

    if len(value) > 20 or _SIGNED_INTEGER_PATTERN.fullmatch(value) is None:
        return None
    course_id = int(value)
    return course_id if 1 <= course_id <= 2**63 - 1 else None
