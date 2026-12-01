"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { Profesionales } from "@/lib/profesionales";
import type { Lang } from "@/lib/locale";
import { datosDeLlegada, medir } from "@/lib/medicion";

type Estado = "idle" | "sending" | "done" | "error";

// Solicitud de acceso al portal: solo el email (Astor, 30/11: sin pedir la profesión), guardado por
// /api/waitlist con tipo=profesional (en Supabase, source = web-profesional).
// Textos en content/profesionales.json → "formulario".
export default function FormularioProfesional({ f, lang, origen }: { f: Profesionales["formulario"]; lang: Lang; origen: string }) {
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
        body: JSON.stringify({
          email: form.get("email"),
          website: form.get("website"),
          tipo: "profesional",
          origen,
          lang,
          ...datosDeLlegada(),
        }),
      });
      setEstado(res.ok ? "done" : "error");
      medir(res.ok ? "registro_ok" : "registro_error", res.ok ? "profesional" : String(res.status));
    } catch {
      setEstado("error");
      medir("registro_error", "red");
    }
  }

  if (estado === "done") {
    return (
      <div role="status" className="rounded-3xl border border-gold/40 bg-surface px-6 py-8 text-center">
        <p className="font-display text-2xl text-text">{f.exito_titulo}</p>
        <p className="mt-2 text-text-muted">{f.exito_texto}</p>
      </div>
    );
  }

  const campo =
    "mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-3 text-[15px] text-text placeholder:text-text-muted/60 focus:border-accent focus:outline-none";
  const rotulo = "block text-left text-sm font-semibold text-text";

  return (
    <form onSubmit={enviar} className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <label className={rotulo}>
        {f.email}
        <input name="email" type="email" required autoComplete="email" className={campo} />
      </label>

      {/* Trampa para bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />

      <button
        type="submit"
        disabled={estado === "sending"}
        className="mt-6 w-full rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-70 sm:mx-auto sm:block sm:w-auto"
      >
        {estado === "sending" ? f.enviando : f.boton}
      </button>
      <p aria-live="polite" className="mt-3 min-h-5 text-sm text-[#b4532a]">
        {estado === "error" && f.error}
      </p>
      <p className="text-xs text-text-muted">
        {f.nota}{" "}
        <Link href="/privacy" className="underline decoration-text-muted/40 underline-offset-2 hover:text-text">
          {f.privacidad}
        </Link>
      </p>
    </form>
  );
}
