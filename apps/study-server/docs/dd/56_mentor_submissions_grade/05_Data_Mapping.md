---
title: "Data Mapping"
order: 5
dd_id: "056"
api_name: "Lưu điểm bài làm Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_SUBMISSION_FOR_GRADE` | `SELECT` | `assignment_submissions`, `assignments`, `courses`, `OF` |
| `query.py` | `UPDATE_MENTOR_SUBMISSION_GRADE` | `UPDATE` | `assignments`, `courses`, `assignment_submissions` |
| `query.py` | `FIND_GRADED_SUBMISSION_UPLOAD` | `SELECT` | `uploads` |

## SQL source excerpts

### `LOCK_MENTOR_SUBMISSION_FOR_GRADE` — SELECT

Source: `query.py`; identified tables: `assignment_submissions`, `assignments`, `courses`, `OF`.

```sql
SELECT
    s.id,
    s.assignment_id,
    s.user_id,
    s.content,
    s.file_url,
    s.submitted_at,
    s.score,
    s.feedback,
    s.status,
    a.id AS matched_assignment_id,
    a.course_id,
    a.max_score,
    c.id AS matched_course_id,
    c.mentor_id
FROM assignment_submissions AS s
LEFT JOIN assignments AS a ON a.id = s.assignment_id
LEFT JOIN courses AS c ON c.id = a.course_id
WHERE s.id = :submission_id
LIMIT 1
FOR UPDATE OF s
```

### `UPDATE_MENTOR_SUBMISSION_GRADE` — UPDATE

Source: `query.py`; identified tables: `assignments`, `courses`, `assignment_submissions`.

```sql
UPDATE assignment_submissions AS s
SET
    score = CAST(:score AS NUMERIC(6,2)),
    status = 'GRADED'
WHERE s.id = :submission_id
  AND s.assignment_id = :assignment_id
  AND EXISTS (
      SELECT 1
      FROM assignments AS a
      JOIN courses AS c ON c.id = a.course_id
      WHERE a.id = s.assignment_id
        AND c.mentor_id = :mentor_id
  )
RETURNING
    s.id,
    s.assignment_id,
    s.user_id,
    s.content,
    s.file_url,
    s.submitted_at,
    s.score,
    s.feedback,
    s.status
```

### `FIND_GRADED_SUBMISSION_UPLOAD` — SELECT

Source: `query.py`; identified tables: `uploads`.

```sql
SELECT
    u.id,
    u.file_name AS name,
    u.url,
    u.content_type,
    u.size_bytes,
    u.status
FROM uploads AS u
WHERE u.url = :file_url
  AND u.owner_id = :user_id
  AND u.purpose = 'SUBMISSION'
  AND u.course_id = :course_id
ORDER BY u.id ASC
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_VALIDATION_ERROR`.
- HTTP status literals trong response helper: `500`, `404`, `403`, `422`.
