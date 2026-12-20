from __future__ import annotations

import json
import os
from typing import Any

import httpx

CV_FIELDS = (
    "vitri",
    "nganh",
    "muctieunghiep",
    "hocvan",
    "kinhnghiem",
    "kynang",
    "ngoaingu",
    "chungchi",
    "duan",
    "giaithuong",
    "hoatdong",
    "portfolio",
    "luongmongmuon",
)
MAX_FIELD_LENGTH = 2_000
MAX_CONTEXT_LENGTH = 12_000


class WorkAuthenticationError(Exception):
    """Work rejected the linked student access token."""


class WorkApiUnavailableError(Exception):
    """Work could not return a valid own-CV response."""


def _project_cv(cv: dict[str, Any]) -> dict[str, str]:
    projected: dict[str, str] = {}
    for field in CV_FIELDS:
        value = cv.get(field)
        if isinstance(value, str) and value.strip():
            projected[field] = value.strip()[:MAX_FIELD_LENGTH]

    serialized = json.dumps(projected, ensure_ascii=False, separators=(",", ":"))
    while len(serialized) > MAX_CONTEXT_LENGTH and projected:
        longest_field = max(projected, key=lambda field: len(projected[field]))
        projected[longest_field] = projected[longest_field][: max(0, len(projected[longest_field]) - 500)]
        if not projected[longest_field]:
            projected.pop(longest_field)
        serialized = json.dumps(projected, ensure_ascii=False, separators=(",", ":"))
    return projected


async def get_own_cv_context(authorization: str | None) -> dict[str, str] | None:
    if authorization is None:
        return None

    scheme, separator, token = authorization.partition(" ")
    if not separator or scheme.lower() != "bearer" or not token.strip():
        raise WorkAuthenticationError

    base_url = os.getenv("WORK_API_BASE_URL", "http://127.0.0.1:3002/api/v1").rstrip("/")
    timeout = float(os.getenv("WORK_API_TIMEOUT", "10"))

    try:
        async with httpx.AsyncClient(timeout=timeout) as client:
            response = await client.get(
                f"{base_url}/students/me/cv",
                headers={"Authorization": f"Bearer {token.strip()}"},
            )
    except httpx.TimeoutException as error:
        raise WorkApiUnavailableError from error
    except httpx.RequestError as error:
        raise WorkApiUnavailableError from error

    if response.status_code in (401, 403):
        raise WorkAuthenticationError
    if response.status_code == 404:
        try:
            error_envelope = response.json()
        except ValueError as error:
            raise WorkApiUnavailableError from error
        if isinstance(error_envelope, dict) and error_envelope.get("businessCode") == "CV_NOT_FOUND":
            return {}
        raise WorkApiUnavailableError
    if not response.is_success:
        raise WorkApiUnavailableError

    try:
        envelope = response.json()
    except ValueError as error:
        raise WorkApiUnavailableError from error

    if not isinstance(envelope, dict) or envelope.get("success") is not True:
        raise WorkApiUnavailableError
    cv = envelope.get("data")
    if not isinstance(cv, dict):
        raise WorkApiUnavailableError

    return _project_cv(cv)
