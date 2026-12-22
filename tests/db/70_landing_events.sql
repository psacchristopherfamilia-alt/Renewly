\set ON_ERROR_STOP 1
-- Landing events are written only by the server (service role); visitors and users can't read or write them.
insert into public.landing_events (event, detail, locale) values ('cta_clicked', 'hero', 'en');
do $$ begin
  begin insert into public.landing_events (event) values ('delete_everything'); raise exception 'accepted unknown event';
  exception when check_violation then null; end;
  begin insert into public.landing_events (event, detail) values ('cta_clicked', '<script>'); raise exception 'accepted unsafe detail';
  exception when check_violation then null; end;
end $$;
set role anon;
do $$ begin
  begin perform count(*) from public.landing_events; raise exception 'anon read landing_events';
  exception when insufficient_privilege then null; end;
  begin insert into public.landing_events (event) values ('landing_viewed'); raise exception 'anon wrote landing_events';
  exception when insufficient_privilege then null; end;
end $$;
set role authenticated;
do $$ begin
  begin perform count(*) from public.landing_events; raise exception 'authenticated read landing_events';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
