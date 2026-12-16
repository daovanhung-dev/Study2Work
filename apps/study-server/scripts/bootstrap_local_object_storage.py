"""Khởi tạo bucket local và policy đọc video không cần xác thực."""

from __future__ import annotations

import json
import os
import time
from urllib.parse import urlsplit

import boto3
from botocore.config import Config
from botocore.exceptions import ClientError, EndpointConnectionError


def _required_environment(name: str) -> str:
    """Đọc biến môi trường bắt buộc và dừng an toàn nếu biến chưa được cấu hình."""

    value = os.environ.get(name, "").strip()
    if not value:
        raise SystemExit(f"Missing required environment variable: {name}")
    return value


def _create_local_client(endpoint_url: str):
    """Tạo S3 client chỉ khi endpoint local trỏ tới loopback."""

    parsed = urlsplit(endpoint_url)
    if parsed.scheme != "http" or parsed.hostname not in {"127.0.0.1", "localhost", "::1"}:
        raise SystemExit("Local storage bootstrap only accepts an HTTP loopback endpoint.")

    return boto3.client(
        "s3",
        endpoint_url=endpoint_url,
        region_name=_required_environment("OBJECT_STORAGE_REGION"),
        aws_access_key_id=_required_environment("OBJECT_STORAGE_ACCESS_KEY_ID"),
        aws_secret_access_key=_required_environment("OBJECT_STORAGE_SECRET_ACCESS_KEY"),
        config=Config(s3={"addressing_style": "path"}, retries={"total_max_attempts": 1}),
    )


def _wait_for_bucket_endpoint(client) -> None:
    """Chờ RustFS nhận request hoặc báo lỗi kết nối sau thời hạn hữu hạn."""

    for attempt in range(30):
        try:
            client.list_buckets()
            return
        except EndpointConnectionError:
            if attempt == 29:
                raise SystemExit(
                    "Local RustFS did not become reachable within 30 seconds."
                ) from None
            time.sleep(1)


def _ensure_bucket(client, bucket: str) -> None:
    """Tạo bucket khi chưa tồn tại và giữ nguyên dữ liệu bucket hiện có."""

    try:
        client.head_bucket(Bucket=bucket)
    except ClientError as error:
        code = error.response.get("Error", {}).get("Code", "")
        if code not in {"404", "NoSuchBucket", "NotFound"}:
            raise SystemExit("Could not inspect the local lecture bucket.") from None
        try:
            client.create_bucket(Bucket=bucket)
        except ClientError as create_error:
            code = create_error.response.get("Error", {}).get("Code", "")
            if code != "BucketAlreadyOwnedByYou":
                raise SystemExit("Could not create the local lecture bucket.") from None


def _set_read_only_policy(client, bucket: str) -> None:
    """Cho phép anonymous GetObject trong bucket mà không cấp quyền list/write."""

    policy = {
        "Version": "2012-10-17",
        "Statement": [
            {
                "Sid": "LocalLectureVideoReadOnly",
                "Effect": "Allow",
                "Principal": "*",
                "Action": ["s3:GetObject"],
                "Resource": [f"arn:aws:s3:::{bucket}/*"],
            }
        ],
    }
    client.put_bucket_policy(Bucket=bucket, Policy=json.dumps(policy))


def main() -> None:
    """Chờ local RustFS, tạo bucket nếu cần và áp dụng policy đọc tối thiểu."""

    bucket = _required_environment("OBJECT_STORAGE_BUCKET")
    endpoint_url = _required_environment("OBJECT_STORAGE_ENDPOINT_URL")
    public_url = _required_environment("OBJECT_STORAGE_PUBLIC_BASE_URL")
    public = urlsplit(public_url)
    if public.scheme != "http" or public.hostname not in {"127.0.0.1", "localhost", "::1"}:
        raise SystemExit("Local storage bootstrap only accepts a public URL on loopback.")
    if public.path.rstrip("/") != f"/{bucket}":
        raise SystemExit("Local public URL path must match the configured bucket.")

    client = _create_local_client(endpoint_url)
    _wait_for_bucket_endpoint(client)
    _ensure_bucket(client, bucket)
    _set_read_only_policy(client, bucket)
    print(f"Local lecture bucket ready: {bucket}")


if __name__ == "__main__":
    main()
