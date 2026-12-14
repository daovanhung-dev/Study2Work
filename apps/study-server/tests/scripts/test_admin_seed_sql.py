from pathlib import Path

from app.core.security.password import verify_password
from scripts.generate_admin_seed_sql import generate_admin_seed_sql, write_admin_seed_sql


def test_generate_admin_seed_sql_hashes_password_and_keeps_admin_role() -> None:
    """Kiểm tra init SQL có user ADMIN hợp lệ nhưng không ghi password plaintext."""
    password = "temporary-test-password"

    sql = generate_admin_seed_sql(password)
    password_hash = sql.split("'", 7)[5]

    assert "admin@study2work.example" in sql
    assert "'ADMIN'" in sql
    assert "'ACTIVE'" in sql
    assert "ON CONFLICT (email) DO NOTHING" in sql
    assert password not in sql
    assert password_hash.startswith("$argon2id$")
    assert verify_password(password, password_hash) is True


def test_write_admin_seed_sql_reads_secret_file_without_copying_plaintext(
    tmp_path: Path,
) -> None:
    """Đọc secret file, loại newline cuối và chỉ ghi hash vào generated SQL."""
    password = "temporary-build-secret"
    password_file = tmp_path / "admin-password"
    output_file = tmp_path / "generated" / "admin.sql"
    password_file.write_text(password + "\n", encoding="utf-8")

    write_admin_seed_sql(password_file, output_file)
    sql = output_file.read_text(encoding="utf-8")

    assert password not in sql
    assert "admin@study2work.example" in sql
    assert "ON CONFLICT (email) DO NOTHING" in sql
