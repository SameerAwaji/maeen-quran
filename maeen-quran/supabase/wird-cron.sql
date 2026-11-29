-- تذكير الورد الذكي: يشغّل دالة send-push كل ساعة لترسل التذكير لمن لم يُنهِ وردَه
-- شغّله مرة واحدة من Supabase → SQL Editor (بعد نشر نسخة send-push الجديدة).
create extension if not exists pg_cron;
create extension if not exists pg_net;

select cron.unschedule('wird-remind') where exists (select 1 from cron.job where jobname = 'wird-remind');
select cron.schedule('wird-remind', '0 * * * *', $$
  select net.http_post(
    url := (select fn_url from public.push_settings where id = 1),
    body := jsonb_build_object('table', 'cron', 'op', 'wird'),
    headers := jsonb_build_object('Content-Type', 'application/json',
                                  'x-push-secret', (select coalesce(secret, '') from public.push_settings where id = 1)))
  where (select fn_url from public.push_settings where id = 1) is not null;
$$);
