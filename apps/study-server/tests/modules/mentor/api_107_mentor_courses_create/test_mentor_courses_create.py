"""Hồi quy tạo khóa học Mentor không có field giá."""

from io import BytesIO
from typing import Any, BinaryIO

import app.modules.mentor.api_107_mentor_courses_create.view as course_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.shared.api_34_uploads.query import INSERT_UPLOAD_ASSET
from app.modules.mentor.api_107_mentor_courses_create.models import CreateMentorCourseRequest
from app.modules.mentor.api_107_mentor_courses_create.query import (
    GET_MENTOR,
    INSERT_COURSE,
    INSERT_COURSE_IMAGE,
    LOCK_MENTOR,
    UPDATE_COURSE_THUMBNAIL,
)
from app.modules.mentor.api_107_mentor_courses_create.validate import validate_course_images
from fastapi import UploadFile
from fastapi.testclient import TestClient
from starlette.datastructures import Headers
from app.service.object_storage.upload import get_upload_storage_provider


# Theo dõi transaction tạo khóa học Mentor.
class FakeSession:
    """Session giả ghi lại commit và rollback."""

    def __init__(self) -> None:
        self.commits = 0
        self.rollbacks = 0

    # Ghi nhận transaction được lưu.
    def commit(self) -> None:
        self.commits += 1

    # Ghi nhận transaction bị hủy.
    def rollback(self) -> None:
        self.rollbacks += 1


# Tạo bản nháp chỉ từ tên, mô tả và Mentor trong JWT.
def test_mentor_creates_draft_without_price(monkeypatch) -> None:
    """Tạo bản nháp không ảnh vẫn giữ behavior và không nhận giá từ client."""
    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["MENTOR"]}
    )
    session = FakeSession()
    captured: list[tuple[str, dict[str, Any]]] = []

    # Trả các projection theo thứ tự khóa tài khoản, insert và đọc Mentor.
    def query_one(_db, query, params):
        captured.append((query, dict(params)))
        if query == LOCK_MENTOR:
            return {"id": 5}
        if query == INSERT_COURSE:
            return {
                "id": 42,
                "title": "Khóa học cộng đồng",
                "description": "Mô tả",
                "thumbnail_url": None,
                "status": "DRAFT",
            }
        if query == GET_MENTOR:
            return {"id": 5, "full_name": "Mentor", "avatar_url": None}
        raise AssertionError("unexpected Mentor course query")

    monkeypatch.setattr(course_view, "query_one", query_one)

    result = course_view.create_mentor_course(
        authorization="Bearer valid",
        payload=CreateMentorCourseRequest(title="  Khóa học cộng đồng  ", description="Mô tả"),
        db=session,
        trace_id="test-trace",
    )

    assert result["businessCode"] == "DESIGN_RESOURCE_CREATED"
    assert result["data"] == {
        "id": 42,
        "title": "Khóa học cộng đồng",
        "description": "Mô tả",
        "thumbnail_url": None,
        "status": "DRAFT",
        "mentor": {"id": 5, "full_name": "Mentor", "avatar_url": None},
        "category": None,
    }
    assert "price" not in captured[1][1]
    assert "price" not in INSERT_COURSE.lower()
    assert session.commits == 1
    assert session.rollbacks == 0


# Storage giả ghi nhận object và cleanup trong test gallery.
class FakeUploadStorageProvider:
    """Giả lập upload/delete để test không gọi dịch vụ Object Storage thật."""

    def __init__(self, *, upload_error: Exception | None = None) -> None:
        """Khởi tạo danh sách side effect có thể kiểm tra."""

        self.upload_error = upload_error
        self.upload_calls: list[dict[str, Any]] = []
        self.delete_calls: list[str] = []

    # Lưu nội dung stream đã rewind và trả URL ổn định.
    def upload(self, *, storage_key: str, file_obj: BinaryIO, content_type: str) -> str:
        """Ghi nhận upload của object ảnh và trả URL CDN giả."""

        self.upload_calls.append(
            {"storage_key": storage_key, "content": file_obj.read(), "content_type": content_type}
        )
        if self.upload_error is not None:
            raise self.upload_error
        return f"https://cdn.example.test/{storage_key}"

    # Ghi nhận cleanup khi transaction lỗi.
    def delete(self, *, storage_key: str) -> None:
        """Ghi nhận key đã được yêu cầu xóa."""

        self.delete_calls.append(storage_key)


# Tạo UploadFile giả với MIME header cần kiểm tra.
def fake_image(name: str, content: bytes, content_type: str = "image/jpeg") -> UploadFile:
    """Dựng tệp JPEG/PNG/WebP trong bộ nhớ cho kiểm thử API #107."""

    return UploadFile(
        file=BytesIO(content),
        filename=name,
        headers=Headers({"content-type": content_type}),
    )


# Ghi nhận truy vấn để kiểm tra transaction lưu gallery và thumbnail.
def test_mentor_creates_draft_with_ordered_course_image_gallery(monkeypatch) -> None:
    """Lưu metadata ảnh đúng thứ tự và dùng ảnh đầu làm thumbnail."""

    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["MENTOR"]}
    )
    session = FakeSession()
    provider = FakeUploadStorageProvider()
    captured: list[tuple[str, dict[str, Any]]] = []
    asset_id = 34000

    # Trả projection theo thứ tự thao tác course, ảnh, thumbnail và mentor.
    def query_one(_db, query, params):
        nonlocal asset_id
        captured.append((query, dict(params)))
        if query == LOCK_MENTOR:
            return {"id": 5}
        if query == INSERT_COURSE:
            return {
                "id": 42,
                "title": "Khóa học ảnh",
                "description": None,
                "thumbnail_url": None,
                "status": "DRAFT",
            }
        if query == INSERT_UPLOAD_ASSET:
            asset_id += 1
            return {"id": asset_id}
        if query == INSERT_COURSE_IMAGE:
            return {"position": params["position"]}
        if query == UPDATE_COURSE_THUMBNAIL:
            return {"id": 42}
        if query == GET_MENTOR:
            return {"id": 5, "full_name": "Mentor", "avatar_url": None}
        raise AssertionError("unexpected Mentor course query")

    monkeypatch.setattr(course_view, "query_one", query_one)

    result = course_view.create_mentor_course(
        authorization="Bearer valid",
        payload=CreateMentorCourseRequest(title="Khóa học ảnh", description=None),
        db=session,
        trace_id="test-trace",
        images=[
            fake_image("cover.jpg", b"\xff\xd8\xfffirst"),
            fake_image("detail.jpg", b"\xff\xd8\xffsecond"),
        ],
        provider=provider,
    )

    assert result["businessCode"] == "DESIGN_RESOURCE_CREATED"
    assert result["data"]["thumbnail_url"] == (
        f"https://cdn.example.test/{provider.upload_calls[0]['storage_key']}"
    )
    image_rows = [params for query, params in captured if query == INSERT_UPLOAD_ASSET]
    association_rows = [params for query, params in captured if query == INSERT_COURSE_IMAGE]
    assert [item["position"] for item in association_rows] == [1, 2]
    assert [item["purpose"] for item in image_rows] == ["COURSE_IMAGE", "COURSE_IMAGE"]
    assert [call["content"] for call in provider.upload_calls] == [
        b"\xff\xd8\xfffirst",
        b"\xff\xd8\xffsecond",
    ]
    assert session.commits == 1
    assert session.rollbacks == 0
    assert provider.delete_calls == []


# Từ chối MIME hoặc magic bytes sai trước khi mở transaction tạo khóa.
def test_mentor_course_rejects_image_signature_mismatch_before_database(monkeypatch) -> None:
    """Không lưu course hay gọi storage khi MIME không khớp nội dung ảnh."""

    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["MENTOR"]}
    )
    monkeypatch.setattr(
        course_view,
        "query_one",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("query must not run")),
    )
    provider = FakeUploadStorageProvider()
    result = course_view.create_mentor_course(
        authorization="Bearer valid",
        payload=CreateMentorCourseRequest(title="Khóa học ảnh", description=None),
        db=FakeSession(),
        trace_id="test-trace",
        images=[fake_image("fake.jpg", b"not an image")],
        provider=provider,
    )

    assert result.status_code == 422
    assert result.body
    assert provider.upload_calls == []


# Chấp nhận đúng magic bytes của ba MIME và giới hạn kích thước bao gồm 5 MiB.
@pytest.mark.parametrize(
    ("content_type", "signature"),
    [
        ("image/jpeg", b"\xff\xd8\xff"),
        ("image/png", b"\x89PNG\r\n\x1a\n"),
        ("image/webp", b"RIFF\x00\x00\x00\x00WEBP"),
    ],
)
def test_mentor_course_accepts_allowed_image_signatures_and_five_mib_boundary(
    content_type: str,
    signature: bytes,
) -> None:
    """MIME được chấp nhận khi chữ ký khớp và file đúng 5 MiB vẫn hợp lệ."""

    image_bytes = signature + bytes(5 * 1024 * 1024 - len(signature))
    validated = validate_course_images(
        [fake_image("gallery-image", image_bytes, content_type)],
        trace_id="test-trace",
    )

    assert isinstance(validated, list)
    assert validated[0].content_type == content_type
    assert validated[0].size_bytes == 5 * 1024 * 1024


# Từ chối vượt quá gallery tối đa trước khi tạo Course.
def test_mentor_course_rejects_more_than_ten_images_before_database(monkeypatch) -> None:
    """Giới hạn server-side chặn ảnh thứ 11 trước mọi query và upload."""

    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["MENTOR"]}
    )
    monkeypatch.setattr(
        course_view,
        "query_one",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("query must not run")),
    )
    provider = FakeUploadStorageProvider()
    result = course_view.create_mentor_course(
        authorization="Bearer valid",
        payload=CreateMentorCourseRequest(title="Khóa học ảnh", description=None),
        db=FakeSession(),
        trace_id="test-trace",
        images=[fake_image(f"image-{index}.jpg", b"\xff\xd8\xffimage") for index in range(11)],
        provider=provider,
    )

    assert result.status_code == 422
    assert provider.upload_calls == []


# Dọn object đã tải khi metadata DB không ghi được.
def test_mentor_course_cleans_uploaded_objects_when_metadata_fails(monkeypatch) -> None:
    """Rollback DRAFT/metadata và xóa object nếu transaction gallery thất bại."""

    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["MENTOR"]}
    )
    session = FakeSession()
    provider = FakeUploadStorageProvider()

    # Phát sinh lỗi sau khi object đã được upload, tại metadata insert.
    def query_one(_db, query, _params):
        if query == LOCK_MENTOR:
            return {"id": 5}
        if query == INSERT_COURSE:
            return {
                "id": 42,
                "title": "Khóa học ảnh",
                "description": None,
                "thumbnail_url": None,
                "status": "DRAFT",
            }
        if query == INSERT_UPLOAD_ASSET:
            raise RuntimeError("metadata write failed")
        raise AssertionError("unexpected query")

    monkeypatch.setattr(course_view, "query_one", query_one)
    result = course_view.create_mentor_course(
        authorization="Bearer valid",
        payload=CreateMentorCourseRequest(title="Khóa học ảnh", description=None),
        db=session,
        trace_id="test-trace",
        images=[fake_image("cover.jpg", b"\xff\xd8\xffcover")],
        provider=provider,
    )

    assert result.status_code == 500
    assert session.commits == 0
    assert session.rollbacks == 1
    assert provider.delete_calls == [provider.upload_calls[0]["storage_key"]]


# Thu dọn key nếu provider báo lỗi trong lần upload.
def test_mentor_course_cleans_storage_key_when_upload_fails(monkeypatch) -> None:
    """Rollback bản nháp và thử xóa key nếu object storage từ chối upload."""

    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["MENTOR"]}
    )
    session = FakeSession()
    provider = FakeUploadStorageProvider(upload_error=RuntimeError("storage unavailable"))

    def query_one(_db, query, _params):
        if query == LOCK_MENTOR:
            return {"id": 5}
        if query == INSERT_COURSE:
            return {
                "id": 42,
                "title": "Khóa học ảnh",
                "description": None,
                "thumbnail_url": None,
                "status": "DRAFT",
            }
        raise AssertionError("metadata must not run after storage failure")

    monkeypatch.setattr(course_view, "query_one", query_one)
    result = course_view.create_mentor_course(
        authorization="Bearer valid",
        payload=CreateMentorCourseRequest(title="Khóa học ảnh", description=None),
        db=session,
        trace_id="test-trace",
        images=[fake_image("cover.jpg", b"\xff\xd8\xffcover")],
        provider=provider,
    )

    assert result.status_code == 503
    assert session.commits == 0
    assert session.rollbacks == 1
    assert provider.delete_calls == [provider.upload_calls[0]["storage_key"]]


# Kiểm tra route nhận đúng multipart field từ Angular caller.
def test_create_course_route_accepts_multipart_gallery(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Wire title, description và repeated images qua API #107 HTTP boundary."""

    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["MENTOR"]}
    )
    session = FakeSession()
    provider = FakeUploadStorageProvider()

    # Cấp session giả cho dependency route.
    def override_db():
        """Yield session giả để request không kết nối database."""

        yield session

    monkeypatch.setitem(client.app.dependency_overrides, get_db, override_db)
    monkeypatch.setitem(
        client.app.dependency_overrides, get_upload_storage_provider, lambda: provider
    )
    asset_id = 34000

    # Trả projection database theo query của route API #107.
    def query_one(_db, query, params):
        nonlocal asset_id
        if query == LOCK_MENTOR:
            return {"id": 5}
        if query == INSERT_COURSE:
            assert params["title"] in {"Khóa học multipart", "Khóa học không ảnh"}
            return {
                "id": 42,
                "title": params["title"],
                "description": params["description"],
                "thumbnail_url": None,
                "status": "DRAFT",
            }
        if query == INSERT_UPLOAD_ASSET:
            asset_id += 1
            return {"id": asset_id}
        if query == INSERT_COURSE_IMAGE:
            return {"position": params["position"]}
        if query == UPDATE_COURSE_THUMBNAIL:
            return {"id": 42}
        if query == GET_MENTOR:
            return {"id": 5, "full_name": "Mentor", "avatar_url": None}
        raise AssertionError("unexpected Mentor course query")

    monkeypatch.setattr(course_view, "query_one", query_one)

    response = client.post(
        "/api/v1/mentor/courses",
        headers={"Authorization": "Bearer valid"},
        data={"title": "Khóa học multipart", "description": "Mô tả ngắn"},
        files=[("images", ("cover.jpg", b"\xff\xd8\xffcover", "image/jpeg"))],
    )

    assert response.status_code == 201
    assert response.json()["data"]["title"] == "Khóa học multipart"
    assert response.json()["data"]["thumbnail_url"].startswith("https://cdn.example.test/uploads/")
    assert provider.upload_calls[0]["content"] == b"\xff\xd8\xffcover"
    assert session.commits == 1

    empty_response = client.post(
        "/api/v1/mentor/courses",
        headers={"Authorization": "Bearer valid"},
        data={"title": "Khóa học không ảnh"},
    )

    assert empty_response.status_code == 201
    assert empty_response.json()["data"]["thumbnail_url"] is None
    assert len(provider.upload_calls) == 1
    assert session.commits == 2
