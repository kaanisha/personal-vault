-- ============================================================
-- Personal Vault — Supabase Database Setup
-- Run this in your Supabase SQL Editor
-- ============================================================

-- 1. Create the transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title      TEXT NOT NULL,
  amount     INT8 NOT NULL CHECK (amount > 0),
  type       TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  user_id    UUID NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Create index for faster user queries
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);

-- 3. Enable Row Level Security
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies

-- Allow authenticated users to INSERT their own transactions
CREATE POLICY "Users can insert own transactions"
  ON transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Allow authenticated users to SELECT their own transactions
CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Allow authenticated users to DELETE their own transactions
CREATE POLICY "Users can delete own transactions"
  ON transactions FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Allow authenticated users to UPDATE their own transactions
CREATE POLICY "Users can update own transactions"
  ON transactions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- (Optional) If you're using the backend with the anon key
-- and want open access (less secure — for dev/demo only):
-- ============================================================
-- CREATE POLICY "Allow all insert" ON transactions FOR INSERT TO anon WITH CHECK (true);
-- CREATE POLICY "Allow all select" ON transactions FOR SELECT TO anon USING (true);
-- CREATE POLICY "Allow all delete" ON transactions FOR DELETE TO anon USING (true);
-- CREATE POLICY "Allow all update" ON transactions FOR UPDATE TO anon USING (true);
