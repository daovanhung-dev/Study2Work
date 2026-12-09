"""Khai báo giá trị mặc định an toàn cho Study API.

app.core.config dùng các hằng số này làm fallback; cấu hình DB runtime có thể được ghi đè từ
.env riêng của Study Server hoặc process environment.
"""

from typing import Literal

APP_ENV: Literal["local", "test", "staging", "production"] = "local"
ENABLE_DOCS = True
CORS_ORIGINS = (
    "http://127.0.0.2:3002",
    "http://127.0.0.2:3001",
)

# Cấu hình PostgreSQL local cho Study Server. Mật khẩu được cung cấp riêng trong .env.
DB_HOST = "127.0.0.1"
DB_PORT = 5432
DB_NAME = "study2work_study"
DB_USER = "study2work"
DB_PASSWORD = None
DB_SCHEMA = "public"
DATABASE_POOL_SIZE = 5
DATABASE_MAX_OVERFLOW = 10

# Fallback local an toàn cho Settings được tạo tường minh; runtime đọc các DB_* từ .env.
URL_DATABASE = "postgresql://study2work@127.0.0.1:5432/study2work_study"

REDIS_URL = "redis://localhost:6380/0"

OLLAMA_BASE_URL = "http://127.0.0.1:11434"
OLLAMA_MODEL = "qwen2.5-coder:1.5b"
OLLAMA_TIMEOUT = 180.0

# Cấu hình JWT chuẩn dùng ES256. Cần thay các giá trị phát triển này bằng
# cặp khóa lấy từ trình quản lý bí mật trước khi triển khai môi trường thực tế.
JWT_ALGORITHM: Literal["ES256", "HS256"] = "ES256"
JWT_PUBLIC_KEY = (
    "-----BEGIN PUBLIC KEY-----\n"
    "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAERsfgq153AjoyCSGPE2NlIeaYE/d+\n"
    "+fW0KiuS6l9v8g3XvILBKmCwFEuz0ITuPRfL7D+32KaWXGDC/5Bqf3WwtA==\n"
    "-----END PUBLIC KEY-----"
)
JWT_PRIVATE_KEY = (
    "-----BEGIN PRIVATE KEY-----\n"
    "MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg84/4zY0lqbQ579hC\n"
    "NqjIl2E5U5lsXlJSdBxHQJSWOqihRANCAARGx+CrXncCOjIJIY8TY2Uh5pgT9375\n"
    "9bQqK5LqX2/yDde8gsEqYLAUS7PQhO49F8vsP7fYppZcYML/kGp/dbC0\n"
    "-----END PRIVATE KEY-----"
)
JWT_SECRET_KEY: str | None = None
JWT_ACCESS_TOKEN_EXPIRE_MINUTES = 15
JWT_REFRESH_TOKEN_EXPIRE_DAYS = 30
JWT_ISSUER = "study2work"
JWT_AUDIENCE = "study-api"

# Cần thiết khi bật lớp lưu trữ refresh token dạng opaque.
REFRESH_TOKEN_PEPPER = "replace-with-a-long-random-secret"
