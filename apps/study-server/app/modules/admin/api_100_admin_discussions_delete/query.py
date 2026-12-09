"""Các câu SQL tĩnh khóa Discussion, đặt tombstone và ghi audit API #100."""

LOCK_ADMIN_DISCUSSION_FOR_DELETE = """
SELECT id, moderation_status
FROM discussions
WHERE id = :discussion_id
  AND deleted_at IS NULL
FOR UPDATE
"""

SOFT_DELETE_ADMIN_DISCUSSION = """
UPDATE discussions
SET deleted_at = CURRENT_TIMESTAMP,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :discussion_id
  AND deleted_at IS NULL
RETURNING id, deleted_at, moderation_status
"""

INSERT_ADMIN_DISCUSSION_DELETE_EVENT = """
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
    'DELETE',
    NULL,
    :moderation_status,
    :moderation_status,
    CAST(:trace_id AS UUID)
)
RETURNING id
"""
