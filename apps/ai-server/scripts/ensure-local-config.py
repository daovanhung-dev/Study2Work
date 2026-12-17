from pathlib import Path
import secrets


APP_ROOT = Path(__file__).resolve().parents[1]
TEMPLATE_PATH = APP_ROOT / "judge0.conf.example"
CONFIG_PATH = APP_ROOT / ".env.local"


def main() -> None:
    if CONFIG_PATH.exists():
        CONFIG_PATH.chmod(0o600)
        return

    content = TEMPLATE_PATH.read_text(encoding="utf-8")
    replacements = {
        "__JUDGE0_AUTH_TOKEN__": secrets.token_hex(32),
        "__REDIS_PASSWORD__": secrets.token_hex(32),
        "__POSTGRES_PASSWORD__": secrets.token_hex(32),
        "__SECRET_KEY_BASE__": secrets.token_hex(64),
    }
    for marker, value in replacements.items():
        content = content.replace(marker, value)

    CONFIG_PATH.write_text(content, encoding="utf-8")
    CONFIG_PATH.chmod(0o600)


if __name__ == "__main__":
    main()
