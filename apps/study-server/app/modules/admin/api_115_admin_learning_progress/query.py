"""Persisted latest lesson progress aggregate for active learners in published courses."""

GET_ADMIN_LEARNING_PROGRESS = """
WITH eligible_assignments AS (
    SELECT DISTINCT e.user_id, e.course_id, lesson.id AS lesson_id
    FROM enrollments AS e
    JOIN users AS student ON student.id = e.user_id AND student.role = 'STUDENT'
    JOIN courses AS course ON course.id = e.course_id AND course.status = 'PUBLISHED'
    JOIN lessons AS lesson ON lesson.course_id = course.id AND lesson.status = 'PUBLISHED'
    WHERE e.status = 'ACTIVE'
),
latest_progress AS (
    SELECT DISTINCT ON (progress.user_id, progress.lesson_id)
        progress.user_id,
        progress.lesson_id,
        progress.status,
        progress.progress_percent
    FROM lesson_progress AS progress
    JOIN eligible_assignments AS eligible
      ON eligible.user_id = progress.user_id
     AND eligible.lesson_id = progress.lesson_id
    ORDER BY progress.user_id, progress.lesson_id,
             progress.last_accessed_at DESC NULLS LAST, progress.id DESC
),
classified AS (
    SELECT eligible.user_id,
           COALESCE(progress.status, 'NOT_STARTED') AS status,
           progress.progress_percent
    FROM eligible_assignments AS eligible
    LEFT JOIN latest_progress AS progress
      ON progress.user_id = eligible.user_id
     AND progress.lesson_id = eligible.lesson_id
)
SELECT
    COUNT(DISTINCT user_id) AS active_learners,
    COUNT(*) AS lesson_assignments,
    COUNT(*) FILTER (WHERE status = 'NOT_STARTED') AS not_started,
    COUNT(*) FILTER (WHERE status = 'IN_PROGRESS') AS in_progress,
    COUNT(*) FILTER (WHERE status = 'COMPLETED') AS completed,
    COUNT(*) FILTER (
        WHERE status NOT IN ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED')
           OR progress_percent < 0
           OR progress_percent > 100
    ) AS invalid_count,
    CURRENT_TIMESTAMP AS generated_at
FROM classified
"""
