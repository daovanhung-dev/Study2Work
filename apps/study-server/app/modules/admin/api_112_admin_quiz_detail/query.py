"""Static SQL for the Admin quiz, question and choice projections."""

FIND_ADMIN_QUIZ_DETAIL = """
SELECT
    id,
    course_id,
    name AS title,
    time_limit_minutes AS duration_minutes,
    passing_score
FROM quizzes
WHERE id = :quiz_id
  AND status IS DISTINCT FROM 'DELETED'
"""

LIST_ADMIN_QUIZ_DETAIL_QUESTIONS = """
SELECT
    id,
    question_text AS text,
    question_type AS type,
    sort_order
FROM quiz_questions
WHERE quiz_id = :quiz_id
ORDER BY sort_order ASC NULLS LAST, id ASC
"""

LIST_ADMIN_QUIZ_DETAIL_CHOICES = """
SELECT
    choice.id,
    choice.question_id,
    choice.choice_text AS text,
    choice.is_correct,
    choice.sort_order
FROM quiz_choices AS choice
JOIN quiz_questions AS question ON question.id = choice.question_id
WHERE question.quiz_id = :quiz_id
ORDER BY question.sort_order ASC NULLS LAST, question.id ASC,
         choice.sort_order ASC NULLS LAST, choice.id ASC
"""
