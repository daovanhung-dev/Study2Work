from pathlib import Path

import app.core.config as config_module
import pytest
from app.core import constants
from app.core.config import Settings, get_settings
from app.core.database import build_database_url
from sqlalchemy.engine import make_url


def test_settings_defaults_come_from_constants() -> None:
    """Kiểm tra Settings lấy app environment, CORS, database URL, Redis và các giá trị JWT mặc định
    từ app.core.constants."""
    settings = Settings()

    assert settings.app_env == constants.APP_ENV
    assert settings.enable_docs == constants.ENABLE_DOCS
    assert settings.cors_origins == list(constants.CORS_ORIGINS)
    assert settings.cors_origins == ["http://127.0.0.2:3002", "http://127.0.0.2:3001"]
    assert settings.URL_DATABASE == constants.URL_DATABASE
    assert settings.db_host == constants.DB_HOST
    assert settings.db_port == constants.DB_PORT
    assert settings.db_name == constants.DB_NAME
    assert settings.db_user == constants.DB_USER
    assert settings.DB_PASSWORD is None
    assert settings.db_schema == constants.DB_SCHEMA
    assert settings.redis_url == constants.REDIS_URL
    assert settings.jwt_algorithm == constants.JWT_ALGORITHM
    assert settings.jwt_access_token_expire_minutes == constants.JWT_ACCESS_TOKEN_EXPIRE_MINUTES
    assert settings.jwt_refresh_token_expire_days == constants.JWT_REFRESH_TOKEN_EXPIRE_DAYS
    assert settings.jwt_issuer == constants.JWT_ISSUER
    assert settings.jwt_audience == constants.JWT_AUDIENCE


def test_settings_ignore_environment_variables(monkeypatch: pytest.MonkeyPatch) -> None:
    """Kiểm tra khởi tạo Settings không tự đọc biến môi trường của tiến trình và vẫn dùng các hằng
    số runtime đã khai báo."""
    monkeypatch.setenv("APP_ENV", "production")
    monkeypatch.setenv("DB_HOST", "environment-host")
    monkeypatch.setenv("URL_DATABASE", "postgresql://environment-host/environment-db")
    monkeypatch.setenv("JWT_ALGORITHM", "HS256")

    settings = Settings()

    assert settings.app_env == constants.APP_ENV
    assert settings.URL_DATABASE == constants.URL_DATABASE
    assert settings.db_host == constants.DB_HOST
    assert settings.jwt_algorithm == constants.JWT_ALGORITHM


def test_settings_accept_legacy_constructor_aliases() -> None:
    """Kiểm tra Settings tiếp tục nhận tên trường viết hoa cũ khi caller truyền cấu hình tường minh
    vào constructor."""
    settings = Settings(
        APP_ENV="test",
        ENABLE_DOCS=False,
        CORS_ORIGINS="http://localhost:5173, http://localhost:5174",
        DB_HOST="localhost",
        DB_PORT=5432,
        DB_NAME="study",
        DB_USER="user",
        DB_PASSWORD="p@ssword",
        DB_SCHEMA="study_dev0",
        JWT_ALGORITHM="HS256",
        JWT_SECRET_KEY="test-secret-key-that-is-at-least-32-characters",
    )

    assert settings.app_env == "test"
    assert settings.enable_docs is False
    assert settings.cors_origins == ["http://localhost:5173", "http://localhost:5174"]
    assert settings.DB_PASSWORD == "p@ssword"
    database_url = make_url(settings.URL_DATABASE)
    assert database_url.username == "user"
    assert database_url.password == "p@ssword"
    assert database_url.host == "localhost"
    assert database_url.port == 5432
    assert database_url.database == "study"


def test_get_settings_reads_study_env_and_prefers_process_environment(
    monkeypatch: pytest.MonkeyPatch, tmp_path: Path
) -> None:
    """Kiểm tra get_settings đọc .env của Study và ưu tiên biến DB_* từ process."""
    env_file = tmp_path / ".env"
    env_file.write_text(
        "DB_HOST=file-host\n"
        "DB_PORT=5434\n"
        "DB_NAME=study_from_file\n"
        "DB_USER=file_user\n"
        "DB_PASSWORD=file-secret\n"
        "DB_SCHEMA=study_local\n"
        "DATABASE_POOL_SIZE=7\n"
    )
    monkeypatch.setattr(config_module, "STUDY_ENV_FILE", env_file)
    for name in config_module.DATABASE_ENV_FIELDS:
        monkeypatch.delenv(name, raising=False)
    monkeypatch.setenv("DB_HOST", "process-host")
    monkeypatch.setenv("DB_PASSWORD", "process-secret")
    monkeypatch.setenv("URL_DATABASE", "postgresql://ignored-cloud.invalid/ignored")
    get_settings.cache_clear()

    try:
        settings = get_settings()
        url = build_database_url(settings)
    finally:
        get_settings.cache_clear()

    assert url.host == "process-host"
    assert url.port == 5434
    assert url.database == "study_from_file"
    assert url.username == "file_user"
    assert url.password == "process-secret"
    assert url.query == {}
    assert settings.db_schema == "study_local"
    assert settings.database_pool_size == 7


def test_get_settings_reads_process_application_settings(
    monkeypatch: pytest.MonkeyPatch, tmp_path: Path
) -> None:
    """Kiểm tra runtime settings từ process environment được nạp mà không đọc secret từ .env."""
    env_file = tmp_path / ".env"
    env_file.write_text("")
    monkeypatch.setattr(config_module, "STUDY_ENV_FILE", env_file)
    for name in (*config_module.DATABASE_ENV_FIELDS, *config_module.PROCESS_ENV_FIELDS):
        monkeypatch.delenv(name, raising=False)

    monkeypatch.setenv("APP_ENV", "production")
    monkeypatch.setenv("ENABLE_DOCS", "false")
    monkeypatch.setenv("CORS_ORIGINS", "https://study.example, https://admin.example")
    monkeypatch.setenv("JWT_ALGORITHM", "HS256")
    monkeypatch.setenv("JWT_SECRET_KEY", "runtime-test-signing-secret-at-least-32")
    monkeypatch.setenv("JWT_ACCESS_TOKEN_EXPIRE_MINUTES", "11")
    monkeypatch.setenv("JWT_REFRESH_TOKEN_EXPIRE_DAYS", "2")
    monkeypatch.setenv("JWT_ISSUER", "study-server-test")
    monkeypatch.setenv("JWT_AUDIENCE", "study-client-test")
    monkeypatch.setenv("REFRESH_TOKEN_PEPPER", "runtime-test-refresh-pepper-at-least-32")
    get_settings.cache_clear()

    try:
        settings = get_settings()
    finally:
        get_settings.cache_clear()

    assert settings.app_env == "production"
    assert settings.enable_docs is False
    assert settings.cors_origins == ["https://study.example", "https://admin.example"]
    assert settings.jwt_algorithm == "HS256"
    assert settings.jwt_secret_key is not None
    assert settings.jwt_secret_key.get_secret_value() == "runtime-test-signing-secret-at-least-32"
    assert settings.jwt_access_token_expire_minutes == 11
    assert settings.jwt_refresh_token_expire_days == 2
    assert settings.jwt_issuer == "study-server-test"
    assert settings.jwt_audience == "study-client-test"
    assert settings.refresh_token_pepper is not None
    assert (
        settings.refresh_token_pepper.get_secret_value()
        == "runtime-test-refresh-pepper-at-least-32"
    )


@pytest.mark.parametrize(
    "origin",
    [
        "http://study.example",
        "https://*.study.example",
        "https://study.example/",
        "https://study.example:443",
        "https://study.example/path",
        "https://study.example?mode=all",
    ],
)
def test_production_rejects_non_exact_or_insecure_cors_origins(origin: str) -> None:
    """Từ chối HTTP, wildcard và URL không phải origin trình duyệt chính xác trong production."""
    with pytest.raises(RuntimeError, match="Invalid application settings"):
        Settings(
            app_env="production",
            enable_docs=False,
            cors_origins=[origin],
            jwt_algorithm="HS256",
            jwt_secret_key="production-test-secret-that-is-at-least-32-characters",
        )


def test_production_requires_an_exact_https_origin_and_disables_docs() -> None:
    """Chấp nhận cấu hình production có HTTPS origin tường minh và API docs đã tắt."""
    settings = Settings(
        app_env="production",
        enable_docs=False,
        cors_origins=["https://study.example"],
        jwt_algorithm="HS256",
        jwt_secret_key="production-test-secret-that-is-at-least-32-characters",
    )

    assert settings.cors_origins == ["https://study.example"]
    assert settings.enable_docs is False


def test_production_rejects_api_docs() -> None:
    """Từ chối bật Swagger/OpenAPI công khai trong production."""
    with pytest.raises(RuntimeError, match="Invalid application settings"):
        Settings(
            app_env="production",
            enable_docs=True,
            cors_origins=["https://study.example"],
            jwt_algorithm="HS256",
            jwt_secret_key="production-test-secret-that-is-at-least-32-characters",
        )


def test_settings_reject_unsafe_database_schema() -> None:
    """Kiểm tra schema chứa ký tự không được phép bị từ chối bằng lỗi cấu hình an toàn."""
    with pytest.raises(RuntimeError, match="Invalid application settings") as error:
        Settings(
            db_host="localhost",
            db_name="study",
            db_user="user",
            db_password="password",
            db_schema="study;drop table users",
            jwt_algorithm="HS256",
            jwt_secret_key="test-secret-key-that-is-at-least-32-characters",
        )

    assert "drop table" not in str(error.value)


def test_es256_requires_private_key() -> None:
    """Kiểm tra cấu hình ES256 thiếu private key bị từ chối thay vì tạo Settings không thể ký
    access token."""
    with pytest.raises(RuntimeError, match="Invalid application settings"):
        Settings(jwt_algorithm="ES256", jwt_private_key=None)
