-- Additive extension for the current BIGINT Study Server only.
-- Never run this migration against the incompatible UUID pilot schema.
BEGIN;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema=current_schema() AND table_name='users' AND column_name='id' AND data_type='bigint') THEN
    RAISE EXCEPTION 'Expected current BIGINT Study schema; refusing incompatible migration';
  END IF;
END $$;
ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT NULL;
ALTER TABLE lesson_progress ADD COLUMN IF NOT EXISTS position_seconds INTEGER NOT NULL DEFAULT 0 CHECK(position_seconds>=0);
CREATE TABLE IF NOT EXISTS orders (
 id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),course_id BIGINT NOT NULL REFERENCES courses(id),
 amount NUMERIC(12,2) NOT NULL CHECK(amount>0),currency VARCHAR(3) NOT NULL DEFAULT 'VND',
 payment_provider VARCHAR(50) NOT NULL,status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
 created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_orders_pending_user_course ON orders(user_id,course_id) WHERE status='PENDING';
ALTER TABLE payments ADD COLUMN IF NOT EXISTS order_id BIGINT UNIQUE REFERENCES orders(id);
COMMIT;
