---
title: "Data Mapping"
order: 5
dd_id: "097"
api_name: "Lấy reported discussions"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_REPORTED_DISCUSSIONS` | `SELECT` | `discussions`, `discussion_reports` |
| `query.py` | `COUNT_ADMIN_REPORTED_DISCUSSION_SUMMARY` | `SELECT` | `discussion_reports`, `discussions` |
| `query.py` | `LIST_ADMIN_REPORTED_DISCUSSIONS` | `SELECT` | `discussion_reports`, `latest_matching_reports`, `discussions`, `active_report_counts`, `users` |

## SQL source excerpts

### `COUNT_ADMIN_REPORTED_DISCUSSIONS` — SELECT

Source: `query.py`; identified tables: `discussions`, `discussion_reports`.

```sql
SELECT COUNT(DISTINCT d.id)::BIGINT AS total
FROM discussions AS d
JOIN discussion_reports AS r ON r.discussion_id = d.id
WHERE r.status IN ('OPEN', 'IN_REVIEW')
  AND d.deleted_at IS NULL
  AND (CAST(:reason AS VARCHAR) IS NULL OR r.reason_code = CAST(:reason AS VARCHAR))
  AND (CAST(:severity AS VARCHAR) IS NULL OR r.severity = CAST(:severity AS VARCHAR))
  AND (CAST(:status AS VARCHAR) IS NULL OR r.status = CAST(:status AS VARCHAR))
  AND (
      CAST(:q AS VARCHAR) IS NULL
      OR CAST(d.id AS VARCHAR) = CAST(:q AS VARCHAR)
      OR POSITION(LOWER(CAST(:q AS VARCHAR)) IN LOWER(d.content)) > 0
  )
```

### `COUNT_ADMIN_REPORTED_DISCUSSION_SUMMARY` — SELECT

Source: `query.py`; identified tables: `discussion_reports`, `discussions`.

```sql
SELECT
    COUNT(*) FILTER (WHERE r.status = 'OPEN')::BIGINT AS open_reports,
    COUNT(*) FILTER (WHERE r.status = 'IN_REVIEW')::BIGINT AS in_review_reports
FROM discussion_reports AS r
JOIN discussions AS d ON d.id = r.discussion_id
WHERE r.status IN ('OPEN', 'IN_REVIEW')
  AND d.deleted_at IS NULL
```

### `LIST_ADMIN_REPORTED_DISCUSSIONS` — SELECT

Source: `query.py`; identified tables: `discussion_reports`, `latest_matching_reports`, `discussions`, `active_report_counts`, `users`.

```sql
WITH latest_matching_reports AS (
    SELECT DISTINCT ON (r.discussion_id)
        r.discussion_id,
        r.reason_code,
        r.severity,
        r.status,
        r.created_at
    FROM discussion_reports AS r
    JOIN discussions AS d ON d.id = r.discussion_id
    WHERE r.status IN ('OPEN', 'IN_REVIEW')
      AND d.deleted_at IS NULL
      AND (CAST(:reason AS VARCHAR) IS NULL OR r.reason_code = CAST(:reason AS VARCHAR))
      AND (CAST(:severity AS VARCHAR) IS NULL OR r.severity = CAST(:severity AS VARCHAR))
      AND (CAST(:status AS VARCHAR) IS NULL OR r.status = CAST(:status AS VARCHAR))
      AND (
          CAST(:q AS VARCHAR) IS NULL
          OR CAST(d.id AS VARCHAR) = CAST(:q AS VARCHAR)
          OR POSITION(LOWER(CAST(:q AS VARCHAR)) IN LOWER(d.content)) > 0
      )
    ORDER BY r.discussion_id, r.created_at DESC, r.id DESC
), active_report_counts AS (
    SELECT r.discussion_id, COUNT(*)::BIGINT AS report_count
    FROM discussion_reports AS r
    JOIN discussions AS d ON d.id = r.discussion_id
    WHERE r.status IN ('OPEN', 'IN_REVIEW')
      AND d.deleted_at IS NULL
    GROUP BY r.discussion_id
)
SELECT
    d.id,
    d.course_id,
    d.content,
    d.moderation_status AS status,
    u.id AS author_id,
    u.full_name AS author_full_name,
    u.avatar_url AS author_avatar_url,
    counts.report_count,
    r.reason_code AS latest_report_reason_code,
    r.severity AS latest_report_severity,
    r.status AS latest_report_status,
    r.created_at AS latest_report_created_at
FROM latest_matching_reports AS r
JOIN discussions AS d ON d.id = r.discussion_id
JOIN active_report_counts AS counts ON counts.discussion_id = d.id
LEFT JOIN users AS u ON u.id = d.user_id
WHERE d.deleted_at IS NULL
ORDER BY r.created_at DESC, d.id DESC
LIMIT :limit OFFSET :offset
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `500`.
