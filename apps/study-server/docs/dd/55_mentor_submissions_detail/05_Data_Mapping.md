---
title: "Data Mapping"
order: 5
dd_id: "055"
api_name: "Lấy bài làm và rubric Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_SUBMISSION` | `SELECT` | `assignment_submissions`, `uploads`, `assignments`, `courses`, `LATERAL` |

## SQL source excerpts

### `FIND_MENTOR_SUBMISSION` — SELECT

Source: `query.py`; identified tables: `assignment_submissions`, `uploads`, `assignments`, `courses`, `LATERAL`.

```sql
SELECT
    s.id,
    s.assignment_id,
    s.user_id,
    s.content,
    s.status,
    s.submitted_at,
    s.score,
    s.feedback,
    a.id AS matched_assignment_id,
    a.course_id,
    c.id AS matched_course_id,
    c.mentor_id,
    asset.id AS file_id,
    asset.name AS file_name,
    asset.url AS file_url,
    asset.content_type AS file_content_type,
    asset.size_bytes AS file_size_bytes,
    asset.status AS file_status
FROM assignment_submissions AS s
LEFT JOIN assignments AS a ON a.id = s.assignment_id
LEFT JOIN courses AS c ON c.id = a.course_id
LEFT JOIN LATERAL (
    SELECT
        u.id,
        u.file_name AS name,
        u.url,
        u.content_type,
        u.size_bytes,
        u.status
    FROM uploads AS u
    WHERE u.url = s.file_url
      AND u.owner_id = s.user_id
      AND u.purpose = 'SUBMISSION'
      AND u.course_id = a.course_id
    ORDER BY u.id ASC
    LIMIT 1
) AS asset ON TRUE
WHERE s.id = :submission_id
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `500`, `404`, `403`.
