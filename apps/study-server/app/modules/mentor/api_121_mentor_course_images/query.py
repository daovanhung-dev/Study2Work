"""SQL constants để xác minh owner và đọc gallery API #121."""

FIND_MENTOR_COURSE = """
SELECT id, mentor_id
FROM courses
WHERE id = :course_id
LIMIT 1
"""

LIST_MENTOR_COURSE_IMAGES = """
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
