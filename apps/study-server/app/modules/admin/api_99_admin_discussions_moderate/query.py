"""Các câu SQL tĩnh khóa Discussion, ghi moderation state và audit API #99."""

LOCK_ADMIN_DISCUSSION_FOR_MODERATION = """
SELECT
    d.id,
    d.course_id,
    d.content,
    d.moderation_status AS status,
    u.id AS author_id,
    u.full_name AS author_full_name,
    u.avatar_url AS author_avatar_url
FROM discussions AS d
LEFT JOIN users AS u ON u.id = d.user_id
WHERE d.id = :discussion_id
  AND d.deleted_at IS NULL
FOR UPDATE OF d
"""

UPDATE_ADMIN_DISCUSSION_MODERATION = """
UPDATE discussions
SET moderation_status = :new_status,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :discussion_id
  AND deleted_at IS NULL
RETURNING id
"""

INSERT_ADMIN_DISCUSSION_MODERATION_EVENT = """
INSERT INTO discussion_moderation_events (
    discussion_id,
    actor_user_id,
    action,
    reason,
    previous_moderation_status,
    new_moderation_status,
    trace_id
)
VALUES (
    :discussion_id,
    :actor_user_id,
    :action,
    :reason,
    :previous_status,
    :new_status,
    CAST(:trace_id AS UUID)
)
RETURNING id
"""
