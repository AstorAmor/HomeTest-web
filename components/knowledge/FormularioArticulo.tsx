"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import textosEspera from "@/content/espera.json";
import { localePath, type Lang } from "@/lib/locale";
import { datosDeLlegada, medir } from "@/lib/medicion";

type Estado = "idle" | "sending" | "error";

// Lista de espera dentro de cada ficha y guía, tras «Cómo se interpreta» (encargo web 27/11, W8). Solo
// con ESTRATEGIA_2027 (lo decide ArticleBody). Textos en content/espera.json → es.articulo. Al apuntarse,
// la página de gracias /lista-de-espera/gracias, como el formulario de la portada.
export default function FormularioArticulo({ origen, lang = "es" }: { origen: "ficha" | "guia"; lang?: Lang }) {
  const t = textosEspera[lang].articulo;
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("idle");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEstado("sending");
    medir("registro_intento");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), website: form.get("website"), lang, origen, interes: "analisis", ...datosDeLlegada() }),
      });
      const datos = res.ok ? await res.json().catch(() => ({})) : {};
      medir(res.ok ? "registro_ok" : "registro_error", res.ok ? origen : String(res.status));
      if (!res.ok) return setEstado("error");
      router.push(localePath(lang, `/lista-de-espera/gracias${datos.bienvenida ? "?correo=1" : ""}`));
    } catch {
      setEstado("error");
      medir("registro_error", "red");
    }
  }

  return (
    <aside aria-label={t.titulo} className="my-10 rounded-2xl border border-gold/40 bg-bg-soft px-5 py-6 sm:px-7">
      <p className="font-display text-2xl leading-snug text-text">{t.titulo}</p>
      <p className="mt-1.5 text-text-muted">{t.texto}</p>
      <form onSubmit={enviar} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`articulo-email-${origen}`} className="sr-only">
          {t.placeholder}
        </label>
        <input
          id={`articulo-email-${origen}`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t.placeholder}
          className="min-w-0 flex-1 rounded-full border border-border bg-surface px-5 py-3 text-[15px] text-text placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
        />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
        <button
          type="submit"
          disabled={estado === "sending"}
          className="shrink-0 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-light disabled:opacity-70"
        >
          {estado === "sending" ? t.enviando : t.boton}
        </button>
      </form>
      <p aria-live="polite" className="mt-2 min-h-5 text-sm text-[#b4532a]">
        {estado === "error" && t.error}
      </p>
      <p className="text-xs text-text-muted">
        {t.nota}{" "}
        <Link href={localePath(lang, "/privacy")} className="underline decoration-text-muted/40 underline-offset-2 hover:text-text">
          {t.privacidad}
        </Link>
      </p>
    </aside>
  );
}
