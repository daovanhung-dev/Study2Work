"""Câu SQL tĩnh đọc projection Content hiện hành cho API #79."""

FIND_ADMIN_CONTENT = """
SELECT
    id,
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order AS "order"
FROM contents
WHERE id = :content_id
  AND deleted_at IS NULL
LIMIT 1
"""

FIND_ADMIN_LESSON_PREVIEW = """
SELECT
    lesson.id,
    lesson.course_id,
    lesson.name AS title,
    lesson.content,
    lesson.video_url,
    lesson.sort_order AS "order",
    lesson.status,
    upload.id AS asset_id,
    upload.file_name AS asset_name,
    upload.url AS asset_url,
    upload.content_type AS asset_content_type,
    upload.size_bytes AS asset_size_bytes,
    upload.status AS asset_status
FROM lessons AS lesson
LEFT JOIN lesson_uploads AS lesson_upload
    ON lesson_upload.lesson_id = lesson.id
LEFT JOIN uploads AS upload
    ON upload.id = lesson_upload.upload_id
WHERE lesson.id = :lecture_id
  AND lesson.course_id = :course_id
ORDER BY lesson_upload.asset_position ASC, upload.id ASC
"""
