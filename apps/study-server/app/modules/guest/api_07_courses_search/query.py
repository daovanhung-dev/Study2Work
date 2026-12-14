from app.modules.shared.course_catalog.constants import IT_CATEGORY_SLUGS_SQL

LIST_SEARCHED_COURSES = """
SELECT
    c.id,
    c.name AS title,
    c.description,
    c.thumbnail_url,
    c.price,
    c.status,
    m.id AS mentor_id,
    m.full_name AS mentor_full_name,
    m.avatar_url AS mentor_avatar_url,
    category.id AS category_id,
    category.name AS category_name,
    category.slug AS category_slug
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
LEFT JOIN categories AS category
    ON category.id = c.category_id
   AND category.status = 'ACTIVE'
   AND category.locale = 'vi-VN'
   AND category.slug IN ({category_slugs})
WHERE c.status = :status
  AND (CAST(:q_pattern AS TEXT) IS NULL OR LOWER(c.name) LIKE CAST(:q_pattern AS TEXT))
  AND (CAST(:category AS BIGINT) IS NULL OR EXISTS (
      SELECT 1 FROM categories AS selected_category
      WHERE selected_category.id = c.category_id
        AND selected_category.id = CAST(:category AS BIGINT)
        AND selected_category.status = 'ACTIVE'
        AND selected_category.locale = 'vi-VN'
        AND selected_category.slug IN ({category_slugs})
  ))
ORDER BY {order_by}
LIMIT :limit OFFSET :offset
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL, order_by="{order_by}")

COUNT_SEARCHED_COURSES = """
SELECT
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE m.id IS NULL) AS missing_mentor_count
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
WHERE c.status = :status
  AND (CAST(:q_pattern AS TEXT) IS NULL OR LOWER(c.name) LIKE CAST(:q_pattern AS TEXT))
  AND (CAST(:category AS BIGINT) IS NULL OR EXISTS (
      SELECT 1 FROM categories AS selected_category
      WHERE selected_category.id = c.category_id
        AND selected_category.id = CAST(:category AS BIGINT)
        AND selected_category.status = 'ACTIVE'
        AND selected_category.locale = 'vi-VN'
        AND selected_category.slug IN ({category_slugs})
  ))
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL)
