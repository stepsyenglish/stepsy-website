# What is live, what is a preview

`main` is production: it serves stepsyenglish.com and stepsy.pages.dev. Nothing else here is live.

```
./deploy-branch.sh main                     # production
./deploy-branch.sh <branch>                 # https://<branch>.stepsy.pages.dev
```

A preview branch exists so a design can be looked at on a real phone without touching the live site.
A preview branch is never merged into `main` until the owner has seen it and said yes.

## Branches

| branch | what it is | live? |
| --- | --- | --- |
| `main` / `live` | production | **yes** |
| `preview-sticky-cta` | the sticky sign-up bar on mobile (appears after 6s, first touch, or when the page CTA scrolls away; hidden while the install banner is up; desktop has none by design) | no |
| `preview-portal-mockup` | the homepage section that shows the student portal inside a phone frame (`portal-shot.jpg`) | no |
| `preview-portal-student` | `/portal-preview.html` — the real student screen markup and CSS with demo content written into the page (no database rows, no accounts) | no |
| `preview-quiz` | the three-question mini quiz with a teaser result and a link to `/level-test`; its questions are deliberately different from the real test | no |
| `preview-portrait` | the teacher section with `about.jpg` as a marked placeholder | no |

`live` is the branch the deploy script builds from; it is pushed to `main` on GitHub, so the two
point at the same commit.

## Rate limits (live since 522db71 + the rate-limit commits)

- Counters live in Cloudflare KV, namespace `stepsy-rate-limits` (`db120c63e8554ac796d2e4af65167ce1`),
  bound to the Pages project as `RATE` for both production and preview. The counter is shared by
  every edge instance; it is not kept in one isolate's memory.
- **Only a failed attempt counts.** A sign-in that works is never a strike, so signing in all day
  from one phone, or a whole class behind one router, never meets a ceiling.
- Failed sign-ins: 30 per IP per minute. An account: 5 failed sign-ins per 15 minutes (unchanged -
  this is the ceiling that actually protects an account from guessing). Accounts an admin may
  create: 30 per hour.
- KV's read-modify-write is not atomic, so two edge instances counting at the same instant can lose
  an increment and let a parallel burst past. `srv_login_gate()` therefore also counts the IP's
  failures in the database, exactly, as the backstop behind KV.
- All three numbers are rows, not code: `settings.rate_limits` =
  `{"login_fail_per_min":30,"account_per_15min":5,"create_per_hour":30}`, edited in the admin
  settings screen under «حدود الأمان». The edge reads them through `rate_limit_config()` and caches
  the answer for a minute, so a save applies without a deploy.
- An exceed is recorded in `audit_log` (`rate_limit_exceeded`) and rings the owner's bell once every
  five minutes per kind, through `rate_limit_alert()`.
- A correct password entered while the IP is already over its minute's ceiling waits for the next
  minute; the ceiling is per minute, not a lockout.
- Schema for all of it: `db/2026-12-27-rate-limits.sql` and `db/2026-12-27b-rate-limits-failed.sql`.
