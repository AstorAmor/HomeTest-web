import Container from "../ui/Container";
import FormularioProfesional from "./FormularioProfesional";
import { getLang } from "@/lib/i18n";
import { profesionalesDe } from "@/lib/profesionales";

// Bloque «Solicita acceso» de /profesionales y de cada /profesionales/<rol>.
export default function Solicitar({ origen, profesion }: { origen: string; profesion?: string }) {
  const lang = getLang();
  const c = profesionalesDe(lang);
  return (
    <section id="solicitar" className="scroll-mt-20 bg-bg py-12 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <h2 className="font-display text-3xl font-normal tracking-tight text-text sm:text-4xl">{c.formulario.titulo}</h2>
            <p className="mt-4 text-lg text-text-muted">{c.formulario.texto}</p>
          </div>
          <FormularioProfesional f={c.formulario} lang={lang} origen={origen} profesion={profesion} />
        </div>
      </Container>
    </section>
  );
}
