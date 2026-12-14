"""SQL lịch sử/khôi phục chỉ đọc dữ liệu của Student hiện tại."""

ELIGIBLE_QUIZ = """
SELECT q.id FROM quizzes q WHERE q.id=:quiz_id AND q.status='PUBLISHED'
AND EXISTS(SELECT 1 FROM enrollments e WHERE e.course_id=q.course_id
AND e.user_id=:user_id AND e.status IN ('ACTIVE','COMPLETED'))
"""
COUNT_ATTEMPTS = """
SELECT COUNT(*) AS total FROM quiz_attempts WHERE quiz_id=:quiz_id AND user_id=:user_id
"""
LIST_ATTEMPTS = """
SELECT id,quiz_id,status,started_at,submitted_at,
CASE WHEN status='GRADED' THEN score::text ELSE NULL END AS score
FROM quiz_attempts WHERE quiz_id=:quiz_id AND user_id=:user_id
ORDER BY started_at DESC,id DESC LIMIT 20 OFFSET :offset
"""
OWNED_ATTEMPT = """
SELECT a.id,a.quiz_id,a.status,a.started_at,a.submitted_at,
CASE WHEN a.status='GRADED' THEN a.score::text ELSE NULL END AS score
FROM quiz_attempts a JOIN quizzes q ON q.id=a.quiz_id
WHERE a.id=:attempt_id AND a.user_id=:user_id AND q.status='PUBLISHED'
AND EXISTS(SELECT 1 FROM enrollments e WHERE e.course_id=q.course_id
AND e.user_id=:user_id AND e.status IN ('ACTIVE','COMPLETED'))
"""
OWNED_ANSWERS = """
SELECT question_id,choice_id FROM quiz_answers
WHERE attempt_id=:attempt_id ORDER BY question_id,id
"""
