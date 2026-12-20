---
title: "Định nghĩa table"
dd_id: "032"
api_name: "Lấy điểm/kết quả được phép xem"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `ATTEMPT_RESULT_BY_ID` | `SELECT` | `quiz_questions`, `quiz_attempts`, `quizzes` |
| `query.py` | `ATTEMPT_ANSWERS_BY_ID` | `SELECT` | `quiz_attempts`, `quiz_questions`, `quiz_answers` |

## Source references

- [`api_32_attempts_result`](../../../app/modules/student/api_32_attempts_result/)
- [`__init__.py`](../../../app/modules/student/api_32_attempts_result/__init__.py), [`models.py`](../../../app/modules/student/api_32_attempts_result/models.py), [`query.py`](../../../app/modules/student/api_32_attempts_result/query.py), [`validate.py`](../../../app/modules/student/api_32_attempts_result/validate.py), [`view.py`](../../../app/modules/student/api_32_attempts_result/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
