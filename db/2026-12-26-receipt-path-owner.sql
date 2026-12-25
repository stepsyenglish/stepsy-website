-- A receipt path must sit inside its own student's folder.
--
-- The uploader builds <student_id>/<timestamp>.<ext> and the file gateway only serves a receipt
-- whose row belongs to the caller, but nothing stopped a row from pointing somewhere else, which
-- leaves an admin staring at a receipt that will not open. This makes the shape a rule.
--
-- Checked before adding: the only payment row with a receipt_path is
-- 0c12525c-.../1796458281225.png, inside its own student's folder, so no existing row violates it.

alter table public.payments
  add constraint payments_receipt_path_owner
  check (receipt_path is null or receipt_path like student_id::text || '/%');
