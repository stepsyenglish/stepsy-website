# Chat closed line - built, parked, reverted (13 Dec 2026)

## What it was
chat/chat.js only told a person their thread was closed after a failed send, as a
six-second notice ("الشات لسه مقفول."). The thread's own status was never read, so a
closed thread still showed an enabled composer.

The parked change (NOTES-chat-closed-line.patch):
- notice(msg, sticky): sticky lines do not auto-hide.
- applyThreadState(t): reads thread.status; when 'closed', keeps the composer hidden
  and shows a persistent line "المحادثة مقفولة، مش هينفع تبعت رسائل جديدة.".
- Called from openThread and refreshThread.

## Why it was parked
Nothing in the product closes a thread. No admin screen lists threads or sets their
status, the repo has no close/purge RPC, and chat_threads has no SELECT grant for the
authenticated role (permission denied for table chat_threads). A closed thread cannot be
produced, so the change could not be proven on screen for both participants, and it was
reverted rather than shipped unproven.

Probes with an empty body returned PGRST202 for chat_thread_close, chat_thread_status,
chat_set_thread_status and chat_thread_set_thread_status. That only rules out
zero-argument forms; a function taking p_thread would fail the same probe.

## To pick it up later
Either add a supported way to close and reopen a thread (admin UI + RPC, logged with
before/after), or drop the closed state from the schema. Once a thread can be closed on a
test pair, apply the patch, prove it as the student and as the teacher, then reopen and
delete the pair.
