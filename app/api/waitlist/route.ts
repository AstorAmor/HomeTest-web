import { NextResponse } from "next/server";
import { ESTRATEGIA_2027 } from "@/lib/launch";
import { atribucionDe, datosPeticion, rpc, rutaDe } from "@/lib/medicion-servidor";
import { COMUNIDADES, INTERESES, PROFESIONES } from "@/lib/espera";

// Lista de espera: guarda el email en Supabase (proyecto HomeTest00) llamando a la función
// join_waitlist (migraciones en hometest-app/supabase/migrations/…_waitlist.sql y …_web_medicion.sql),
// junto con por dónde llegó la persona (canal, fuente, campaña… de lib/canales.ts), su dispositivo
// y su país. Con la clave publicable solo se puede apuntar un email: la tabla no se puede leer
// desde fuera. Variables en Vercel: SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY.
//
// Estrategia 2027 (lib/launch.ts): además guarda la página del formulario (origen), la respuesta a
// «¿Qué te interesa?» y, en el formulario de /profesionales, nombre, profesión y comunidad. Eso necesita
// la migración supabase/pendiente/20261127120000_waitlist_interes_profesionales.sql (SIN APLICAR):
// mientras no esté, la función nueva no existe y el alta se guarda con la de siempre, sin esos datos.
// Con la migración, join_waitlist dice si el email es nuevo y solo entonces sale el correo de
// bienvenida (Brevo: BREVO_API_KEY y BREVO_PLANTILLA_BIENVENIDA; sin ellas no se envía nada).
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const deLista = <T extends string>(lista: readonly T[], v: unknown): T | null =>
  typeof v === "string" && (lista as readonly string[]).includes(v) ? (v as T) : null;
const texto = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));

  // Trampa para bots: el campo "website" es invisible; si llega relleno, se responde OK sin guardar
  if (body.website) return NextResponse.json({ ok: true });

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL.test(email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const a = atribucionDe(body.a);
  const peticion = datosPeticion(req);
  const base = {
    p_email: email,
    p_lang: body.lang === "es" ? "es" : "en",
    p_source: "web",
    p_canal: a.canal,
    p_fuente: a.fuente,
    p_medio: a.medio,
    p_campana: a.campana,
    p_contenido: a.contenido,
    p_termino: a.termino,
    p_referrer: a.referrer,
    p_click_id: a.click_id,
    p_ruta: rutaDe(body.ruta),
    p_dispositivo: peticion.dispositivo,
    p_pais: peticion.pais,
    p_region: peticion.region,
    p_ciudad: peticion.ciudad,
  };

  let res: Response | null;
  let nuevo = false;
  const profesional = ESTRATEGIA_2027 && body.tipo === "profesional";
  if (ESTRATEGIA_2027) {
    res = await rpc("join_waitlist", {
      ...base,
      p_origen: typeof body.origen === "string" && /^[a-z0-9-]{1,40}$/.test(body.origen) ? body.origen : null,
      p_interes: profesional ? "profesional" : deLista(INTERESES, body.interes),
      p_tipo: profesional ? "profesional" : "persona",
      p_profesion: profesional ? deLista(PROFESIONES, body.profesion) : null,
      p_nombre: profesional ? texto(body.nombre, 100) : null,
      p_comunidad: profesional ? deLista(COMUNIDADES, body.comunidad) : null,
    });
    if (res?.ok) nuevo = (await res.json().catch(() => false)) === true;
    // Sin la migración nueva, PostgREST no encuentra la función con estos parámetros: la de siempre
    else if (res && (res.status === 404 || res.status === 400)) {
      console.warn("waitlist: join_waitlist sin la migración del 27/11; se guarda sin origen ni interés");
      res = await rpc("join_waitlist", base);
    }
  } else {
    res = await rpc("join_waitlist", base);
  }

  if (!res) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  if (!res.ok) {
    console.error("waitlist: Supabase respondió", res.status, await res.text());
    return NextResponse.json({ error: "save_failed" }, { status: 502 });
  }
  // El correo de bienvenida es para personas; a los profesionales les escribimos al abrir su zona
  const correo = nuevo && !profesional ? await bienvenida(email, base.p_lang).catch((e) => (console.error("waitlist: bienvenida", e), false)) : false;
  return NextResponse.json({ ok: true, bienvenida: correo });
}

// Un correo de bienvenida y nada más (Astor, 27/11): la plantilla vive en Brevo; su texto propuesto,
// en content/correo-bienvenida.md. Sin BREVO_PLANTILLA_BIENVENIDA no se envía.
async function bienvenida(email: string, lang: string): Promise<boolean> {
  const key = process.env.BREVO_API_KEY;
  const plantilla = Number(lang === "en" ? process.env.BREVO_PLANTILLA_BIENVENIDA_EN || process.env.BREVO_PLANTILLA_BIENVENIDA : process.env.BREVO_PLANTILLA_BIENVENIDA);
  if (!key || !plantilla) return false;
  const r = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": key, "Content-Type": "application/json", accept: "application/json", "User-Agent": "KuovaWeb/1.0 (+https://kuovahealth.com)" },
    body: JSON.stringify({ to: [{ email }], templateId: plantilla }),
  });
  if (!r.ok) console.error("waitlist: Brevo bienvenida", r.status, await r.text());
  return r.ok;
}
