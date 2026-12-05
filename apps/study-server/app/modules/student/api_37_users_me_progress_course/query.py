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
        AND e.status = 'ACTIVE'
  )
LIMIT 1
"""
