"""Câu SQL tĩnh dùng để kiểm tra course, resolve assets và tạo lecture API #47."""

FIND_LECTURE_COURSE = """
SELECT id, mentor_id, status
FROM courses
WHERE id = :course_id
LIMIT 1
FOR UPDATE
"""

FIND_LECTURE_ASSETS = """
SELECT id, file_name AS name, url, content_type, size_bytes, status
FROM uploads
WHERE id = ANY(CAST(:asset_ids AS BIGINT[]))
  AND owner_id = :mentor_id
  AND purpose = 'LECTURE'
  AND course_id = :course_id
"""

INSERT_LECTURE = """
INSERT INTO lessons (
    course_id,
    name,
    content,
    video_url,
    sort_order,
    status,
    created_at,
    updated_at
)
VALUES (
    :course_id,
    :title,
    :content,
    :video_url,
    :order,
    'PENDING_REVIEW',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
RETURNING id, course_id, name, content, video_url, sort_order, status
"""

NEXT_ROOT_CONTENT_ORDER = """
SELECT GREATEST(COALESCE(MAX(content_order::BIGINT) + 1, 0), 0) AS next_order
FROM contents
WHERE course_id = :course_id
  AND parent_id IS NULL
  AND deleted_at IS NULL
"""

INSERT_LECTURE_CONTENT = """
INSERT INTO contents (
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order
)
VALUES (
    :course_id,
    'LESSON',
    :title,
    CAST(:payload AS JSONB),
    'PENDING_REVIEW',
    NULL,
    :content_order
)
RETURNING
    id,
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order AS "order"
"""

INSERT_LECTURE_ASSET_LINKS = """
INSERT INTO lesson_uploads (lesson_id, upload_id, asset_position)
SELECT :lecture_id, requested.upload_id, requested.ordinality - 1
FROM UNNEST(CAST(:asset_ids AS BIGINT[])) WITH ORDINALITY
    AS requested(upload_id, ordinality)
RETURNING upload_id
"""
