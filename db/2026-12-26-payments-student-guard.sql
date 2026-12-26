-- A student may hand in a receipt against their own instalment, and nothing more.
-- RLS lets a student update their own due/partial row to status='pending_review' with a
-- receipt_path (payments_student_update). That policy pins the status and the path, but it
-- does not pin the money: the same update can rewrite amount, period or due_on, so a student
-- could turn a 400 EGP instalment into 1 EGP and the school would approve it as paid.
-- Proven on 2026-12-26 inside a rolled-back transaction: amount 400.00 -> 1.00 and
-- status due -> pending_review both went through with a made-up receipt path.
-- This trigger keeps the receipt hand-in and freezes every other column for non-admins.

create or replace function public.payments_student_guard()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_role text;
begin
  v_role := coalesce(nullif(current_setting('request.jwt.claims', true), '')::json->>'role', '');
  -- server-side work (functions, migrations, psql) keeps full access
  if v_role = '' or v_role = 'service_role' then return new; end if;
  if public.is_admin() then return new; end if;

  if new.student_id   is distinct from old.student_id
  or new.period       is distinct from old.period
  or new.amount       is distinct from old.amount
  or new.due_on       is distinct from old.due_on
  or new.paid_on      is distinct from old.paid_on
  or new.method       is distinct from old.method
  or new.reference    is distinct from old.reference
  or new.storage      is distinct from old.storage
  or new.note         is distinct from old.note
  or new.confirmed_by is distinct from old.confirmed_by
  or new.confirmed_at is distinct from old.confirmed_at then
    raise exception 'payment_locked' using errcode = '42501',
      hint = 'a student can attach a receipt; the amount and period are set by the school';
  end if;

  return new;
end
$function$;

drop trigger if exists trg_payments_student_guard on public.payments;
create trigger trg_payments_student_guard
  before update on public.payments
  for each row execute function public.payments_student_guard();
