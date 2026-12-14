UPDATE_CURRENT_USER_PROFILE = """
UPDATE users
SET
    full_name = :full_name,
    phone = :phone,
    avatar_url = :avatar_url,
    bio = CASE WHEN :update_bio THEN :bio ELSE bio END,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :user_id AND role = 'STUDENT' AND status = 'ACTIVE'
RETURNING
    id,
    full_name,
    email,
    role,
    avatar_url,
    phone,
    bio,
    status,
    created_at,
    updated_at
"""
