-- Eventos de la página de venta (renewly.saasifytci.com).
-- La landing los manda a /api/events (mismo origen, límite por IP) y esa ruta los guarda con la service role.
-- Nadie más lee ni escribe la tabla: RLS activado y sin políticas.
--
--   landing_viewed    se abrió la página            detail = idioma
--   cta_clicked       clic en un botón principal    detail = cuál (hero, header, plan_manager, ...)
--   demo_started      usó la demo interactiva       detail = qué parte (tab_panel, prepare, batch, ...)
--   demo_requested    envió el formulario del piloto detail = plan elegido
--   whatsapp_clicked  abrió WhatsApp                detail = desde dónde

create table public.landing_events (
  id          bigint generated always as identity primary key,
  event       text not null check (event in (
                'landing_viewed', 'cta_clicked', 'demo_started', 'demo_requested', 'whatsapp_clicked')),
  detail      text not null default '' check (detail ~ '^[a-z0-9_-]{0,40}$'),
  locale      text not null default '' check (locale in ('', 'en', 'es')),
  created_at  timestamptz not null default now()
);
create index landing_events_created_idx on public.landing_events (created_at);

alter table public.landing_events enable row level security;
revoke all on public.landing_events from anon, authenticated;
