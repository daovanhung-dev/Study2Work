"""Các câu SQL tĩnh nhận export Operation bền vững cho API #103."""

INSERT_COMMUNITY_EXPORT_OPERATION = """
INSERT INTO study_operations (
    id,
    kind,
    status,
    owner_id,
    request_data
)
VALUES (
    :id,
    'COMMUNITY_IMPACT_EXPORT',
    'QUEUED',
    :owner_id,
    CAST(:request_data AS JSONB)
)
RETURNING id, kind, status, owner_id, submitted_at, updated_at, completed_at, result
"""
