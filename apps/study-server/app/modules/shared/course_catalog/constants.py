from __future__ import annotations

DEFAULT_PAGE = 1
DEFAULT_SIZE = 20
MAX_SIZE = 100
SORT_FIELDS = frozenset({"id", "name", "price", "created_at"})
SORT_DIRECTIONS = frozenset({"asc", "desc"})
SORT_COLUMNS = {
    "id": "c.id",
    "name": "c.name",
    "price": "c.price",
    "created_at": "c.created_at",
}

IT_COURSE_CATEGORIES = (
    ("software-engineering", "Software Engineering"),
    ("software-testing", "Software Testing"),
    ("artificial-intelligence-ai", "Artificial Intelligence (AI)"),
    ("data-science", "Data Science"),
    ("it-infrastructure-and-operations", "IT Infrastructure and Operations"),
    ("information-security", "Information Security"),
    ("iot-embedded-engineer", "IoT/Embedded Engineer"),
    ("it-project-management", "IT Project Management"),
    ("it-management-specialist", "IT Management/Specialist"),
    ("software-design", "Software Design"),
    ("product-management", "Product Management"),
    ("game-development", "Game Development"),
    ("sales-it-phan-mem", "Sales IT Phần mềm"),
    ("cong-nghe-thong-tin-khac", "Công nghệ thông tin khác"),
)
IT_CATEGORY_SLUGS_SQL = ", ".join(f"'{slug}'" for slug, _name in IT_COURSE_CATEGORIES)
IT_CATEGORY_ORDER_SQL = "CASE {alias}.slug " + " ".join(
    f"WHEN '{slug}' THEN {index}" for index, (slug, _name) in enumerate(IT_COURSE_CATEGORIES)
) + f" ELSE {len(IT_COURSE_CATEGORIES)} END"
