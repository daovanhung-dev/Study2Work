from __future__ import annotations

from unittest.mock import Mock

from app.service.object_storage.upload import S3UploadStorageProvider


def set_storage_environment(monkeypatch) -> None:
    """Cấp cấu hình giả cho provider mà không dùng thông tin đăng nhập thật."""

    monkeypatch.setenv("OBJECT_STORAGE_BUCKET", "study-test")
    monkeypatch.setenv("OBJECT_STORAGE_REGION", "us-east-1")
    monkeypatch.setenv("OBJECT_STORAGE_ACCESS_KEY_ID", "test-access")
    monkeypatch.setenv("OBJECT_STORAGE_SECRET_ACCESS_KEY", "test-secret")
    monkeypatch.setenv("OBJECT_STORAGE_PUBLIC_BASE_URL", "http://127.0.0.1:9000/study-test")
    monkeypatch.setenv("OBJECT_STORAGE_ENDPOINT_URL", "http://127.0.0.1:9000")


def test_health_check_returns_none_when_storage_is_not_configured(monkeypatch) -> None:
    """Bucket không được cấu hình được phân biệt với lỗi kết nối."""

    for name in (
        "OBJECT_STORAGE_BUCKET",
        "OBJECT_STORAGE_REGION",
        "OBJECT_STORAGE_ACCESS_KEY_ID",
        "OBJECT_STORAGE_SECRET_ACCESS_KEY",
        "OBJECT_STORAGE_PUBLIC_BASE_URL",
        "OBJECT_STORAGE_ENDPOINT_URL",
    ):
        monkeypatch.delenv(name, raising=False)

    assert S3UploadStorageProvider(client_factory=Mock()).health_check() is None


def test_health_check_uses_head_with_short_timeout_and_never_writes(monkeypatch) -> None:
    """Kiểm tra bucket chỉ gọi HEAD với timeout ngắn."""

    set_storage_environment(monkeypatch)
    client = Mock()
    client_factory = Mock(return_value=client)

    result = S3UploadStorageProvider(client_factory=client_factory).health_check()

    assert result is True
    client.head_bucket.assert_called_once_with(Bucket="study-test")
    client.upload_fileobj.assert_not_called()
    client.delete_object.assert_not_called()
    client_factory.assert_called_once()
    config = client_factory.call_args.kwargs["config"]
    assert config.connect_timeout == 2
    assert config.read_timeout == 2
    assert config.retries["total_max_attempts"] == 1


def test_health_check_maps_bucket_errors_without_exposing_provider_details(monkeypatch) -> None:
    """Lỗi HEAD được chuyển thành trạng thái unavailable, không ném exception ra caller."""

    set_storage_environment(monkeypatch)
    client = Mock()
    client.head_bucket.side_effect = RuntimeError("private credential detail")

    result = S3UploadStorageProvider(client_factory=Mock(return_value=client)).health_check()

    assert result is False
