"""Câu SQL tĩnh khóa/cập nhật Lesson và ghi status audit cho API #85."""

LOCK_ADMIN_LESSON_STATUS = """
SELECT
    id,
    course_id,
    name AS title,
    content,
    video_url,
    sort_order AS "order",
    status,
    EXISTS (
        SELECT 1
        FROM contents AS content
        WHERE content.content_type = 'LESSON'
          AND content.payload ->> 'lecture_id' = lessons.id::text
          AND content.deleted_at IS NULL
          AND content.status IS DISTINCT FROM 'PUBLISHED'
    ) AS has_unapproved_content_review
FROM lessons
WHERE id = :lesson_id
  AND status IS DISTINCT FROM 'DELETED'
FOR UPDATE
"""

UPDATE_ADMIN_LESSON_STATUS = """
UPDATE lessons
SET
    status = :status,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :lesson_id
  AND status IS DISTINCT FROM 'DELETED'
RETURNING
    id,
    course_id,
    name AS title,
    content,
    video_url,
    sort_order AS "order",
    status
"""

INSERT_ADMIN_LESSON_STATUS_AUDIT = """
INSERT INTO lesson_status_audit_logs (
    lesson_id,
    actor_user_id,
    previous_status,
    new_status
)
VALUES (
    :lesson_id,
    :actor_user_id,
    :previous_status,
    :new_status
)
"""
