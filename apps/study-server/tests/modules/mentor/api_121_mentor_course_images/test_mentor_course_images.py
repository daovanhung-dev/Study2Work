"""Kiểm thử API #121 cho quyền đọc và thứ tự gallery Mentor."""

from typing import Any

import app.modules.mentor.api_121_mentor_course_images.view as images_view
import app.utils.auth as auth_utils


# Theo dõi transaction đọc gallery.
class FakeSession:
    """Ghi nhận rollback khi API kết thúc nhánh đọc lỗi."""

    def __init__(self) -> None:
        """Khởi tạo bộ đếm rollback."""

        self.rollbacks = 0

    # Ghi nhận transaction kết thúc sớm.
    def rollback(self) -> None:
        """Tăng bộ đếm rollback cho assertion của test."""

        self.rollbacks += 1


# Cho phép gọi API với một Mentor giả.
def allow_mentor(monkeypatch, *, mentor_id: int = 5) -> None:
    """Cài JWT decoder trả về principal Mentor được chỉ định."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": str(mentor_id), "roles": ["MENTOR"]},
    )


# Trả một metadata UploadAsset đúng contract.
def image_row(image_id: int, name: str) -> dict[str, Any]:
    """Tạo SQL projection đầy đủ cho một ảnh gallery."""

    return {
        "id": image_id,
        "name": name,
        "url": f"https://cdn.example.test/{image_id}",
        "content_type": "image/jpeg",
        "size_bytes": 1234,
        "status": "UPLOADED",
    }


# Xác minh owner rồi trả gallery theo thứ tự SQL.
def test_mentor_reads_course_images_in_position_order(monkeypatch) -> None:
    """Trả metadata theo thứ tự query, đồng thời cho phép gallery rỗng."""

    allow_mentor(monkeypatch)
    session = FakeSession()
    calls: list[str] = []

    # Trả direct owner đúng với principal Mentor hiện tại.
    def query_one(_db, query, params):
        calls.append(query)
        assert params == {"course_id": 42}
        return {"id": 42, "mentor_id": 5}

    # Mock database giữ nguyên thứ tự position đã yêu cầu bằng ORDER BY.
    def query_many(_db, query, params):
        calls.append(query)
        assert params == {"course_id": 42}
        return [image_row(101, "cover.jpg"), image_row(102, "detail.jpg")]

    monkeypatch.setattr(images_view, "query_one", query_one)
    monkeypatch.setattr(images_view, "query_many", query_many)

    result = images_view.get_mentor_course_images(
        authorization="Bearer valid",
        course_id_value="42",
        db=session,
        trace_id="test-trace",
    )

    assert result["businessCode"] == "DESIGN_RESOURCE_RETRIEVED"
    assert [image["name"] for image in result["data"]] == ["cover.jpg", "detail.jpg"]
    assert len(calls) == 2
    assert session.rollbacks == 0


# Chặn request chưa xác thực trước mọi truy vấn.
def test_mentor_course_images_authentication_precedes_database(monkeypatch) -> None:
    """Không thực hiện truy vấn khi thiếu token Mentor."""

    monkeypatch.setattr(
        images_view,
        "query_one",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("query must not run")),
    )

    result = images_view.get_mentor_course_images(
        authorization=None,
        course_id_value="42",
        db=FakeSession(),
        trace_id="test-trace",
    )

    assert result.status_code == 401


# Không tiết lộ ảnh của khóa học thuộc Mentor khác.
def test_mentor_course_images_requires_direct_owner(monkeypatch) -> None:
    """Trả 403 trước khi tải gallery khi course owner không khớp."""

    allow_mentor(monkeypatch)
    session = FakeSession()
    monkeypatch.setattr(
        images_view,
        "query_one",
        lambda *_args, **_kwargs: {"id": 42, "mentor_id": 6},
    )
    monkeypatch.setattr(
        images_view,
        "query_many",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("gallery must not load")),
    )

    result = images_view.get_mentor_course_images(
        authorization="Bearer valid",
        course_id_value="42",
        db=session,
        trace_id="test-trace",
    )

    assert result.status_code == 403
    assert session.rollbacks == 1


# Trả mảng rỗng cho khóa học chưa có ảnh.
def test_mentor_course_images_returns_empty_gallery(monkeypatch) -> None:
    """Biểu diễn 0 ảnh thành công thay vì lỗi not found."""

    allow_mentor(monkeypatch)
    monkeypatch.setattr(
        images_view, "query_one", lambda *_args, **_kwargs: {"id": 42, "mentor_id": 5}
    )
    monkeypatch.setattr(images_view, "query_many", lambda *_args, **_kwargs: [])

    result = images_view.get_mentor_course_images(
        authorization="Bearer valid",
        course_id_value="42",
        db=FakeSession(),
        trace_id="test-trace",
    )

    assert result["businessCode"] == "DESIGN_RESOURCE_RETRIEVED"
    assert result["data"] == []
