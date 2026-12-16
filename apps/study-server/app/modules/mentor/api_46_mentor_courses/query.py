from app.modules.shared.course_catalog.constants import IT_CATEGORY_SLUGS_SQL

LIST_MENTOR_COURSES = """
SELECT
    c.id,
    c.name AS title,
    c.description,
    c.thumbnail_url,
    c.status,
    m.id AS mentor_id,
    m.full_name AS mentor_full_name,
    m.avatar_url AS mentor_avatar_url,
    category.id AS category_id,
    category.name AS category_name,
    category.slug AS category_slug
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
LEFT JOIN categories AS category
    ON category.id = c.category_id
   AND category.status = 'ACTIVE'
   AND category.locale = 'vi-VN'
   AND category.slug IN ({category_slugs})
WHERE c.mentor_id = :mentor_id
  AND c.status IS DISTINCT FROM 'DELETED'
ORDER BY c.created_at DESC, c.id ASC
LIMIT :limit OFFSET :offset
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)

LIST_MENTOR_COURSES_BY_STATUS = """
SELECT
    c.id,
    c.name AS title,
    c.description,
    c.thumbnail_url,
    c.status,
    m.id AS mentor_id,
    m.full_name AS mentor_full_name,
    m.avatar_url AS mentor_avatar_url,
    category.id AS category_id,
    category.name AS category_name,
    category.slug AS category_slug
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
LEFT JOIN categories AS category
    ON category.id = c.category_id
   AND category.status = 'ACTIVE'
   AND category.locale = 'vi-VN'
   AND category.slug IN ({category_slugs})
WHERE c.mentor_id = :mentor_id
  AND c.status IS DISTINCT FROM 'DELETED'
  AND c.status = :status
ORDER BY c.created_at DESC, c.id ASC
LIMIT :limit OFFSET :offset
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)

COUNT_MENTOR_COURSES = """
SELECT
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE m.id IS NULL) AS missing_mentor_count
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
WHERE c.mentor_id = :mentor_id
  AND c.status IS DISTINCT FROM 'DELETED'
"""

COUNT_MENTOR_COURSES_BY_STATUS = """
SELECT
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE m.id IS NULL) AS missing_mentor_count
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
WHERE c.mentor_id = :mentor_id
  AND c.status IS DISTINCT FROM 'DELETED'
  AND c.status = :status
"""
