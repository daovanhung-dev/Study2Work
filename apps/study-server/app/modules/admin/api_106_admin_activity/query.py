"""Câu SQL chỉ đọc ba nguồn status audit của API #106."""

GET_ADMIN_RECENT_ACTIVITY = """
SELECT
    activity_type,
    audit_id,
    actor_name,
    target_type,
    target_id,
    target_name,
    previous_status,
    new_status,
    occurred_at
FROM (
    SELECT
        'COURSE_STATUS_CHANGED'::TEXT AS activity_type,
        audit.id AS audit_id,
        actor.full_name AS actor_name,
        'COURSE'::TEXT AS target_type,
        audit.course_id AS target_id,
        course.name AS target_name,
        audit.previous_status,
        audit.new_status,
        audit.changed_at AS occurred_at
    FROM course_status_audit_logs AS audit
    INNER JOIN users AS actor ON actor.id = audit.actor_user_id
    INNER JOIN courses AS course ON course.id = audit.course_id
    WHERE audit.changed_at >= CURRENT_TIMESTAMP - INTERVAL '24 hours'
      AND audit.changed_at <= CURRENT_TIMESTAMP

    UNION ALL

    SELECT
        'CONTENT_STATUS_CHANGED'::TEXT AS activity_type,
        audit.id AS audit_id,
        actor.full_name AS actor_name,
        'CONTENT'::TEXT AS target_type,
        audit.content_id AS target_id,
        content.title AS target_name,
        audit.previous_status,
        audit.new_status,
        audit.recorded_at AS occurred_at
    FROM content_review_audit_logs AS audit
    INNER JOIN users AS actor ON actor.id = audit.actor_user_id
    INNER JOIN contents AS content ON content.id = audit.content_id
    WHERE audit.recorded_at >= CURRENT_TIMESTAMP - INTERVAL '24 hours'
      AND audit.recorded_at <= CURRENT_TIMESTAMP

    UNION ALL

    SELECT
        'LESSON_STATUS_CHANGED'::TEXT AS activity_type,
        audit.id AS audit_id,
        actor.full_name AS actor_name,
        'LESSON'::TEXT AS target_type,
        audit.lesson_id AS target_id,
        lesson.name AS target_name,
        audit.previous_status,
        audit.new_status,
        audit.changed_at AS occurred_at
    FROM lesson_status_audit_logs AS audit
    INNER JOIN users AS actor ON actor.id = audit.actor_user_id
    INNER JOIN lessons AS lesson ON lesson.id = audit.lesson_id
    WHERE audit.changed_at >= CURRENT_TIMESTAMP - INTERVAL '24 hours'
      AND audit.changed_at <= CURRENT_TIMESTAMP
) AS activity
ORDER BY occurred_at DESC, activity_type ASC, audit_id DESC
LIMIT 10
"""
