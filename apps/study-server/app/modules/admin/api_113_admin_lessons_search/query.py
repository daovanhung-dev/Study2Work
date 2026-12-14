"""Static SQL for consistent lesson search counts and pages."""

COUNT_ADMIN_LESSONS_SEARCH = """
SELECT COUNT(*) AS total
FROM lessons AS l
WHERE l.status IS DISTINCT FROM 'DELETED'
  AND (CAST(:course_id AS BIGINT) IS NULL OR l.course_id = CAST(:course_id AS BIGINT))
  AND (CAST(:status AS VARCHAR) IS NULL OR l.status = CAST(:status AS VARCHAR))
  AND (CAST(:lesson_type AS VARCHAR) IS NULL OR
       CASE WHEN NULLIF(BTRIM(l.video_url), '') IS NULL THEN 'TEXT' ELSE 'VIDEO' END = :lesson_type)
  AND (CAST(:q AS VARCHAR) IS NULL OR l.name ILIKE :q_pattern OR COALESCE(l.content, '') ILIKE :q_pattern)
"""

LIST_ADMIN_LESSONS_SEARCH = """
SELECT
    l.id,
    l.course_id,
    l.name AS title,
    l.content,
    l.video_url,
    l.sort_order AS \"order\",
    l.status,
    CASE WHEN NULLIF(BTRIM(l.video_url), '') IS NULL THEN 'TEXT' ELSE 'VIDEO' END AS type
FROM lessons AS l
WHERE l.status IS DISTINCT FROM 'DELETED'
  AND (CAST(:course_id AS BIGINT) IS NULL OR l.course_id = CAST(:course_id AS BIGINT))
  AND (CAST(:status AS VARCHAR) IS NULL OR l.status = CAST(:status AS VARCHAR))
  AND (CAST(:lesson_type AS VARCHAR) IS NULL OR
       CASE WHEN NULLIF(BTRIM(l.video_url), '') IS NULL THEN 'TEXT' ELSE 'VIDEO' END = :lesson_type)
  AND (CAST(:q AS VARCHAR) IS NULL OR l.name ILIKE :q_pattern OR COALESCE(l.content, '') ILIKE :q_pattern)
ORDER BY l.course_id ASC, l.sort_order ASC NULLS LAST, l.id ASC
LIMIT :limit OFFSET :offset
"""
