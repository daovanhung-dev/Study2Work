---
title: "Định nghĩa table"
dd_id: "030"
api_name: "Autosave/lưu câu trả lời"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ATTEMPT_BY_ID` | `SELECT` | `quiz_attempts` |
| `query.py` | `FIND_QUESTION_BY_ID` | `SELECT` | `quiz_questions` |
| `query.py` | `DELETE_QUESTION_ANSWERS` | `DELETE` | `quiz_answers` |
| `query.py` | `INSERT_ANSWER` | `INSERT` | `quiz_answers` |
| `query.py` | `FIND_ATTEMPT_ANSWERS` | `SELECT` | `quiz_answers` |
| `query.py` | `FIND_CHOICES_BY_IDS` | `SELECT` | `quiz_choices` |

## Source references

- [`api_30_attempts_answers`](../../../app/modules/student/api_30_attempts_answers/)
- [`__init__.py`](../../../app/modules/student/api_30_attempts_answers/__init__.py), [`models.py`](../../../app/modules/student/api_30_attempts_answers/models.py), [`query.py`](../../../app/modules/student/api_30_attempts_answers/query.py), [`validate.py`](../../../app/modules/student/api_30_attempts_answers/validate.py), [`view.py`](../../../app/modules/student/api_30_attempts_answers/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
