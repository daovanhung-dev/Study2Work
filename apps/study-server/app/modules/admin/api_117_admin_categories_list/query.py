"""Static SQL for API #117 active Admin category options."""

from app.modules.shared.course_catalog.constants import IT_CATEGORY_ORDER_SQL, IT_CATEGORY_SLUGS_SQL

LIST_ACTIVE_ADMIN_CATEGORIES = """
SELECT category.id, category.name, category.slug, category.description, category.locale, category.status
FROM (
    SELECT DISTINCT ON (c.slug) c.id, c.name, c.slug, c.description, c.locale, c.status
    FROM categories AS c
    WHERE c.status = 'ACTIVE'
      AND c.locale = 'vi-VN'
      AND c.slug IN ({category_slugs})
    ORDER BY c.slug, c.id ASC
) AS category
ORDER BY {category_order}, category.id ASC
""".format(category_slugs=IT_CATEGORY_SLUGS_SQL, category_order=IT_CATEGORY_ORDER_SQL.format(alias="category"))
