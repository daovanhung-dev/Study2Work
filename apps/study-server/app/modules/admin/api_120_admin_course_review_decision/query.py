"""Static SQL statements for Course review decisions API #120."""

LOCK_ADMIN_REVIEW_COURSE = """
SELECT id, status
FROM courses
WHERE id = :course_id
FOR UPDATE
"""

UPDATE_ADMIN_REVIEW_COURSE = """
UPDATE courses
SET status = :status, review_reason = :review_reason, updated_at = CURRENT_TIMESTAMP
WHERE id = :course_id
RETURNING id, status, review_reason
"""

INSERT_ADMIN_REVIEW_AUDIT = """
INSERT INTO course_status_audit_logs (
    course_id, actor_user_id, previous_status, new_status
)
VALUES (
    :course_id, :actor_user_id, 'PENDING_REVIEW', :new_status
)
"""
