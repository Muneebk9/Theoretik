-- Theoretik: an email alert to theoretik9@gmail.com for every new message in public.feedback
-- (contact form, the Feedback panel and "Report a mistake" buttons: mistakes, bugs, ideas, questions,
-- account and privacy requests). Needs the columns from schema.sql / feedback-panel.sql.
--
-- One-time setup, about 10 minutes, free, no domain needed:
--   1. Make a free account at resend.com, signed up with theoretik9@gmail.com.
--      (Without a domain, Resend can only send to the address the account was made with,
--       which is exactly what alerts need.)
--   2. In Resend: API Keys -> Create API key -> permission "Sending access" -> copy it (starts with re_).
--   3. In Supabase: SQL Editor -> New query -> run this ONE line, with your key pasted in:
--        select vault.create_secret('re_PASTE_YOUR_KEY_HERE', 'resend_api_key', 'Resend key for feedback alerts');
--      (Already saved one and want to change it? Run:
--        select vault.update_secret((select id from vault.secrets where name = 'resend_api_key'), 're_NEW_KEY');)
--   4. SQL Editor -> New query -> paste this whole file -> Run. Safe to run again.
--   5. Test: send a message from /contact/ on the site. The email arrives within a minute
--      (check Spam the first time and mark it "Not spam").
--
-- How it works: after each new feedback row, Postgres posts it to Resend's email API (pg_net,
-- asynchronous, so sending a message is never slowed down). If the key is missing, or Resend is
-- down, the message is still saved; only the alert is skipped. To protect the free Resend quota
-- (100 emails a day) from a spam burst, alerts pause after 30 messages in one hour; every message
-- is still saved in Table Editor -> feedback.

create extension if not exists pg_net with schema extensions;

create or replace function public.notify_new_feedback()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  api_key      text;
  recent       int;
  topic_label  text;
  preview      text;
  body_text    text;
begin
  select ds.decrypted_secret into api_key
    from vault.decrypted_secrets ds
   where ds.name = 'resend_api_key'
   limit 1;
  if coalesce(api_key, '') = '' then
    return new;                       -- no key yet: keep the message, skip the alert
  end if;

  select count(*) into recent
    from public.feedback f
   where f.created_at > now() - interval '1 hour';
  if recent > 30 then
    return new;                       -- spam burst: keep the messages, pause alerts
  end if;

  topic_label := case new.topic
    when 'mistake' then 'Mistake report'
    when 'bug'     then 'Bug report'
    when 'idea'    then 'Idea'
    when 'account' then 'Account help'
    when 'privacy' then 'Privacy request'
    when 'general' then 'Question'
    else 'Message'
  end;

  preview := left(btrim(regexp_replace(new.message, '\s+', ' ', 'g')), 60);
  if char_length(btrim(regexp_replace(new.message, '\s+', ' ', 'g'))) > 60 then
    preview := preview || '…';
  end if;

  body_text := concat_ws(E'\n',
    topic_label || ' from Theoretik',
    '',
    new.message,
    case when nullif(new.quote, '') is not null then E'\nQuoted from the page:\n"' || new.quote || '"' end,
    '',
    '----',
    'About: '     || coalesce(nullif(new.page_title, ''), '(not given)'),
    'Page: '      || coalesce(nullif(new.page, ''), '(not given)'),
    'Name: '      || coalesce(nullif(new.name, ''), '(not given)'),
    'Email: '     || coalesce(nullif(new.email, ''), '(not given, so you can''t reply)'),
    'Signed in: ' || case when new.user_id is null then 'no' else 'yes' end,
    'Device: '    || coalesce(nullif(new.device, ''), '(not given)'),
    'Sent: '      || to_char(new.created_at at time zone 'America/Indiana/Indianapolis', 'Mon FMDD, YYYY, FMHH12:MI AM') || ' Eastern',
    'Saved as message #' || new.id::text || ' in Supabase -> Table Editor -> feedback.',
    case when nullif(new.email, '') is not null then 'Reply to this email to answer them directly.' end
  );

  perform net.http_post(
    url     := 'https://api.resend.com/emails',
    headers := jsonb_build_object(
                 'Content-Type',  'application/json',
                 'Authorization', 'Bearer ' || api_key),
    body    := jsonb_strip_nulls(jsonb_build_object(
                 'from',     'Theoretik alerts <onboarding@resend.dev>',
                 'to',       jsonb_build_array('theoretik9@gmail.com'),
                 'subject',  'Theoretik ' || lower(topic_label) || ': ' || preview,
                 'text',     body_text,
                 'reply_to', nullif(new.email, ''))),
    timeout_milliseconds := 5000
  );
  return new;
exception when others then
  return new;                         -- an alert problem must never lose a message
end;
$$;

revoke all on function public.notify_new_feedback() from public;

drop trigger if exists feedback_email_alert on public.feedback;
create trigger feedback_email_alert
  after insert on public.feedback
  for each row execute function public.notify_new_feedback();

-- Check it later: the last few alerts and Resend's answers (kept 6 hours).
--   select id, status_code, content from net._http_response order by created desc limit 5;
