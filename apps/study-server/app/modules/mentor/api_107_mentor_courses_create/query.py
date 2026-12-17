"""SQL tạo khóa nháp đúng chủ Mentor."""

LOCK_MENTOR = """
SELECT id FROM users WHERE id=:mentor_id AND role='MENTOR' AND status='ACTIVE' FOR UPDATE
"""
INSERT_COURSE = """
INSERT INTO courses(mentor_id,name,description,status,created_at,updated_at)
VALUES (:mentor_id,:title,:description,'DRAFT',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP)
RETURNING id,name AS title,description,thumbnail_url,status
"""
UPDATE_COURSE_THUMBNAIL = """
UPDATE courses
SET thumbnail_url = :thumbnail_url, updated_at = CURRENT_TIMESTAMP
WHERE id = :course_id
RETURNING id
"""
INSERT_COURSE_IMAGE = """
INSERT INTO course_images(course_id, upload_id, position)
VALUES (:course_id, :upload_id, :position)
RETURNING position
"""
GET_MENTOR = """
SELECT id,full_name,avatar_url FROM users WHERE id=:mentor_id
"""
