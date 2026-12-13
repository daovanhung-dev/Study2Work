"""Hằng số truy vấn SQL cho API #21 lấy tiến độ tổng hợp."""

FIND_CURRENT_USER_PROFILE = """
SELECT
    u.id,
    u.full_name,
    u.email,
    u.role,
    u.avatar_url,
    u.phone,
    u.status,
    u.created_at,
    u.updated_at
FROM users AS u
WHERE u.id = :user_id
LIMIT 1
"""


ENROLLED_COURSES = """
SELECT DISTINCT c.id FROM courses c JOIN enrollments e ON e.course_id=c.id
WHERE e.user_id=:user_id AND e.status='ACTIVE' AND c.status='PUBLISHED'
ORDER BY c.id
"""
