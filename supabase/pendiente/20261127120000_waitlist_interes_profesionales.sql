-- ⚠ SIN APLICAR (2026-11-27). Escrita por la sesión del encargo web de la revisión integral (W4, W6, W8).
-- Cuando Astor la apruebe, se copia a hometest-app/supabase/migrations/ (donde viven las de la lista de
-- espera: …_waitlist.sql y …_web_medicion.sql) y se aplica en HomeTest00 ANTES de encender
-- NEXT_PUBLIC_ESTRATEGIA_2027 en producción. Sin ella la web sigue funcionando: app/api/waitlist/route.ts
-- prueba primero la función nueva y, si no existe, guarda el alta con la de siempre (sin estos datos).
--
-- Qué añade a public.waitlist (todo opcional):
--   origen     página del formulario: portada, historial, imagenes, profesionales, ficha, guia…
--   interes    respuesta a «¿Qué te interesa?»: informes | analisis | profesional
--   tipo       persona | profesional (desde el 30/11 también en `source`: web | web-profesional)
-- y join_waitlist devuelve true si el email es nuevo (para enviar el correo de bienvenida una sola vez).
-- Si el email ya estaba, rellena los datos nuevos que falten sin pisar los que ya tenía.
--
-- 30/11 (Astor): a los profesionales ya no se les pide nombre, profesión ni comunidad; solo el email.

alter table public.waitlist
  add column if not exists origen text,
  add column if not exists interes text check (interes in ('informes', 'analisis', 'profesional')),
  add column if not exists tipo text check (tipo in ('persona', 'profesional'));

drop function public.join_waitlist(text, text, text, text, text, text, text, text, text, text, text, text, text, text, text, text);

create function public.join_waitlist(
  p_email text,
  p_lang text default 'es',
  p_source text default 'web',
  p_canal text default null,
  p_fuente text default null,
  p_medio text default null,
  p_campana text default null,
  p_contenido text default null,
  p_termino text default null,
  p_referrer text default null,
  p_click_id text default null,
  p_ruta text default null,
  p_dispositivo text default null,
  p_pais text default null,
  p_region text default null,
  p_ciudad text default null,
  p_origen text default null,
  p_interes text default null,
  p_tipo text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_nuevo boolean;
begin
  insert into public.waitlist (
    email, lang, source, canal, fuente, medio, campana, contenido, termino, referrer, click_id,
    ruta, dispositivo, pais, region, ciudad, origen, interes, tipo
  )
  values (
    lower(btrim(p_email)),
    coalesce(nullif(p_lang, ''), 'es'),
    coalesce(nullif(p_source, ''), 'web'),
    public._web_txt(p_canal, 40),
    lower(public._web_txt(p_fuente, 100)),
    lower(public._web_txt(p_medio, 100)),
    public._web_txt(p_campana, 150),
    public._web_txt(p_contenido, 150),
    public._web_txt(p_termino, 150),
    lower(public._web_txt(p_referrer, 150)),
    lower(public._web_txt(p_click_id, 20)),
    public._web_txt(p_ruta, 200),
    lower(public._web_txt(p_dispositivo, 20)),
    upper(public._web_txt(p_pais, 2)),
    upper(public._web_txt(p_region, 10)),
    public._web_txt(p_ciudad, 100),
    lower(public._web_txt(p_origen, 40)),
    nullif(p_interes, ''),
    nullif(p_tipo, '')
  )
  on conflict (email) do nothing
  returning true into v_nuevo;

  if v_nuevo is null then
    -- Ya estaba: completa lo que falte, sin pisar nada
    update public.waitlist w set
      interes = coalesce(w.interes, nullif(p_interes, '')),
      tipo = coalesce(w.tipo, nullif(p_tipo, ''))
    where w.email = lower(btrim(p_email));
  end if;

  return coalesce(v_nuevo, false);
end;
$$;

revoke all on function public.join_waitlist(text, text, text, text, text, text, text, text, text, text, text, text, text, text, text, text, text, text, text) from public;
grant execute on function public.join_waitlist(text, text, text, text, text, text, text, text, text, text, text, text, text, text, text, text, text, text, text) to anon, authenticated;
