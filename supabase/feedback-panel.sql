-- Theoretik: changes to public.feedback for the site-wide Feedback panel and "Report a mistake" buttons
-- (fix list #10 and #11, Dec 2026). Run once in SQL Editor on a project made before then; safe to run again.
-- New projects get all of this from schema.sql. Then re-run feedback-alerts.sql so the alert email shows it.

alter table public.feedback add column if not exists page_title text not null default '' check (char_length(page_title) <= 200);
alter table public.feedback add column if not exists quote      text not null default '' check (char_length(quote) <= 500);
alter table public.feedback add column if not exists device     text not null default '' check (char_length(device) <= 300);

comment on column public.feedback.page_title is 'What the panel was opened about, e.g. "Ch 7 · Section 3: SN2"';
comment on column public.feedback.quote      is 'Page text the student selected before reporting';
comment on column public.feedback.device     is 'Browser, system, window and screen size';

-- 'bug' joins the allowed topics
alter table public.feedback drop constraint if exists feedback_topic_check;
alter table public.feedback add constraint feedback_topic_check
  check (topic in ('general','mistake','bug','idea','account','privacy','other'));
