-- A student never opens a payment row. The only student write is handing in a receipt
-- against an instalment the school already recorded (status -> pending_review + receipt_path,
-- already pinned by payments_student_update and by trg_payments_student_guard).
-- Until now payments_student_insert let a student insert their own row with any amount,
-- any period and status 'pending_review', which the Money screen would show as a claim
-- waiting for approval. Checked before removing it: every insert into payments in the site
-- code sits behind form[data-act="record-pay"] on the admin screen (bundle-admin-2a,
-- portal-live.v114-v116); the student screens only update an existing row.
drop policy if exists payments_student_insert on public.payments;
