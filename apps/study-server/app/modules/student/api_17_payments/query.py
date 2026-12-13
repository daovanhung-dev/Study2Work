"""SQL giao dịch thanh toán thử nghiệm: khóa order, course và ghi danh một lần."""

LOCK_ORDER = """
SELECT id,user_id,course_id,amount,payment_provider,status
FROM orders WHERE id=:order_id AND user_id=:user_id FOR UPDATE
"""
LOCK_COURSE = """
SELECT id,price,status FROM courses WHERE id=:course_id FOR UPDATE
"""
FIND_PAYMENT = """
SELECT id FROM payments WHERE order_id=:order_id AND status='PAID' LIMIT 1
"""
FIND_ENROLLMENT = """
SELECT id FROM enrollments
WHERE user_id=:user_id AND course_id=:course_id AND status IN ('ACTIVE','COMPLETED')
LIMIT 1
"""
INSERT_PAYMENT = """
INSERT INTO payments(
order_id,user_id,course_id,amount,provider,transaction_code,status,paid_at,created_at)
VALUES(:order_id,:user_id,:course_id,:amount,'LOCAL_TEST',:transaction_code,'PAID',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP)
RETURNING id
"""
MARK_ORDER_PAID = """
UPDATE orders SET status='PAID' WHERE id=:order_id AND user_id=:user_id AND status='PENDING'
RETURNING id
"""
INSERT_PAID_ENROLLMENT = """
INSERT INTO enrollments(user_id,course_id,status,enrolled_at)
VALUES(:user_id,:course_id,'ACTIVE',CURRENT_TIMESTAMP) RETURNING id
"""
INSERT_PROGRESS = """
INSERT INTO lesson_progress(user_id,lesson_id,status,progress_percent)
SELECT :user_id,id,'NOT_STARTED',0 FROM lessons WHERE course_id=:course_id AND status='PUBLISHED'
ON CONFLICT(user_id,lesson_id) DO NOTHING
"""
