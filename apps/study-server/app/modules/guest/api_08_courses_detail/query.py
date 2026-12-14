"""Các câu lệnh SQL cho API #8 chi tiết khóa học."""

from app.modules.shared.course_catalog.constants import IT_CATEGORY_SLUGS_SQL

FIND_PUBLISHED_COURSE_DETAIL = """
SELECT
    c.id,
    c.name AS title,
    c.description,
    c.thumbnail_url,
    c.price,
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
WHERE c.id = :course_id AND c.status = :status
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)
