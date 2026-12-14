"""SQL tạo khóa nháp đúng chủ Mentor."""

LOCK_MENTOR = """
SELECT id FROM users WHERE id=:mentor_id AND role='MENTOR' AND status='ACTIVE' FOR UPDATE
"""
INSERT_COURSE = """
INSERT INTO courses(mentor_id,name,description,price,status,created_at,updated_at)
VALUES (:mentor_id,:title,:description,:price,'DRAFT',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP)
RETURNING id,name AS title,description,thumbnail_url,price::text AS price,status
"""
GET_MENTOR = """
SELECT id,full_name,avatar_url FROM users WHERE id=:mentor_id
"""
