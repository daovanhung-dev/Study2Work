"""Các câu SQL tĩnh claim, hoàn tất và dọn export Operation."""

CLAIM_NEXT_COMMUNITY_EXPORT = """
WITH candidate AS (
    SELECT id
    FROM study_operations
    WHERE kind IN ('COMMUNITY_IMPACT_EXPORT', 'ADMIN_DIRECTORY_EXPORT')
      AND (
          (status = 'QUEUED' AND COALESCE((request_data->>'attempt')::INTEGER, 0) < :max_attempts)
          OR (
              status = 'RUNNING'
              AND updated_at < CURRENT_TIMESTAMP - INTERVAL '10 minutes'
              AND COALESCE((request_data->>'attempt')::INTEGER, 0) < :max_attempts
          )
      )
    ORDER BY submitted_at, id
    FOR UPDATE SKIP LOCKED
    LIMIT 1
)
UPDATE study_operations AS operation
SET status = 'RUNNING',
    updated_at = CURRENT_TIMESTAMP,
    request_data = jsonb_set(
        operation.request_data,
        '{attempt}',
        to_jsonb(COALESCE((operation.request_data->>'attempt')::INTEGER, 0) + 1),
        true
    )
FROM candidate
WHERE operation.id = candidate.id
RETURNING operation.id, operation.kind, operation.owner_id, operation.request_data
"""

FAIL_EXHAUSTED_COMMUNITY_EXPORTS = """
UPDATE study_operations
SET status = 'FAILED',
    updated_at = CURRENT_TIMESTAMP,
    completed_at = CURRENT_TIMESTAMP,
    result = '{"reason":"EXPORT_FAILED","message":"Export could not be generated."}'::JSONB
WHERE kind IN ('COMMUNITY_IMPACT_EXPORT', 'ADMIN_DIRECTORY_EXPORT')
  AND status = 'RUNNING'
  AND updated_at < CURRENT_TIMESTAMP - INTERVAL '10 minutes'
  AND COALESCE((request_data->>'attempt')::INTEGER, 0) >= :max_attempts
RETURNING id
"""

INSERT_COMMUNITY_EXPORT_ASSET = """
INSERT INTO study_export_assets (
    id, operation_id, format, storage_key, checksum_sha256, size_bytes, expires_at
)
VALUES (
    :id, :operation_id, :format, :storage_key, :checksum_sha256, :size_bytes,
    CURRENT_TIMESTAMP + INTERVAL '24 hours'
)
RETURNING id, format, checksum_sha256, size_bytes, created_at, expires_at
"""

COMPLETE_COMMUNITY_EXPORT = """
UPDATE study_operations
SET status = 'COMPLETED',
    updated_at = CURRENT_TIMESTAMP,
    completed_at = CURRENT_TIMESTAMP,
    result = CAST(:result AS JSONB)
WHERE id = :operation_id
  AND status = 'RUNNING'
RETURNING id
"""

REQUEUE_OR_FAIL_COMMUNITY_EXPORT = """
UPDATE study_operations
SET status = CASE WHEN :attempt < :max_attempts THEN 'QUEUED' ELSE 'FAILED' END,
    updated_at = CURRENT_TIMESTAMP,
    completed_at = CASE WHEN :attempt < :max_attempts THEN NULL ELSE CURRENT_TIMESTAMP END,
    result = CASE
        WHEN :attempt < :max_attempts THEN NULL
        ELSE CAST(:failure_result AS JSONB)
    END
WHERE id = :operation_id
  AND status = 'RUNNING'
RETURNING id, status
"""

FIND_EXPIRED_COMMUNITY_EXPORT_ASSET = """
SELECT id, operation_id, storage_key
FROM study_export_assets
WHERE expires_at <= CURRENT_TIMESTAMP
ORDER BY expires_at, id
FOR UPDATE SKIP LOCKED
LIMIT 1
"""

DELETE_EXPIRED_COMMUNITY_EXPORT_ASSET = """
DELETE FROM study_export_assets
WHERE id = :asset_id
RETURNING id
"""
