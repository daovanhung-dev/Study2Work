COURSE_PROGRESS = """
SELECT
    c.id AS course_id,
    (SELECT COUNT(*)::BIGINT
     FROM lessons AS l
     WHERE l.course_id = c.id
       AND l.status = 'PUBLISHED') AS total_lessons,
    (SELECT COUNT(*)::BIGINT
     FROM lessons AS l
     WHERE l.course_id = c.id
       AND l.status = 'PUBLISHED'
       AND EXISTS (
           SELECT 1
           FROM lesson_progress AS lp
           WHERE lp.lesson_id = l.id
             AND lp.user_id = :user_id
             AND (lp.status = 'COMPLETED' OR lp.completed_at IS NOT NULL)
       )) AS completed_lessons,
    (SELECT COUNT(*)::BIGINT
     FROM quizzes AS q
     WHERE q.course_id = c.id
       AND q.status = 'PUBLISHED') AS total_quizzes,
    (SELECT COUNT(*)::BIGINT
     FROM quizzes AS q
     WHERE q.course_id = c.id
       AND q.status = 'PUBLISHED'
       AND EXISTS (
           SELECT 1
           FROM quiz_attempts AS qa
           WHERE qa.quiz_id = q.id
             AND qa.user_id = :user_id
             AND qa.status = 'GRADED'
       )) AS completed_quizzes,
    (SELECT COUNT(*)::BIGINT
     FROM assignments AS a
     WHERE a.course_id = c.id) AS total_assignments,
    (SELECT COUNT(*)::BIGINT
     FROM assignments AS a
     WHERE a.course_id = c.id
       AND EXISTS (
           SELECT 1
           FROM assignment_submissions AS s
           WHERE s.assignment_id = a.id
             AND s.user_id = :user_id
             AND s.status = 'SUBMITTED'
       )) AS completed_assignments
FROM courses AS c
WHERE c.id = :course_id
  AND EXISTS (
      SELECT 1
      FROM enrollments AS e
      WHERE e.course_id = c.id
        AND e.user_id = :user_id
        AND e.status IN ('ACTIVE', 'COMPLETED')
  )
LIMIT 1
"""


LESSON_CHECKPOINTS = """
SELECT l.id,l.name AS title,l.sort_order AS "order",
 CASE WHEN lp.status='COMPLETED' OR lp.completed_at IS NOT NULL THEN 'COMPLETED'
      WHEN lp.status='IN_PROGRESS' THEN 'IN_PROGRESS' ELSE 'NOT_STARTED' END AS status,
 CASE WHEN lp.status='COMPLETED' OR lp.completed_at IS NOT NULL THEN 100
      ELSE COALESCE(lp.progress_percent,0) END AS progress_percent,
 COALESCE(lp.position_seconds,0) AS position,lp.last_accessed_at
FROM lessons l JOIN courses c ON c.id=l.course_id
LEFT JOIN lesson_progress lp ON lp.lesson_id=l.id AND lp.user_id=:user_id
WHERE l.course_id=:course_id AND l.status='PUBLISHED' AND c.status='PUBLISHED'
AND EXISTS(SELECT 1 FROM enrollments e WHERE e.course_id=l.course_id
 AND e.user_id=:user_id AND e.status IN ('ACTIVE','COMPLETED'))
ORDER BY l.sort_order,l.id
"""
