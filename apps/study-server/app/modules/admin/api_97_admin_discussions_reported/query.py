"""Các câu SQL tĩnh đếm và đọc Discussion trong hàng chờ report API #97."""

COUNT_ADMIN_REPORTED_DISCUSSIONS = """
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
"""

COUNT_ADMIN_REPORTED_DISCUSSION_SUMMARY = """
SELECT
    COUNT(*) FILTER (WHERE r.status = 'OPEN')::BIGINT AS open_reports,
    COUNT(*) FILTER (WHERE r.status = 'IN_REVIEW')::BIGINT AS in_review_reports
FROM discussion_reports AS r
JOIN discussions AS d ON d.id = r.discussion_id
WHERE r.status IN ('OPEN', 'IN_REVIEW')
  AND d.deleted_at IS NULL
"""

LIST_ADMIN_REPORTED_DISCUSSIONS = """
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
"""
