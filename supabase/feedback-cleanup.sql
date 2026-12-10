-- Theoretik: delete contact messages (public.feedback) once they are older than 24 months,
-- so the Privacy Policy's "kept for up to 24 months" stays true.
--
-- Setup: SQL Editor -> New query -> paste this whole file -> Run. Safe to run again
-- (the job is replaced, not duplicated). Uses pg_cron, which every Supabase plan includes.
--
-- Runs every day at 09:17 UTC (4:17 AM Eastern), so nothing is kept more than a day past 24 months.
-- Change the retention here AND on src/pages/privacy.astro together.

create extension if not exists pg_cron;

select cron.schedule(
  'delete-feedback-older-than-24-months',
  '17 9 * * *',
  $$delete from public.feedback where created_at < now() - interval '24 months'$$
);

-- Check it:   select jobname, schedule, command, active from cron.job;
-- Last runs:  select status, return_message, start_time from cron.job_run_details order by start_time desc limit 5;
-- Turn off:   select cron.unschedule('delete-feedback-older-than-24-months');
