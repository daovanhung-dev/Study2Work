from __future__ import annotations

from typing import Any

import app.modules.admin.api_119_admin_course_review_detail.view as review_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.admin.api_119_admin_course_review_detail.query import (
    FIND_ADMIN_REVIEW_COURSE,
    LIST_ADMIN_REVIEW_COURSE_IMAGES,
    LIST_ADMIN_REVIEW_LESSONS,
)
from fastapi.testclient import TestClient


# Session giả để xác nhận API #119 không ghi Course/lesson.
class FakeSession:
    """Theo dõi commit và rollback của request chỉ đọc."""

    # Khởi tạo bộ đếm transaction.
    def __init__(self) -> None:
        self.commit_count = 0
        self.rollback_count = 0

    # Ghi nhận commit không mong muốn.
    def commit(self) -> None:
        self.commit_count += 1

    # Ghi nhận rollback khi lỗi hoặc resource vắng mặt.
    def rollback(self) -> None:
        self.rollback_count += 1


# Cài dependency session giả.
def override_db(session: FakeSession):
    """Trả về provider cho get_db."""

    # Yield session giả cho request.
    def dependency():
        # Cấp session giả trong test client request.
        yield session

    return dependency


# Cho phép route dùng danh tính Admin giả.
def allow_admin_token(monkeypatch: pytest.MonkeyPatch, *, roles: list[str] | None = None) -> None:
    """Cài decoder trả claims ADMIN hoặc role dùng cho negative case."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "9001", "roles": roles or ["ADMIN"]},
    )


# Tạo projection Course được API #119 truy vấn.
def course_row(**overrides: Any) -> dict[str, Any]:
    """Trả Course metadata cùng lý do từ chối optional."""

    return {
        "id": 101,
        "title": "Python nhập môn cho người mới",
        "description": "Từ cú pháp cơ bản đến dự án nhỏ.",
        "thumbnail_url": None,
        "status": "PENDING_REVIEW",
        "review_reason": None,
        "category_id": None,
        "category_name": None,
        "category_slug": None,
        "mentor_id": 1001,
        "mentor_full_name": "Mentor Test",
        "mentor_avatar_url": None,
        **overrides,
    }


# Tạo row lesson có thể chứa UploadAsset hoặc không.
def lesson_row(
    lesson_id: int,
    *,
    order: int,
    asset_id: int | None = None,
    asset_name: str | None = None,
    asset_url: str | None = None,
    asset_content_type: str | None = None,
    asset_size_bytes: int | None = None,
    asset_status: str | None = None,
) -> dict[str, Any]:
    """Trả SQL row cho phần curriculum và asset left join."""

    return {
        "id": lesson_id,
        "course_id": 101,
        "title": f"Bài {order}: Python cơ bản",
        "content": "Nội dung bài học.",
        "video_url": (
            "https://cdn.example.test/s2w.mp4" if asset_content_type == "video/mp4" else None
        ),
        "order": order,
        "status": "PUBLISHED",
        "asset_id": asset_id,
        "asset_name": asset_name,
        "asset_url": asset_url,
        "asset_content_type": asset_content_type,
        "asset_size_bytes": asset_size_bytes,
        "asset_status": asset_status,
    }


# Tải một asset row đầy đủ cho test detail.
def asset_lesson_row(
    lesson_id: int,
    *,
    order: int,
    asset_id: int,
    content_type: str,
) -> dict[str, Any]:
    """Tạo metadata UploadAsset cùng lesson."""

    return lesson_row(
        lesson_id,
        order=order,
        asset_id=asset_id,
        asset_name="s2w.mp4" if content_type == "video/mp4" else "lesson-notes.pdf",
        asset_url=f"https://cdn.example.test/{asset_id}",
        asset_content_type=content_type,
        asset_size_bytes=5432,
        asset_status="UPLOADED",
    )


# Tạo metadata ảnh gallery đúng projection UploadAsset.
def course_image_row(image_id: int, name: str) -> dict[str, Any]:
    """Trả asset row được sắp xếp theo course_images.position."""

    return {
        "id": image_id,
        "name": name,
        "url": f"https://cdn.example.test/{image_id}",
        "content_type": "image/jpeg",
        "size_bytes": 1234,
        "status": "UPLOADED",
    }


# Gửi GET API #119 với token tùy chọn.
def get_review_detail(client: TestClient, *, authorization: str | None = "Bearer admin-token"):
    """Mở course review detail cho Course 101."""

    headers = {"Authorization": authorization} if authorization is not None else {}
    return client.get("/api/v1/admin/courses/101/review", headers=headers)


# Kiểm tra Course, gallery cùng lessons/video theo đúng thứ tự SQL.
def test_admin_review_detail_returns_course_ordered_lessons_and_assets(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Trả gallery và lesson assets cần thiết để Admin duyệt khóa học."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin_token(monkeypatch)
    lessons = [
        asset_lesson_row(2001, order=1, asset_id=34001, content_type="video/mp4"),
        asset_lesson_row(2001, order=1, asset_id=34002, content_type="application/pdf"),
        lesson_row(2002, order=2),
    ]
    calls: list[str] = []

    # Trả riêng Course projection và các row lesson/asset đã sắp xếp.
    def query_one(_db, query, params):
        calls.append(query)
        assert params == {"course_id": 101}
        assert "review_reason" in query
        return course_row()

    # Mô phỏng thứ tự độc lập của lesson assets và course image gallery.
    def query_many(_db, query, params):
        calls.append(query)
        assert params == {"course_id": 101}
        if query == LIST_ADMIN_REVIEW_LESSONS:
            return lessons
        if query == LIST_ADMIN_REVIEW_COURSE_IMAGES:
            return [course_image_row(5001, "cover.jpg"), course_image_row(5002, "detail.jpg")]
        raise AssertionError("unexpected Admin course review list query")

    monkeypatch.setattr(review_view, "query_one", query_one)
    monkeypatch.setattr(review_view, "query_many", query_many)

    response = get_review_detail(client)

    assert response.status_code == 200
    course = response.json()["data"]["items"][0]
    assert course["status"] == "PENDING_REVIEW"
    assert course["review_reason"] is None
    assert [image["id"] for image in course["images"]] == ["5001", "5002"]
    assert [lesson["id"] for lesson in course["lessons"]] == [2001, 2002]
    assert [asset["id"] for asset in course["lessons"][0]["assets"]] == ["34001", "34002"]
    assert course["lessons"][0]["video_url"] == "https://cdn.example.test/s2w.mp4"
    assert course["lessons"][1]["assets"] == []
    assert calls.count(FIND_ADMIN_REVIEW_COURSE) == 1
    assert calls.count(LIST_ADMIN_REVIEW_LESSONS) == 1
    assert calls.count(LIST_ADMIN_REVIEW_COURSE_IMAGES) == 1
    assert session.commit_count == 0
    assert session.rollback_count == 0


# Xác thực role trước khi query Course.
def test_admin_review_detail_authentication_precedes_database(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Reject missing Admin credentials without touching the database."""

    monkeypatch.setattr(
        review_view,
        "query_one",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("query must not run")),
    )

    response = get_review_detail(client, authorization=None)

    assert response.status_code == 401
    assert response.json()["businessCode"] == "DESIGN_AUTHENTICATION_REQUIRED"


# Kiểm tra row left join bị lỗi không bị trả thành Course detail hợp lệ.
def test_admin_review_detail_rejects_partial_asset_projection(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Fail closed when an asset row is incomplete."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin_token(monkeypatch)
    monkeypatch.setattr(review_view, "query_one", lambda *_args, **_kwargs: course_row())
    def query_many(_db, query, _params):
        if query == LIST_ADMIN_REVIEW_LESSONS:
            return [lesson_row(2001, order=1, asset_id=34001)]
        return []

    monkeypatch.setattr(review_view, "query_many", query_many)

    response = get_review_detail(client)

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert session.commit_count == 0
    assert session.rollback_count == 1
