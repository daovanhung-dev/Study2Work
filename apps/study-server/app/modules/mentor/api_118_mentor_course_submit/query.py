"""Static SQL statements for Course-level Mentor review submission API #118."""

LOCK_MENTOR_REVIEW_COURSE = """
SELECT id, mentor_id, name AS title, status
FROM courses
WHERE id = :course_id
FOR UPDATE
"""

COUNT_MENTOR_REVIEW_LESSONS = """
SELECT COUNT(*) AS total
FROM lessons
WHERE course_id = :course_id
"""

UPDATE_MENTOR_REVIEW_COURSE = """
UPDATE courses
SET status = 'PENDING_REVIEW', review_reason = NULL, updated_at = CURRENT_TIMESTAMP
WHERE id = :course_id
RETURNING id, name AS title, status
"""

INSERT_MENTOR_REVIEW_AUDIT = """
INSERT INTO course_status_audit_logs (
    course_id, actor_user_id, previous_status, new_status
)
VALUES (
    :course_id, :actor_user_id, :previous_status, 'PENDING_REVIEW'
)
"""
