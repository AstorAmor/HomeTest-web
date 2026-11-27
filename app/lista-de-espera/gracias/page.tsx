import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import textos from "@/content/espera.json";
import { getLang, localePath } from "@/lib/i18n";
import { ESTRATEGIA_2027 } from "@/lib/launch";

// /lista-de-espera/gracias (y /en/…): adonde lleva el formulario de la lista de espera al apuntarse,
// con un siguiente paso (encargo web 27/11, W8). Fuera de Google (noindex). Con ?correo=1 dice que se
// ha enviado el correo de bienvenida. Detrás de ESTRATEGIA_2027 (lib/launch.ts).

export function generateMetadata(): Metadata {
  if (!ESTRATEGIA_2027) return {};
  return { title: textos[getLang()].gracias.titulo_seo, robots: { index: false, follow: true } };
}

export default function Gracias({ searchParams }: { searchParams: { correo?: string } }) {
  if (!ESTRATEGIA_2027) notFound();
  const lang = getLang();
  const g = textos[lang].gracias;

  return (
    <div className="bg-bg">
      <Container>
        <div className="mx-auto max-w-3xl pb-20 pt-32 sm:pt-40">
          <h1 className="font-display text-5xl font-normal tracking-tight text-text sm:text-6xl">{g.titulo}</h1>
          <p className="mt-5 max-w-xl text-lg text-text-muted" role="status">
            {searchParams.correo === "1" ? g.texto : g.texto_sin_correo}
          </p>
          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">{g.siguiente}</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {g.pasos.map((p) => (
              <li key={p.href} className="flex flex-col rounded-3xl border border-border bg-surface p-6">
                <p className="font-display text-2xl text-text">{p.titulo}</p>
                <p className="mt-2 flex-1 text-text-muted">{p.texto}</p>
                <Link href={p.href} className="mt-5 inline-flex self-start rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent hover:bg-accent-hover">
                  {p.boton}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={localePath(lang, "/")} className="mt-10 inline-block text-sm font-medium text-accent underline underline-offset-4">
            {g.volver}
          </Link>
        </div>
      </Container>
    </div>
  );
}
