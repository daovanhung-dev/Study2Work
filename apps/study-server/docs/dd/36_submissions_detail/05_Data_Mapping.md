---
title: "Data Mapping"
order: 5
dd_id: "036"
api_name: "Xác nhận dữ liệu đã nộp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_STUDENT_SUBMISSION` | `SELECT` | `assignment_submissions`, `assignments`, `uploads` |

## SQL source excerpts

### `FIND_STUDENT_SUBMISSION` — SELECT

Source: `query.py`; identified tables: `assignment_submissions`, `assignments`, `uploads`.

```sql
SELECT s.id, s.assignment_id, s.user_id, s.content, s.status, s.submitted_at,
       CASE WHEN UPPER(s.status) = 'GRADED' THEN s.score ELSE NULL END AS score,
       CASE WHEN UPPER(s.status) = 'GRADED' THEN s.feedback ELSE NULL END AS feedback,
       u.id AS file_id, u.file_name AS file_name, u.url AS file_url,
       u.content_type AS file_content_type, u.size_bytes AS file_size_bytes,
       u.status AS file_status
FROM assignment_submissions s
LEFT JOIN assignments a ON a.id = s.assignment_id
LEFT JOIN uploads u ON u.url = s.file_url AND u.owner_id = s.user_id
  AND u.purpose = 'SUBMISSION' AND u.course_id = a.course_id
WHERE s.id = :submission_id AND s.user_id = :user_id
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
