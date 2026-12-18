-- student-to-student chat as a switch, not a build decision: a permission in the same grid as the
-- rest, off until someone turns it on for a role. The owner row in that grid is normally fixed on,
-- so this one permission is made toggleable in the app and read through its own helper that does
-- not give the owner an automatic yes: default off has to mean off for everybody.
insert into public.permission_catalog (permission, group_key, label_ar, note_ar, label_en, note_en)
values ('chat.student', 'content',
        'محادثة طالب-لطالب',
        'تفتح الشات بين الطلبة — مقفولة افتراضيًا',
        'Student-to-student chat',
        'Opens chat between students — off by default')
on conflict (permission) do update
  set group_key = excluded.group_key,
      label_ar  = excluded.label_ar,
      note_ar   = excluded.note_ar,
      label_en  = excluded.label_en,
      note_en   = excluded.note_en;

-- what the chat itself will ask: is the switch on for any role this account holds?
create or replace function public.student_chat_on()
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $function$
  select exists (
    select 1
      from public.user_roles ur
      join public.role_permissions rp on rp.role = ur.role
     where ur.user_id = auth.uid()
       and rp.permission = 'chat.student'
  );
$function$;

grant execute on function public.student_chat_on() to authenticated, anon;
