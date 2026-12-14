from app.modules.shared.course_catalog.constants import IT_CATEGORY_SLUGS_SQL

COUNT_USER_COURSES = """
SELECT COUNT(*) AS total
FROM enrollments e JOIN courses c ON c.id = e.course_id
WHERE e.user_id = :user_id AND (CAST(:status AS VARCHAR) IS NULL OR e.status = CAST(:status AS
    VARCHAR))
"""

LIST_USER_COURSES = """
SELECT c.id AS course_id, c.name, c.description, c.thumbnail_url, c.price,
       c.status AS course_status, e.status AS enrollment_status, e.enrolled_at,
       CASE WHEN category.id IS NULL THEN NULL ELSE jsonb_build_object(
           'id', category.id,
           'name', category.name,
           'slug', category.slug
       ) END AS category
FROM enrollments e JOIN courses c ON c.id = e.course_id
LEFT JOIN categories AS category
    ON category.id = c.category_id
   AND category.status = 'ACTIVE'
   AND category.locale = 'vi-VN'
   AND category.slug IN ({category_slugs})
WHERE e.user_id = :user_id AND (CAST(:status AS VARCHAR) IS NULL OR e.status = CAST(:status AS
    VARCHAR))
ORDER BY e.enrolled_at DESC, e.id DESC
LIMIT :limit OFFSET :offset
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)
