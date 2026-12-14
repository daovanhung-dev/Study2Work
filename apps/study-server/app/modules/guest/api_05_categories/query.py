from app.modules.shared.course_catalog.constants import IT_CATEGORY_ORDER_SQL, IT_CATEGORY_SLUGS_SQL

ACTIVE_CATEGORIES = """
SELECT
    category.id,
    category.name,
    category.slug,
    category.description
FROM (
    SELECT DISTINCT ON (c.slug) c.id, c.name, c.slug, c.description
    FROM categories AS c
    WHERE c.status = :status
      AND c.locale = :locale
      AND c.slug IN ({category_slugs})
    ORDER BY c.slug, c.id ASC
) AS category
ORDER BY {category_order}, category.id ASC
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL, category_order=IT_CATEGORY_ORDER_SQL.format(alias="category"))
