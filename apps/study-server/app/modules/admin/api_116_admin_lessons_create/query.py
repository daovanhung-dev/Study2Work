"""Static SQL for locking the parent course and inserting a draft lesson."""

LOCK_ADMIN_LESSON_COURSE = """
SELECT id
FROM courses
WHERE id = :course_id
  AND status IS DISTINCT FROM 'DELETED'
FOR UPDATE
"""

INSERT_ADMIN_LESSON = """
INSERT INTO lessons (
    course_id,
    name,
    content,
    video_url,
    sort_order,
    status,
    created_at,
    updated_at
)
VALUES (
    :course_id,
    :title,
    :content,
    :video_url,
    (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM lessons WHERE course_id = :course_id),
    'DRAFT',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
RETURNING id, course_id, name AS title, content, video_url, sort_order AS \"order\", status,
          CASE WHEN NULLIF(BTRIM(video_url), '') IS NULL THEN 'TEXT' ELSE 'VIDEO' END AS type
"""
