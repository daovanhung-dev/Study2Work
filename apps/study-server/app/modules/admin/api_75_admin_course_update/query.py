"""Câu SQL tĩnh cập nhật metadata candidate cho API #75."""

UPDATE_ADMIN_COURSE_METADATA = """
UPDATE courses
SET
    name = :title,
    description = :description,
    thumbnail_url = :thumbnail_url,
    price = :price,
    category_id = CASE WHEN :category_supplied THEN :category_id ELSE category_id END,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :course_id
RETURNING id
"""

SELECT_ACTIVE_ADMIN_COURSE_CATEGORY = """
SELECT id
FROM categories
WHERE id = :category_id
  AND status = 'ACTIVE'
FOR SHARE
"""
