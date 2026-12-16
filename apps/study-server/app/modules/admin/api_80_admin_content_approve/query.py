"""Câu SQL tĩnh khóa, phê duyệt Content và append review audit cho API #80."""

LOCK_ADMIN_CONTENT_FOR_APPROVAL = """
SELECT id, course_id, content_type, payload, status
FROM contents
WHERE id = :content_id
  AND deleted_at IS NULL
FOR UPDATE
"""

APPROVE_ADMIN_CONTENT = """
UPDATE contents
SET status = :target_status
WHERE id = :content_id
  AND deleted_at IS NULL
  AND status = 'PENDING_REVIEW'
RETURNING
    id,
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order AS "order"
"""

PUBLISH_ADMIN_LESSON = """
UPDATE lessons
SET status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP
WHERE id = :lecture_id
  AND course_id = :course_id
  AND status = 'PENDING_REVIEW'
RETURNING id
"""

INSERT_ADMIN_CONTENT_REVIEW_AUDIT = """
INSERT INTO content_review_audit_logs (
    content_id,
    actor_user_id,
    previous_status,
    new_status,
    reason
)
VALUES (
    :content_id,
    :actor_user_id,
    :previous_status,
    :new_status,
    :reason
)
"""
