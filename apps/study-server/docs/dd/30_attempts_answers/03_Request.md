---
title: "Request"
order: 3
dd_id: "030"
api_name: "Autosave/lưu câu trả lời"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `attempt_answer` — `PUT /api/v1/attempts/{attempt_id}/answers`

```python
def attempt_answer(payload: SaveAnswerRequest, request: Request, attempt_id: str = Path(include_in_schema=False), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `SaveAnswerRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `question_id` | `int` | `required` |
| `choice_ids` | `list[int] &#124; None` | `None` |
| `answer` | `str` | `Field(default='', validation_alias=AliasChoices('answer(s)', 'answer', 'choice_id'))` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
