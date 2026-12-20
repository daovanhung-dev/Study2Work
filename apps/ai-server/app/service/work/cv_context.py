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
JOB_FIELDS = (
    "ten_vi_tri",
    "ten_cong_ty",
    "nganh",
    "cap_bac",
    "ky_nang",
    "kinh_nghiem",
    "dia_diem",
    "muc_luong",
    "mo_ta",
)
MAX_JOBS = 20
MAX_JOB_FIELD_LENGTH = 180


class StudentAuthenticationError(Exception):
    """Study rejected the current student access token."""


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
        raise StudentAuthenticationError

    base_url = os.getenv("WORK_API_BASE_URL", "http://127.0.0.1:3002/api/v1").rstrip("/")
    study_url = os.getenv("STUDY_API_BASE_URL", "http://127.0.0.1:3003/api/v1").rstrip("/")
    service_secret = os.getenv("SOWI_WORK_SERVICE_SECRET", "").strip()
    if not service_secret:
        raise WorkApiUnavailableError
    timeout = float(os.getenv("WORK_API_TIMEOUT", "10"))

    try:
        async with httpx.AsyncClient(timeout=timeout) as client:
            identity_response = await client.get(
                f"{study_url}/users/me",
                headers={"Authorization": f"Bearer {token.strip()}"},
            )
            if identity_response.status_code in (401, 403):
                raise StudentAuthenticationError
            if not identity_response.is_success:
                raise WorkApiUnavailableError
            try:
                identity = identity_response.json()
            except ValueError as error:
                raise WorkApiUnavailableError from error
            if not isinstance(identity, dict) or identity.get("success") is not True:
                raise WorkApiUnavailableError
            profile = identity.get("data")
            email = profile.get("email") if isinstance(profile, dict) else None
            if not isinstance(email, str) or not email.strip():
                raise StudentAuthenticationError

            response = await client.get(
                f"{base_url}/internal/sowi/students/me/cv",
                params={"email": email.strip().lower()},
                headers={"X-Sowi-Service-Key": service_secret},
            )
    except httpx.TimeoutException as error:
        raise WorkApiUnavailableError from error
    except httpx.RequestError as error:
        raise WorkApiUnavailableError from error

    if response.status_code in (401, 403):
        raise WorkApiUnavailableError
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


async def get_open_jobs_context() -> list[dict[str, str]]:
    """Read a bounded page of public Work jobs for CV-based matching."""

    base_url = os.getenv("WORK_API_BASE_URL", "http://127.0.0.1:3002/api/v1").rstrip("/")
    timeout = float(os.getenv("WORK_API_TIMEOUT", "10"))
    try:
        async with httpx.AsyncClient(timeout=timeout) as client:
            response = await client.get(f"{base_url}/jobs", params={"page": 1, "limit": MAX_JOBS})
    except httpx.RequestError as error:
        raise WorkApiUnavailableError from error

    if not response.is_success:
        raise WorkApiUnavailableError
    try:
        envelope = response.json()
    except ValueError as error:
        raise WorkApiUnavailableError from error
    if not isinstance(envelope, dict) or envelope.get("success") is not True:
        raise WorkApiUnavailableError
    jobs = envelope.get("data")
    if not isinstance(jobs, list):
        raise WorkApiUnavailableError

    projected: list[dict[str, str]] = []
    for job in jobs[:MAX_JOBS]:
        if not isinstance(job, dict):
            continue
        item = {
            field: value.strip()[:MAX_JOB_FIELD_LENGTH]
            for field in JOB_FIELDS
            if isinstance((value := job.get(field)), str) and value.strip()
        }
        if item.get("ten_vi_tri"):
            projected.append(item)
    return projected
