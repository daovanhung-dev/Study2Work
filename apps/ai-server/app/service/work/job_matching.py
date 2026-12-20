from __future__ import annotations

import re
import unicodedata
from collections.abc import Sequence


JOB_INTENT_TERMS = (
    "việc làm",
    "công việc",
    "tuyển dụng",
    "vị trí phù hợp",
    "jd",
    "job",
)


def _normalize(value: str) -> str:
    folded = unicodedata.normalize("NFKD", value.lower().replace("đ", "d"))
    without_marks = "".join(character for character in folded if not unicodedata.combining(character))
    return re.sub(r"[^a-z0-9+#]+", " ", without_marks).strip()


def _job_skills(value: str) -> list[str]:
    return [skill.strip() for skill in re.split(r"[,;|/]+", value) if skill.strip()]


def match_job_intent(messages: Sequence[dict[str, str]]) -> bool:
    latest_user_message = next(
        (message.get("content", "") for message in reversed(messages) if message.get("role") == "user"),
        "",
    )
    normalized = f" {_normalize(latest_user_message)} "
    return any(f" {_normalize(term)} " in normalized for term in JOB_INTENT_TERMS)


def build_job_match_reply(
    messages: Sequence[dict[str, str]],
    cv_context: dict[str, str] | None,
    jobs_context: list[dict[str, str]] | None,
    *,
    limit: int = 3,
) -> str | None:
    """Return grounded job matches for job-search prompts from a linked Work account."""

    if not cv_context or not match_job_intent(messages):
        return None

    if not jobs_context:
        return "Hiện chưa có tin tuyển dụng trong Work để đối chiếu với CV của bạn."

    cv_text = _normalize(" ".join(cv_context.values()))
    ranked: list[tuple[int, int, int, dict[str, str], list[str], list[str]]] = []
    for index, job in enumerate(jobs_context):
        skills = _job_skills(job.get("ky_nang", ""))
        if not skills:
            continue
        matched = [skill for skill in skills if f" {_normalize(skill)} " in f" {cv_text} "]
        missing = [skill for skill in skills if skill not in matched]
        ranked.append((len(matched), len(skills), -index, job, matched, missing))

    ranked.sort(key=lambda item: (item[0] / item[1], item[0], item[2]), reverse=True)
    recommendations = [item for item in ranked if item[0] > 0][:limit]
    if not recommendations:
        return "Chưa tìm thấy tin tuyển dụng nào khớp rõ với kỹ năng trong CV hiện tại."

    lines = [f"Dựa trên CV, đây là {len(recommendations)} vị trí khớp nhất trong danh sách Work:"]
    for index, (_, _, _, job, matched, missing) in enumerate(recommendations, start=1):
        title = job.get("ten_vi_tri", "Vị trí chưa có tên")
        company = job.get("ten_cong_ty", "")
        lines.append(f"{index}. **{title}**" + (f" — {company}" if company else ""))
        lines.append(f"   - Kỹ năng khớp: {', '.join(matched)}.")
        if missing:
            lines.append(f"   - Nên bổ sung: {', '.join(missing[:3])}.")
        else:
            lines.append("   - Các kỹ năng trong JD đều xuất hiện trong CV.")
    return "\n".join(lines)
