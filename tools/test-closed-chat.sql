-- Closed-chat server test: proves the pause/reopen rules in the database itself.
-- Runs everything in one transaction and rolls back, so it writes nothing: run with
--   psql "<supabase db url>" -f tools/test-closed-chat.sql
-- 13 checks, all expected to pass.
\set ON_ERROR_STOP on
begin;

create temp table _ctx on commit drop as
select
  (select p.id from public.profiles p
     where p.role = 'student' and p.active
       and not exists (select 1 from public.chat_threads t where t.student_id = p.id)
     limit 1) as student_id,
  (select p.id from public.profiles p where p.role = 'teacher' and p.active limit 1) as teacher_id,
  (select p.id from public.profiles p where p.role = 'admin' limit 1) as admin_id;

insert into public.chat_threads (kind, student_id, teacher_id, status)
select 'student_teacher', student_id, teacher_id, 'open' from _ctx
returning id as thread_id \gset

insert into public.chat_participants (thread_id, user_id)
select :'thread_id'::uuid, student_id from _ctx
union all select :'thread_id'::uuid, teacher_id from _ctx;

alter table _ctx add column thread_id uuid;
update _ctx set thread_id = :'thread_id';

create temp table _res (step text, expected text, got text, ok boolean);

do $$
declare
  c record; v_thread uuid; v_msg uuid; v_status text; v_can boolean; v_log int;
begin
  select * into c from _ctx;
  v_thread := c.thread_id;

  perform set_config('request.jwt.claims', json_build_object('sub', c.student_id, 'role', 'authenticated')::text, true);
  v_can := public.chat_can_send(v_thread);
  insert into _res values ('open thread: participant can send', 'true', v_can::text, v_can);

  begin
    v_msg := public.chat_send(v_thread, 'closed-chat server test');
    insert into _res values ('open thread: send returns a message id', 'id', 'id', v_msg is not null);
  exception when others then
    insert into _res values ('open thread: send returns a message id', 'id', sqlerrm, false);
  end;

  begin
    perform public.chat_stop(v_thread, 'test reason');
    insert into _res values ('student cannot pause the thread', '42501', 'allowed', false);
  exception when others then
    insert into _res values ('student cannot pause the thread', '42501', sqlstate, sqlstate = '42501');
  end;

  perform set_config('request.jwt.claims', json_build_object('sub', c.teacher_id, 'role', 'authenticated')::text, true);
  begin
    perform public.chat_stop(v_thread, 'x');
    insert into _res values ('pause needs a real reason', '22023', 'allowed', false);
  exception when others then
    insert into _res values ('pause needs a real reason', '22023', sqlstate, sqlstate = '22023');
  end;

  begin
    perform public.chat_stop(v_thread, 'test: closing the thread');
    insert into _res values ('assigned teacher pauses the thread', 'ok', 'ok', true);
  exception when others then
    insert into _res values ('assigned teacher pauses the thread', 'ok', sqlerrm, false);
  end;

  select status into v_status from public.chat_threads where id = v_thread;
  insert into _res values ('thread is archived after pause', 'archived', v_status, v_status = 'archived');
  select count(*) into v_log from public.chat_access_log where thread_id = v_thread and action = 'stop';
  insert into _res values ('pause writes an access-log row', '1', v_log::text, v_log = 1);

  perform set_config('request.jwt.claims', json_build_object('sub', c.student_id, 'role', 'authenticated')::text, true);
  v_can := public.chat_can_send(v_thread);
  insert into _res values ('archived thread: can_send is false', 'false', v_can::text, v_can = false);
  begin
    v_msg := public.chat_send(v_thread, 'this must be refused');
    insert into _res values ('archived thread: send is refused', '42501', 'allowed', false);
  exception when others then
    insert into _res values ('archived thread: send is refused', '42501', sqlstate, sqlstate = '42501');
  end;

  begin
    perform public.chat_resume(v_thread, 'test reason');
    insert into _res values ('only oversight can reopen', '42501', 'allowed', false);
  exception when others then
    insert into _res values ('only oversight can reopen', '42501', sqlstate, sqlstate = '42501');
  end;

  perform set_config('request.jwt.claims', json_build_object('sub', c.admin_id, 'role', 'authenticated')::text, true);
  begin
    perform public.chat_resume(v_thread, 'test: reopening');
    insert into _res values ('oversight reopens the thread', 'ok', 'ok', true);
  exception when others then
    insert into _res values ('oversight reopens the thread', 'ok', sqlerrm, false);
  end;

  select status into v_status from public.chat_threads where id = v_thread;
  insert into _res values ('thread is open again', 'open', v_status, v_status = 'open');

  perform set_config('request.jwt.claims', json_build_object('sub', c.student_id, 'role', 'authenticated')::text, true);
  begin
    v_msg := public.chat_send(v_thread, 'after reopening');
    insert into _res values ('reopened thread: send works again', 'id', 'id', v_msg is not null);
  exception when others then
    insert into _res values ('reopened thread: send works again', 'id', sqlerrm, false);
  end;
end $$;

select step, expected, got, ok from _res;
select count(*) filter (where ok) as passed, count(*) filter (where not ok) as failed from _res;

rollback;
select 'rolled back, nothing written' as note,
       (select count(*) from public.chat_threads) as threads_now,
       (select count(*) from public.chat_messages) as messages_now;
