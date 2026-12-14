"""Sinh SQL khởi tạo tài khoản Admin từ secret file trong bước build image."""

from __future__ import annotations

import argparse
from collections.abc import Sequence
from pathlib import Path

from scripts.create_admin import prepare_admin_account

ADMIN_FULL_NAME = "Study Admin"
ADMIN_EMAIL = "admin@study2work.example"


def _sql_literal(value: str) -> str:
    """Escape chuỗi thành SQL literal đơn để ghi các giá trị đã chuẩn hóa vào init script."""

    return "'" + value.replace("'", "''") + "'"


def generate_admin_seed_sql(password: str) -> str:
    """Tạo INSERT ADMIN idempotent với Argon2 hash, không đưa password gốc vào SQL."""

    full_name, email, password_hash = prepare_admin_account(
        ADMIN_FULL_NAME,
        ADMIN_EMAIL,
        password,
    )
    return f"""INSERT INTO users (
    full_name,
    email,
    password_hash,
    role,
    status,
    created_at,
    updated_at
)
VALUES (
    {_sql_literal(full_name)},
    {_sql_literal(email)},
    {_sql_literal(password_hash)},
    'ADMIN',
    'ACTIVE',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
ON CONFLICT (email) DO NOTHING;
"""


def write_admin_seed_sql(password_file: Path, output_file: Path) -> None:
    """Đọc password từ BuildKit secret rồi ghi SQL chỉ chứa Argon2 hash vào output file."""

    password = password_file.read_text(encoding="utf-8").rstrip("\r\n")
    output_file.parent.mkdir(parents=True, exist_ok=True)
    output_file.write_text(generate_admin_seed_sql(password), encoding="utf-8")


def build_argument_parser() -> argparse.ArgumentParser:
    """Khai báo CLI chỉ nhận đường dẫn secret file và nơi ghi SQL, không nhận password argument."""

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--password-file", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    return parser


def main(arguments: Sequence[str] | None = None) -> int:
    """Sinh init SQL và chỉ báo hoàn tất mà không in credential hoặc password hash."""

    parsed = build_argument_parser().parse_args(arguments)
    write_admin_seed_sql(parsed.password_file, parsed.output)
    print(f"Generated Study admin initializer for {ADMIN_EMAIL}; plaintext omitted.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
