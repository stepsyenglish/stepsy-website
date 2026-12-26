-- Student-to-student isolation: proves on the server that one student cannot open a thread
-- with another student, cannot reach a thread they are not part of, and cannot write to the
-- chat tables directly. Runs in one transaction and rolls back, so it writes nothing:
--   psql "<supabase db url>" -f tools/test-student-chat-isolation.sql
\set ON_ERROR_STOP on
begin;

/* The fixtures are made here, inside the transaction, and thrown away with the rollback. An earlier
   version leaned on two real test accounts and on a thread that happened to be open, so deleting a
   test account quietly turned the whole test into a one-line "two students available: no". */
create temp table _ctx on commit drop as
select gen_random_uuid() as a_id, gen_random_uuid() as b_id, gen_random_uuid() as c_id,
       gen_random_uuid() as t_id, null::uuid as other_thread;

do $$
declare c record;
begin
  select * into c from _ctx;

  insert into auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
                          created_at, updated_at, raw_app_meta_data, raw_user_meta_data,
                          confirmation_token, recovery_token, email_change_token_new, email_change)
  select v.id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'isolation.' || v.tag || '@stepsy.invalid',
         extensions.crypt('Isolation-Test-2026', extensions.gen_salt('bf')), now(), now(), now(),
         '{"provider":"email","providers":["email"]}'::jsonb,
         jsonb_build_object('full_name', 'Isolation ' || v.tag, 'role', v.role), '', '', '', ''
    from (values (c.a_id, 'a', 'student'), (c.b_id, 'b', 'student'),
                 (c.c_id, 'c', 'student'), (c.t_id, 't', 'teacher')) as v(id, tag, role);

  insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
  select gen_random_uuid(), v.id, v.id::text, 'email',
         jsonb_build_object('sub', v.id::text, 'email', 'isolation.' || v.tag || '@stepsy.invalid'),
         now(), now(), now()
    from (values (c.a_id, 'a'), (c.b_id, 'b'), (c.c_id, 'c'), (c.t_id, 't')) as v(id, tag);

  insert into public.profiles (id, role, full_name, email)
  select v.id, v.role, 'Isolation ' || v.tag, 'isolation.' || v.tag || '@stepsy.invalid'
    from (values (c.a_id, 'a', 'student'), (c.b_id, 'b', 'student'),
                 (c.c_id, 'c', 'student'), (c.t_id, 't', 'teacher')) as v(id, tag, role);

  insert into public.students (id, level, level_no)
  select v.id, 1, 1 from (values (c.a_id), (c.b_id), (c.c_id)) as v(id);

  /* the other pair's thread: c and the teacher, nobody else */
  insert into public.chat_threads (kind, student_id, teacher_id, status)
  values ('student_teacher', c.c_id, c.t_id, 'open')
  returning id into c.other_thread;

  insert into public.chat_participants (thread_id, user_id)
  values (c.other_thread, c.c_id), (c.other_thread, c.t_id);

  update _ctx set other_thread = c.other_thread;
end $$;

create temp table _res (step text, expected text, got text, ok boolean);

do $$
declare
  c record; v_cnt int; v_id uuid; v_state text;
begin
  select * into c from _ctx;
  if c.a_id is null or c.b_id is null then
    insert into _res values ('two students available', 'yes', 'no', false); return;
  end if;
  perform set_config('request.jwt.claims', json_build_object('sub', c.a_id, 'role', 'authenticated')::text, true);

  /* 1. the client cannot ask for a student-to-student thread at all */
  begin
    v_id := public.chat_open_thread('student_student', c.b_id, null);
    insert into _res values ('student_student kind is refused', 'error', 'opened ' || v_id::text, false);
  exception when others then
    insert into _res values ('student_student kind is refused', '22023', sqlstate, sqlstate = '22023');
  end;

  /* 2. naming a student as the "admin" of the thread is refused */
  begin
    v_id := public.chat_open_thread('student_admin', c.b_id, null);
    insert into _res values ('student_admin pointed at a student is refused', '42501', 'opened ' || v_id::text, false);
  exception when others then
    insert into _res values ('student_admin pointed at a student is refused', '42501', sqlstate, sqlstate = '42501');
  end;

  /* 3. naming a student as the "teacher" of the thread is refused */
  begin
    v_id := public.chat_open_thread('student_teacher', c.b_id, null);
    insert into _res values ('student_teacher pointed at a student is refused', '42501', 'opened ' || v_id::text, false);
  exception when others then
    insert into _res values ('student_teacher pointed at a student is refused', '42501', sqlstate, sqlstate = '42501');
  end;

  /* 4. no direct write to the tables: the client role holds no grant on them.
        The role switch happens inside the block, so a caught error also rolls the role back. */
  v_state := 'no-error';
  begin
    execute 'set local role authenticated';
    execute 'insert into public.chat_threads (kind, student_id) values ($1, $2)' using 'student_student', c.b_id;
  exception when others then v_state := sqlstate; end;
  insert into _res values ('direct insert into chat_threads is refused', '42501', v_state, v_state = '42501');

  v_state := 'no-error';
  begin
    execute 'set local role authenticated';
    execute 'insert into public.chat_messages (thread_id, sender_id, body) values ($1, $2, $3)' using c.other_thread, c.a_id, 'x';
  exception when others then v_state := sqlstate; end;
  insert into _res values ('direct insert into chat_messages is refused', '42501', v_state, v_state = '42501');

  v_state := 'no-error';
  begin
    execute 'set local role authenticated';
    execute 'insert into public.chat_participants (thread_id, user_id) values ($1, $2)' using c.other_thread, c.a_id;
  exception when others then v_state := sqlstate; end;
  insert into _res values ('joining another thread as a participant is refused', '42501', v_state, v_state = '42501');

  /* 5. a student cannot send into, or read, a thread they are not part of */
  begin
    v_id := public.chat_send(c.other_thread, 'hello from another student');
    insert into _res values ('sending into another pair''s thread is refused', '42501', 'sent ' || v_id::text, false);
  exception when others then
    insert into _res values ('sending into another pair''s thread is refused', '42501', sqlstate, sqlstate = '42501');
  end;
  begin
    perform public.chat_thread_read(c.other_thread);
    insert into _res values ('reading another pair''s thread is refused', '42501', 'read', false);
  exception when others then
    insert into _res values ('reading another pair''s thread is refused', '42501', sqlstate, sqlstate = '42501');
  end;

  /* an oversight open is not an exception: it comes back as a denied row, tagged no_permission */
  select count(*) into v_cnt from public.chat_thread_read(c.other_thread, 'oversight', 'student attempt') r
   where r.denied and r.deny_code = 'no_permission';
  insert into _res values ('oversight open by a student returns a denied row', '1', v_cnt::text, v_cnt = 1);

  /* 6. and that thread never appears in their inbox */
  select count(*) into v_cnt from public.chat_inbox() i where i.thread_id = c.other_thread;
  insert into _res values ('another pair''s thread is not in the inbox', '0', v_cnt::text, v_cnt = 0);
end $$;

select step, expected, got, ok from _res;
select count(*) filter (where ok) as passed, count(*) filter (where not ok) as failed from _res;

rollback;
select 'rolled back, nothing written' as note,
       (select count(*) from public.chat_threads) as threads_now,
       (select count(*) from public.chat_messages) as messages_now,
       (select count(*) from public.chat_participants) as participants_now;
