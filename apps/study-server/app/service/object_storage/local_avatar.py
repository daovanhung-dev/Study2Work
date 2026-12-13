"""Storage ảnh thật trên filesystem, chỉ được chọn trong chế độ thử nghiệm local."""

from pathlib import Path
from urllib.parse import urlsplit
from uuid import uuid4


class LocalAvatarStorageProvider:
    """Ghi file ảnh bất biến để upload trước save không ghi đè avatar đang dùng."""

    def __init__(self, root: str, base_url: str) -> None:
        """Giới hạn URL phục vụ file ở loopback, không nhận đường dẫn từ client."""
        parsed = urlsplit(base_url)
        if (
            parsed.scheme != "http"
            or parsed.hostname not in ("127.0.0.1", "localhost", "::1")
            or parsed.username
            or parsed.password
        ):
            raise RuntimeError("Local avatar URL must use loopback HTTP.")
        self.root = Path(root).resolve()
        self.base_url = base_url.rstrip("/")

    def upload(self, *, user_id: int, content: bytes, content_type: str) -> str:
        """Lưu đúng bytes đã qua validation; mỗi lần upload có key mới và public URL riêng."""
        suffix = {"image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp"}.get(
            content_type
        )
        if user_id <= 0 or suffix is None:
            raise RuntimeError("Invalid local avatar metadata.")
        key = f"avatars/{user_id}/{uuid4().hex}{suffix}"
        target = self.root / key
        target.parent.mkdir(parents=True, exist_ok=True)
        with target.open("xb") as stream:
            stream.write(content)
        return f"{self.base_url}/{key}"
