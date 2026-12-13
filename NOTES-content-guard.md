# Content guard - fixes that must never revert

postcheck.sh proves the bytes we uploaded are the bytes the CDN serves. It cannot prove the copy is
right: a deploy built from an older tree ships old copy and passes every byte check. That is how the
same fixes came back more than once.

`check-content.sh` looks at what the text says. `deploy-branch.sh` runs it against the built tree
before every deploy and, for production, against the live site after the deploy. Any hit fails the
deploy and names the file or URL.

When you restore a snapshot, run `./check-content.sh dir /downloads/deploy-tree` and review every hit
against this list before shipping. A hit means the snapshot predates the fix.

| Fix | Must never say | Must say |
| --- | --- | --- |
| Level count is 12 in 4 stages (13-14 Dec) | 9 مستويات, تسع مستويات, 9 levels, الـ9 Levels, 9 levels done | 12 مستوى, 3 ما قبل المتقدم, 3 محادثة متقدمة |
| Course length is 12 months | 9 شهور, 9 months, 9-month | 12 شهر |
| Session length: group 90, private 60 (13 Dec) | ومدة المحاضرة 60 دقيقة, 60 minutes each | 90 دقيقة في الجروب |
| Four stages, not three | 3 مراحل، خطوة بخطوة | 4 مراحل |
| No rendered missing values (14 Dec) | >undefined<, >null<, >NaN< in a page | the value, or nothing |
| IELTS link under the levels block (14 Dec) | data-i="ielts_link" with no copy | ielts_link in ar and en |
| Raw copy keys never rendered | acc_basic_t, faq_a1, v_prog in a page | the Arabic or English string |

Still to add: the old login page titles. The guard has the slot (BAD_COPY) but not the values, because
the current and old titles have not been recorded here yet.

| Suspended account label (14 Dec) | Archived / مؤرشف for a suspended account; an empty label because the dictionary key was missing | Suspended / موقوف on the students row, its card layout and the teacher picker |
| Money rows must say what they count (14 Dec) | a payment-row count presented as if it were students | "By student — each student counted once" over the strip, "By payment — each payment row counted separately" over the tiles |
