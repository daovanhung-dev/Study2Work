"""Câu SQL tĩnh đếm và đọc trang khóa học cho API #73."""

COUNT_ADMIN_COURSES = """
SELECT
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE c.mentor_id IS NOT NULL AND m.id IS NULL) AS missing_mentor_count
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
WHERE (CAST(:status AS VARCHAR) IS NULL OR c.status = CAST(:status AS VARCHAR))
  AND (CAST(:mentor AS BIGINT) IS NULL OR c.mentor_id = CAST(:mentor AS BIGINT))
  AND (CAST(:category AS BIGINT) IS NULL OR c.category_id = CAST(:category AS BIGINT))
  AND (
      CAST(:q AS VARCHAR) IS NULL
      OR c.name ILIKE :q_pattern
      OR COALESCE(m.full_name, '') ILIKE :q_pattern
  )
"""

LIST_ADMIN_COURSES = """
SELECT
    c.id,
    c.name AS title,
    c.description,
    c.thumbnail_url,
    c.price,
    c.status,
    c.category_id,
    m.id AS mentor_id,
    m.full_name AS mentor_full_name,
    m.avatar_url AS mentor_avatar_url
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
WHERE (CAST(:status AS VARCHAR) IS NULL OR c.status = CAST(:status AS VARCHAR))
  AND (CAST(:mentor AS BIGINT) IS NULL OR c.mentor_id = CAST(:mentor AS BIGINT))
  AND (CAST(:category AS BIGINT) IS NULL OR c.category_id = CAST(:category AS BIGINT))
  AND (
      CAST(:q AS VARCHAR) IS NULL
      OR c.name ILIKE :q_pattern
      OR COALESCE(m.full_name, '') ILIKE :q_pattern
  )
ORDER BY c.id ASC
LIMIT :limit OFFSET :offset
"""
