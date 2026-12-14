"""Câu SQL tĩnh đếm và đọc trang khóa học cho API #73."""

from app.modules.shared.course_catalog.constants import IT_CATEGORY_SLUGS_SQL

COUNT_ADMIN_COURSES = """
SELECT
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE c.mentor_id IS NOT NULL AND m.id IS NULL) AS missing_mentor_count
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
WHERE (CAST(:status AS VARCHAR) IS NULL OR c.status = CAST(:status AS VARCHAR))
  AND (CAST(:mentor AS BIGINT) IS NULL OR c.mentor_id = CAST(:mentor AS BIGINT))
  AND (CAST(:category AS BIGINT) IS NULL OR EXISTS (
      SELECT 1 FROM categories AS selected_category
      WHERE selected_category.id = c.category_id
        AND selected_category.id = CAST(:category AS BIGINT)
        AND selected_category.status = 'ACTIVE'
        AND selected_category.locale = 'vi-VN'
        AND selected_category.slug IN ({category_slugs})
  ))
  AND (
      CAST(:q AS VARCHAR) IS NULL
      OR c.name ILIKE :q_pattern
      OR COALESCE(m.full_name, '') ILIKE :q_pattern
  )
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)

LIST_ADMIN_COURSES = """
SELECT
    c.id,
    c.name AS title,
    c.description,
    c.thumbnail_url,
    c.price,
    c.status,
    c.category_id,
    category.name AS category_name,
    category.slug AS category_slug,
    m.id AS mentor_id,
    m.full_name AS mentor_full_name,
    m.avatar_url AS mentor_avatar_url
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
LEFT JOIN categories AS category
    ON category.id = c.category_id
   AND category.status = 'ACTIVE'
   AND category.locale = 'vi-VN'
   AND category.slug IN ({category_slugs})
WHERE (CAST(:status AS VARCHAR) IS NULL OR c.status = CAST(:status AS VARCHAR))
  AND (CAST(:mentor AS BIGINT) IS NULL OR c.mentor_id = CAST(:mentor AS BIGINT))
  AND (CAST(:category AS BIGINT) IS NULL OR EXISTS (
      SELECT 1 FROM categories AS selected_category
      WHERE selected_category.id = c.category_id
        AND selected_category.id = CAST(:category AS BIGINT)
        AND selected_category.status = 'ACTIVE'
        AND selected_category.locale = 'vi-VN'
        AND selected_category.slug IN ({category_slugs})
  ))
  AND (
      CAST(:q AS VARCHAR) IS NULL
      OR c.name ILIKE :q_pattern
      OR COALESCE(m.full_name, '') ILIKE :q_pattern
  )
ORDER BY c.id ASC
LIMIT :limit OFFSET :offset
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)
