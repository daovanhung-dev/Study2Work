"""Static SQL statements for the Admin Course review detail API #119."""

from app.modules.shared.course_catalog.constants import IT_CATEGORY_SLUGS_SQL

FIND_ADMIN_REVIEW_COURSE = f"""
SELECT
    c.id,
    c.name AS title,
    c.description,
    c.thumbnail_url,
    c.status,
    c.review_reason,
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
   AND category.slug IN ({IT_CATEGORY_SLUGS_SQL})
WHERE c.id = :course_id
LIMIT 1
"""

LIST_ADMIN_REVIEW_LESSONS = """
SELECT
    l.id,
    l.course_id,
    l.name AS title,
    l.content,
    l.video_url,
    l.sort_order AS "order",
    l.status,
    u.id AS asset_id,
    u.file_name AS asset_name,
    u.url AS asset_url,
    u.content_type AS asset_content_type,
    u.size_bytes AS asset_size_bytes,
    u.status AS asset_status
FROM lessons AS l
LEFT JOIN lesson_uploads AS lu ON lu.lesson_id = l.id
LEFT JOIN uploads AS u ON u.id = lu.upload_id
WHERE l.course_id = :course_id
ORDER BY l.sort_order ASC, l.id ASC, lu.asset_position ASC
"""

LIST_ADMIN_REVIEW_COURSE_IMAGES = """
SELECT
    u.id,
    u.file_name AS name,
    u.url,
    u.content_type,
    u.size_bytes,
    u.status
FROM course_images AS ci
JOIN uploads AS u ON u.id = ci.upload_id
WHERE ci.course_id = :course_id
ORDER BY ci.position ASC
"""
