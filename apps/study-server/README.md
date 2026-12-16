# Study API

FastAPI foundation for the Study subsystem.

## Commands

```powershell
uv sync
uv run ruff check .
uv run ruff format --check .
uv run mypy app
uv run pytest
uv run --env-file .env uvicorn app.main:app --reload --host 127.0.0.1 --port 3003
```

## Object Storage local cho video bài giảng

Study Server dùng cùng S3-compatible provider cho API #34. Tạo file `.env` từ
`.env.example` nếu chưa có; nếu đã có thì chỉ thêm các biến `OBJECT_STORAGE_*`
và giữ nguyên cấu hình database/JWT hiện tại. Credentials mẫu trong file env
chỉ dùng với storage local trên loopback.

Từ thư mục gốc repository, khởi động RustFS local:

```bash
docker compose --env-file apps/study-server/.env \
  -f infra/docker/study-server/compose.local-storage.yaml up -d
```

Tạo bucket `study-lectures` và policy chỉ cho phép đọc object không cần đăng
nhập. Lệnh có thể chạy lại an toàn:

```bash
cd apps/study-server
uv run --env-file .env python scripts/bootstrap_local_object_storage.py
uv run --env-file .env uvicorn app.main:app --reload --host 127.0.0.1 --port 3003
```

RustFS giữ object trong Docker volume `study_local_object_data`; chỉ cổng
`127.0.0.1:9000` (S3) và `127.0.0.1:9001` (console) được mở trên máy local.
Không dùng bucket/policy hoặc credentials local này cho môi trường chia sẻ hay
production.

## Health

- `GET /health/live`
- `GET /health/ready`

## Tạo tài khoản Admin

Script bootstrap yêu cầu cấu hình đích riêng qua các biến `STUDY_ADMIN_*`; nó
không dùng cấu hình database runtime trong `.env`.

```powershell
$env:STUDY_ADMIN_DATABASE_URL = "<PostgreSQL URL>"
$env:STUDY_ADMIN_DB_SCHEMA = "<schema đích>"
$env:STUDY_ADMIN_APP_ENV = "local"
uv run python scripts/create_admin.py
```

Script xác minh database/schema đang hoạt động, hiển thị host/database/schema
không có credential và yêu cầu xác nhận. Họ tên/email được nhập tại prompt;
mật khẩu được nhập ẩn hai lần. Email đã có tài khoản sẽ bị từ chối, không tự
nâng quyền hoặc đặt lại mật khẩu. Với `STUDY_ADMIN_APP_ENV=production`, cần thêm
`--allow-production` và xác nhận bằng cụm từ production riêng. Không lưu các
biến cấu hình chứa bí mật vào source control.

## PostgreSQL local

For a separate containerized Study API and PostgreSQL 17 package, see
[`infra/docker/study-server/README.md`](../../infra/docker/study-server/README.md).
The package initializes only a new named volume; it does not snapshot or
modify the PostgreSQL database described below.

Study API đọc các biến `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`,
`DB_SCHEMA`, `DATABASE_POOL_SIZE` và `DATABASE_MAX_OVERFLOW` từ
`apps/study-server/.env`. Biến cùng tên trong process environment được ưu tiên.
Các thiết lập còn lại của ứng dụng tiếp tục lấy default từ `app/core/constants.py`.

Mặc định local là `127.0.0.1:5432`, database `study2work_study`, role
`study2work` và schema `public`. Tạo database và role trước bằng quyền quản trị
PostgreSQL; `infra/postgres/study-server/study.sql` chỉ tạo bảng và chỉ mục
trong database hiện có, không tạo role/database và không xóa dữ liệu. Chạy file
này trên database Study rỗng riêng:

```bash
set -a
. apps/study-server/.env
set +a
PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" \
  -d "$DB_NAME" -v ON_ERROR_STOP=1 \
  -f infra/postgres/study-server/study.sql
```

Đặt mật khẩu role local vào file `.env` đã bị Git ignore trước khi chạy lệnh.
Bootstrap hiện tạo trong `public`; giữ `DB_SCHEMA=public` để app nhìn thấy các
bảng được tạo. File SQL là bootstrap cho database rỗng, không phải migration
nâng cấp schema có dữ liệu.

### Schema upgrades

After bootstrapping a new local database, or when deploying an existing Study
schema, run the versioned upgrade from this directory with the same runtime
`DB_*` configuration as the API:

```bash
uv run alembic -c alembic.ini upgrade head
```

The runner validates that `DB_SCHEMA` already exists and has compatible
`users`, `courses`, and `categories` BIGINT identity columns. It stores
`alembic_version` inside that schema. The current upgrade adds nullable
`courses.category_id`, its foreign key, and index; existing courses remain
unassigned. It is forward-only to preserve assignments. Review and apply this
command as a separate deployment step before releasing code that filters or
edits categories. No production schema is migrated by the application startup.

## Core conventions

- Tạo app bằng `create_app(Settings(...))` trong test hoặc môi trường cần
  cấu hình riêng.
- Dùng `Depends(get_db)` để nhận một SQLAlchemy `Session` theo request; view
  sở hữu `commit()` và `rollback()`.
- Success envelope dùng `success_response()`; lỗi dùng `error_response(...)`, hàm
  trả trực tiếp `JSONResponse` với status, envelope và trace header.
- Chuẩn hóa input dùng chung nằm trong `app/utils/validate.py`; helper
  Bearer/JWT/token dùng chung nằm trong `app/utils/auth.py`. API có rule input
  riêng đặt trong `validate.py`; API #4 dùng auth guard chung trực tiếp.
- Password mới dùng Argon2id. Bcrypt chỉ được verify cho dữ liệu legacy.
- Refresh token mới phải là opaque token; app dùng `hash_refresh_token()` qua
  `app/utils/auth.py` để lưu hash, không lưu raw token. Primitive HMAC nằm trong
  `app/core/security/refresh_token.py`.

## Configuration

Database runtime ghép DSN từ các biến DB local và dùng driver
`postgresql+psycopg`; không còn Neon URL mặc định. `get_settings()` đọc cấu hình
database từ `.env` theo đường dẫn cố định của Study Server và ưu tiên process
environment. `Settings(...)` vẫn nhận cấu hình database tường minh cho test và
app factory. Không đưa mật khẩu local vào source hoặc `.env.example`.
ES256 là cấu hình mặc định; HS256 chỉ dùng cho compatibility ở môi trường
chuyển tiếp.
Ollama cũng lấy URL, model và timeout từ `app/core/constants.py`; chỉ
override trực tiếp qua `OllamaService(...)` được hỗ trợ. Các giá trị object
storage được API đọc trực tiếp từ process environment; vì vậy hãy giữ
`--env-file .env` trong lệnh chạy Study Server để API #13 và #34 nhận cấu hình
local.

## Community impact export worker

API #103 accepts an export Operation; run the worker separately from the API
server after configuring Study DB and object storage:

```bash
uv run python -m app.service.report_export.worker
```

For one export/cleanup cycle use `uv run python -m app.service.report_export.worker --once`.
Export artifacts are retained for 24 hours; API #18 signs owner-bound download
URLs for 300 seconds. The local bootstrap defines supporting tables but must
be applied to an explicitly selected local database before these routes can
run against PostgreSQL.
