"""Static SQL for API #117 active Admin category options."""

LIST_ACTIVE_ADMIN_CATEGORIES = """
SELECT id, name, slug, description, locale, status
FROM categories
WHERE status = 'ACTIVE'
ORDER BY name COLLATE \"C\" ASC, id ASC
"""
