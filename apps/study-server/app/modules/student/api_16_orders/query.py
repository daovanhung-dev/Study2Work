FIND_ORDER_COURSE = """
SELECT id, price, status
FROM courses
WHERE id = :course_id
LIMIT 1
"""

INSERT_ORDER = """
INSERT INTO orders (user_id, course_id, amount, currency, payment_provider, status)
VALUES (:user_id, :course_id, :amount, 'VND', :payment_provider, 'PENDING')
ON CONFLICT (user_id, course_id) WHERE status='PENDING'
DO UPDATE SET course_id=EXCLUDED.course_id
RETURNING id, course_id, user_id, amount, currency, payment_provider, status, created_at
"""

GET_OWNED_ORDER = """
SELECT id,course_id,user_id,amount,currency,payment_provider,status,created_at
FROM orders WHERE id=:order_id AND user_id=:user_id
"""
