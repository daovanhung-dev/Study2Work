"""Câu SQL tĩnh xác thực Mentor và tạo projection khóa học cho API #104."""

from app.modules.shared.course_catalog.constants import IT_CATEGORY_SLUGS_SQL

SELECT_ACTIVE_ADMIN_COURSE_MENTOR = """
SELECT id
FROM users
WHERE id = :mentor_id
  AND role = 'MENTOR'
  AND status = 'ACTIVE'
FOR SHARE
"""

SELECT_ACTIVE_ADMIN_COURSE_CATEGORY = """
SELECT id
FROM categories
WHERE id = :category_id
  AND status = 'ACTIVE'
  AND locale = 'vi-VN'
  AND slug IN ({category_slugs})
FOR SHARE
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)

INSERT_ADMIN_COURSE = """
INSERT INTO courses (
    mentor_id,
    name,
    description,
    thumbnail_url,
    price,
    category_id,
    status,
    created_at,
    updated_at
)
VALUES (
    :mentor_id,
    :title,
    :description,
    :thumbnail_url,
    :price,
    :category_id,
    'DRAFT',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
RETURNING id
"""

GET_CREATED_ADMIN_COURSE = """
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
JOIN users AS m ON m.id = c.mentor_id
LEFT JOIN categories AS category
    ON category.id = c.category_id
   AND category.status = 'ACTIVE'
   AND category.locale = 'vi-VN'
   AND category.slug IN ({category_slugs})
WHERE c.id = :course_id
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)
