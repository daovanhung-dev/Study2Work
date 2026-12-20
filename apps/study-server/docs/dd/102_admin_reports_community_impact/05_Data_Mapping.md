---
title: "Data Mapping"
order: 5
dd_id: "102"
api_name: "Lấy dữ liệu tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_COMMUNITY_IMPACT_LEARNERS` | `SELECT` | `enrollments` |
| `query.py` | `COUNT_COMMUNITY_IMPACT_COMPLETIONS` | `SELECT` | `enrollments` |
| `query.py` | `COUNT_COMMUNITY_IMPACT_TOPICS` | `SELECT` | `discussions` |
| `query.py` | `COUNT_COMMUNITY_IMPACT_REPLIES` | `SELECT` | `discussions` |
| `query.py` | `GET_COMMUNITY_IMPACT_DAILY_SERIES` | `SELECT` | `generate_series`, `enrollments`, `discussions`, `calendar`, `enrollments_by_day`, `completions_by_day`, `topics_by_day`, `replies_by_day` |

## SQL source excerpts

### `COUNT_COMMUNITY_IMPACT_LEARNERS` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT COUNT(DISTINCT user_id)::BIGINT AS total
FROM enrollments
WHERE CAST(enrolled_at AS DATE) BETWEEN :from_date AND :to_date
```

### `COUNT_COMMUNITY_IMPACT_COMPLETIONS` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT COUNT(*)::BIGINT AS total
FROM enrollments
WHERE completed_at IS NOT NULL
  AND CAST(completed_at AS DATE) BETWEEN :from_date AND :to_date
```

### `COUNT_COMMUNITY_IMPACT_TOPICS` — SELECT

Source: `query.py`; identified tables: `discussions`.

```sql
SELECT COUNT(*)::BIGINT AS total
FROM discussions
WHERE parent_id IS NULL
  AND CAST(created_at AS DATE) BETWEEN :from_date AND :to_date
```

### `COUNT_COMMUNITY_IMPACT_REPLIES` — SELECT

Source: `query.py`; identified tables: `discussions`.

```sql
SELECT COUNT(*)::BIGINT AS total
FROM discussions
WHERE parent_id IS NOT NULL
  AND CAST(created_at AS DATE) BETWEEN :from_date AND :to_date
```

### `GET_COMMUNITY_IMPACT_DAILY_SERIES` — SELECT

Source: `query.py`; identified tables: `generate_series`, `enrollments`, `discussions`, `calendar`, `enrollments_by_day`, `completions_by_day`, `topics_by_day`, `replies_by_day`.

```sql
WITH calendar AS (
    SELECT day::DATE AS report_date
    FROM generate_series(
        CAST(:from_date AS DATE),
        CAST(:to_date AS DATE),
        INTERVAL '1 day'
    ) AS day
),
enrollments_by_day AS (
    SELECT CAST(enrolled_at AS DATE) AS report_date, COUNT(DISTINCT user_id)::BIGINT AS total
    FROM enrollments
    WHERE CAST(enrolled_at AS DATE) BETWEEN :from_date AND :to_date
    GROUP BY CAST(enrolled_at AS DATE)
),
completions_by_day AS (
    SELECT CAST(completed_at AS DATE) AS report_date, COUNT(*)::BIGINT AS total
    FROM enrollments
    WHERE completed_at IS NOT NULL
      AND CAST(completed_at AS DATE) BETWEEN :from_date AND :to_date
    GROUP BY CAST(completed_at AS DATE)
),
topics_by_day AS (
    SELECT CAST(created_at AS DATE) AS report_date, COUNT(*)::BIGINT AS total
    FROM discussions
    WHERE parent_id IS NULL
      AND CAST(created_at AS DATE) BETWEEN :from_date AND :to_date
    GROUP BY CAST(created_at AS DATE)
),
replies_by_day AS (
    SELECT CAST(created_at AS DATE) AS report_date, COUNT(*)::BIGINT AS total
    FROM discussions
    WHERE parent_id IS NOT NULL
      AND CAST(created_at AS DATE) BETWEEN :from_date AND :to_date
    GROUP BY CAST(created_at AS DATE)
)
SELECT calendar.report_date,
       COALESCE(enrollments_by_day.total, 0)::BIGINT AS unique_enrolled_learners,
       COALESCE(completions_by_day.total, 0)::BIGINT AS course_completions,
       COALESCE(topics_by_day.total, 0)::BIGINT AS discussion_topics_created,
       COALESCE(replies_by_day.total, 0)::BIGINT AS discussion_replies_created
FROM calendar
LEFT JOIN enrollments_by_day USING (report_date)
LEFT JOIN completions_by_day USING (report_date)
LEFT JOIN topics_by_day USING (report_date)
LEFT JOIN replies_by_day USING (report_date)
ORDER BY calendar.report_date ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `500`.
