-- The certificate system's database objects, recorded from the live database.
-- Read back on 24 Dec 2026 from project gragwxrldlovyncaawye (public schema) with
-- pg_get_functiondef / pg_get_constraintdef / pg_indexes / pg_policies / pg_trigger, so this file
-- is the actual live definition, not a rewrite from memory. Until now none of it was in the repo:
-- the table, its rules and both functions existed only inside the database.
--
-- Shape shipped 24 Dec: ONE certificate kind, the end-of-course one (kind='final', level_no NULL,
-- code STP-F-xxxxxx). Level rows stay in the schema and stay valid for older data, but the site
-- refuses to print or issue them (functions/api/cert-pdf.js returns 403 for kind='level').
--
-- Dependencies that live in the database but are not recorded in this repo yet: is_admin(),
-- is_active_user(), can_any(text[]), has_permission(text), is_teacher_of(uuid),
-- snapshot_person_code() / snapshot_person_code_upd() (the last two are included below because the
-- certificate table's triggers call them).

-- ---------------------------------------------------------------- table
create table if not exists public.certificates (
  id           uuid primary key default gen_random_uuid(),
  student_id   uuid not null references public.students(id) on delete cascade,
  level_no     integer,
  issued_at    timestamptz not null default now(),
  code         text not null,
  person_code  text,
  kind         text not null default 'level',
  pdf_path     text,
  constraint certificates_code_key unique (code),
  constraint certificates_kind_check check (kind = any (array['level'::text, 'final'::text])),
  constraint certificates_kind_level_check check (
    (kind = 'level' and level_no >= 1 and level_no <= 12)
    or (kind = 'final' and level_no is null)
  ),
  constraint certificates_student_id_level_no_key unique (student_id, level_no)
);

-- One end-of-course certificate per student: the partial unique index is what enforces it.
create unique index if not exists certificates_final_once
  on public.certificates (student_id) where (kind = 'final'::text);
create index if not exists certificates_student_idx on public.certificates (student_id);

-- ---------------------------------------------------------------- row rules
alter table public.certificates enable row level security;

-- A student reads their own certificate; staff read and write with the same two permissions that
-- already gate the students screens. No policy lets a student write a row.
drop policy if exists cert_student_read on public.certificates;
create policy cert_student_read on public.certificates
  for select to authenticated
  using (is_active_user() and student_id = auth.uid());

drop policy if exists cert_admin_select on public.certificates;
create policy cert_admin_select on public.certificates
  for select to authenticated
  using (is_admin() and can_any(array['students.create'::text, 'reports.academic'::text]));

drop policy if exists cert_admin_insert on public.certificates;
create policy cert_admin_insert on public.certificates
  for insert to authenticated
  with check (is_admin() and can_any(array['students.create'::text, 'reports.academic'::text]));

drop policy if exists cert_admin_update on public.certificates;
create policy cert_admin_update on public.certificates
  for update to authenticated
  using (is_admin() and can_any(array['students.create'::text, 'reports.academic'::text]))
  with check (is_admin() and can_any(array['students.create'::text, 'reports.academic'::text]));

drop policy if exists cert_admin_delete on public.certificates;
create policy cert_admin_delete on public.certificates
  for delete to authenticated
  using (is_admin() and can_any(array['students.create'::text, 'reports.academic'::text]));

-- ---------------------------------------------------------------- person_code snapshot
-- person_code is copied from profiles on insert and then read-only: the trigger refuses any later
-- change from anyone except the migration roles. A certificate keeps the ID the student had when it
-- was printed.
create or replace function public.snapshot_person_code()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
begin
  new.person_code := (select person_code from public.profiles where id = new.student_id);
  return new;
end
$function$;

create or replace function public.snapshot_person_code_upd()
returns trigger
language plpgsql
set search_path to 'public'
as $function$
begin
  if new.person_code is distinct from old.person_code
     and current_user not in ('postgres','supabase_admin') then
    raise exception 'person_code is read-only' using errcode = '42501';
  end if;
  return new;
end
$function$;

drop trigger if exists trg_cert_person_code on public.certificates;
create trigger trg_cert_person_code before insert on public.certificates
  for each row execute function public.snapshot_person_code();

drop trigger if exists trg_cert_person_code_upd on public.certificates;
create trigger trg_cert_person_code_upd before update on public.certificates
  for each row execute function public.snapshot_person_code_upd();

-- ---------------------------------------------------------------- /verify lookup
-- Anonymous (the /verify page) may call this and nothing else: it answers for one code and returns
-- the name to print on the page, preferring the English name the certificate is printed with.
create or replace function public.verify_certificate(p_code text)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare v record;
begin
  select c.code, c.level_no, c.issued_at,
         coalesce(nullif(trim(p.name_en), ''), p.full_name) as shown_name,
         coalesce(c.kind, 'level') as kind
    into v
    from public.certificates c
    join public.profiles p on p.id = c.student_id
   where upper(c.code) = upper(trim(coalesce(p_code, '')))
   limit 1;
  if v is null then
    return jsonb_build_object('valid', false);
  end if;
  return jsonb_build_object(
    'valid', true, 'code', v.code, 'level_no', v.level_no,
    'kind', v.kind, 'issued_at', v.issued_at, 'name', v.shown_name);
end;
$function$;

grant execute on function public.verify_certificate(text) to anon, authenticated;

-- ---------------------------------------------------------------- issuing
-- Called by staff (admin with students.assign_group, or the student's own teacher) once the 12 level
-- projects and the final project are graded. Returns the existing code when there is one, so a second
-- press never mints a second certificate.
create or replace function public.issue_final_certificate(p_student_id uuid)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare v_group uuid; v_done int; v_status text; v_code text;
begin
  if not is_active_user() then
    raise exception 'forbidden';
  end if;
  select group_id into v_group from public.students where id = p_student_id;
  if v_group is null then
    raise exception 'student not found';
  end if;
  if not ((is_admin() and public.has_permission('students.assign_group')) or is_teacher_of(v_group)) then
    raise exception 'forbidden';
  end if;
  select count(*) into v_done from public.level_projects
   where student_id = p_student_id and status = 'graded';
  if v_done < 12 then
    raise exception 'levels not complete';
  end if;
  select status into v_status from public.final_projects where student_id = p_student_id;
  if v_status is distinct from 'graded' then
    raise exception 'final project not graded';
  end if;
  select code into v_code from public.certificates
   where student_id = p_student_id and kind = 'final';
  if v_code is null then
    insert into public.certificates (student_id, level_no, kind, code)
    values (p_student_id, null, 'final', 'STP-F-' || upper(substr(md5(gen_random_uuid()::text),1,6)))
    returning code into v_code;
  end if;
  return jsonb_build_object('code', v_code, 'kind', 'final');
end;
$function$;
