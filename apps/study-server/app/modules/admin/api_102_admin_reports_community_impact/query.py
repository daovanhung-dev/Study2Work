"""Các câu SQL tĩnh đếm bốn metric learning và community của API #102."""

COUNT_COMMUNITY_IMPACT_LEARNERS = """
SELECT COUNT(DISTINCT user_id)::BIGINT AS total
FROM enrollments
WHERE CAST(enrolled_at AS DATE) BETWEEN :from_date AND :to_date
"""

COUNT_COMMUNITY_IMPACT_COMPLETIONS = """
SELECT COUNT(*)::BIGINT AS total
FROM enrollments
WHERE completed_at IS NOT NULL
  AND CAST(completed_at AS DATE) BETWEEN :from_date AND :to_date
"""

COUNT_COMMUNITY_IMPACT_TOPICS = """
SELECT COUNT(*)::BIGINT AS total
FROM discussions
WHERE parent_id IS NULL
  AND CAST(created_at AS DATE) BETWEEN :from_date AND :to_date
"""

COUNT_COMMUNITY_IMPACT_REPLIES = """
SELECT COUNT(*)::BIGINT AS total
FROM discussions
WHERE parent_id IS NOT NULL
  AND CAST(created_at AS DATE) BETWEEN :from_date AND :to_date
"""
