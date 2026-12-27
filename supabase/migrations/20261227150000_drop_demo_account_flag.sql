-- The demo accounts were deleted on 27 December 2026 and no code reads this flag.
-- Apply only after the release that stopped selecting it is live.
ALTER TABLE public.users DROP COLUMN IF EXISTS is_demo_account;
