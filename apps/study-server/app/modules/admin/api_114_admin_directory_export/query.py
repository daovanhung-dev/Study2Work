"""Static SQL for owner-bound Admin directory export operations and source rows."""

from app.modules.shared.course_catalog.constants import IT_CATEGORY_SLUGS_SQL

INSERT_ADMIN_DIRECTORY_EXPORT = """
INSERT INTO study_operations (id, kind, status, owner_id, request_data)
VALUES (:id, 'ADMIN_DIRECTORY_EXPORT', 'QUEUED', :owner_id, CAST(:request_data AS JSONB))
RETURNING id, kind, status, owner_id, submitted_at, updated_at, completed_at, result
"""

COUNT_ADMIN_EXPORT_USERS = """
SELECT COUNT(*) AS total
FROM users AS u
WHERE (CAST(:role AS VARCHAR) IS NULL OR u.role = CAST(:role AS VARCHAR))
  AND (CAST(:status AS VARCHAR) IS NULL OR u.status = CAST(:status AS VARCHAR))
  AND (CAST(:q AS VARCHAR) IS NULL OR u.full_name ILIKE :q_pattern OR u.email ILIKE :q_pattern)
"""

LIST_ADMIN_EXPORT_USERS = """
SELECT id, full_name, email, phone, role, status, created_at
FROM users AS u
WHERE (CAST(:role AS VARCHAR) IS NULL OR u.role = CAST(:role AS VARCHAR))
  AND (CAST(:status AS VARCHAR) IS NULL OR u.status = CAST(:status AS VARCHAR))
  AND (CAST(:q AS VARCHAR) IS NULL OR u.full_name ILIKE :q_pattern OR u.email ILIKE :q_pattern)
ORDER BY u.id ASC
LIMIT :limit
"""

COUNT_ADMIN_EXPORT_COURSES = """
SELECT COUNT(*) AS total
FROM courses AS c
LEFT JOIN users AS mentor ON mentor.id = c.mentor_id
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
  AND (CAST(:q AS VARCHAR) IS NULL OR c.name ILIKE :q_pattern OR COALESCE(mentor.full_name, '') ILIKE :q_pattern)
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)

LIST_ADMIN_EXPORT_COURSES = """
SELECT c.id, c.name AS title, mentor.full_name AS mentor_name, c.price, c.status,
       category.name AS category_name, c.created_at
FROM courses AS c
LEFT JOIN users AS mentor ON mentor.id = c.mentor_id
LEFT JOIN categories AS category ON category.id = c.category_id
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
  AND (CAST(:q AS VARCHAR) IS NULL OR c.name ILIKE :q_pattern OR COALESCE(mentor.full_name, '') ILIKE :q_pattern)
ORDER BY c.id ASC
LIMIT :limit
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)
