import type { Portada } from "@/lib/content";

// Órbita de la portada 2027 (comentarios de Astor del 28/11): todo lo que reúne Kuova girando muy despacio
// alrededor de la marca. Las píldoras giran con su anillo y a la vez en sentido contrario, para quedar
// siempre derechas. Con «reducir movimiento» se queda quieta (app/globals.css, .orbita).

type Icono = "animo" | "ciclo" | "corazon" | "sueno" | "pasos" | "calorias" | "sangre" | "imagen";

const ICONO: Record<Icono, JSX.Element> = {
  animo: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.8 14.2q3.2 2.6 6.4 0" />
      <circle cx="9.3" cy="10" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="10" r="0.7" fill="currentColor" stroke="none" />
    </>
  ),
  ciclo: (
    <>
      <path d="M12 3.5a8.5 8.5 0 1 1-8.1 5.9" />
      <circle cx="12" cy="3.5" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  corazon: <path d="M3 12h4l2-4 3 8 2-5 1.5 1H21" />,
  sueno: <path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5Z" />,
  pasos: (
    <>
      <path d="M8 3.5c1.8 0 2.6 2 2.4 4.3-.2 2-1 3-2.4 3s-2.3-1.1-2.4-3C5.4 5.5 6.2 3.5 8 3.5Z" />
      <path d="M16 9.5c1.8 0 2.6 2 2.4 4.3-.2 2-1 3-2.4 3s-2.3-1.1-2.4-3c-.2-2.3.6-4.3 2.4-4.3Z" />
      <path d="M6.6 13.5h2.8M14.6 19.5h2.8" />
    </>
  ),
  calorias: <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.9 2.4-5 .3 1.6 1 2.5 2 3 .3-3.2.6-5.4.6-8Z" />,
  sangre: <path d="M12 3.5c3 3.6 5 6.6 5 9.2a5 5 0 0 1-10 0c0-2.6 2-5.6 5-9.2Z" />,
  imagen: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9 8v8M12 7v10M15 8v8" />
    </>
  ),
};

export default function Orbita({ copy }: { copy: Portada["hero"]["orbita"] }) {
  // Un solo anillo con las ocho píldoras, alternando lo de la clínica con lo del día a día (con dos
  // anillos a distinta velocidad, las píldoras se pisaban). El anillo de dentro es solo un trazo.
  const items = [copy.dentro[0], copy.fuera[0], copy.dentro[1], copy.fuera[1], copy.dentro[2], copy.fuera[2], copy.fuera[3], copy.fuera[4]].filter(Boolean);
  const anillos = [{ items, radio: 44, clase: "orbita-lenta" }];
  return (
    <div role="img" aria-label={copy.alt} className="relative mx-auto aspect-square w-[80%] max-w-[27rem] select-none sm:w-full">
      {/* Un disco de cristal claro detrás, para que la órbita se lea sobre el vídeo */}
      <div aria-hidden className="absolute inset-[3%] rounded-full border border-white/60 bg-bg/80 shadow-[0_30px_80px_-40px_rgb(14_42_36/0.5)] backdrop-blur-md" />
      {/* Los dos anillos, finos y discontinuos */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="50" cy="50" r="27" fill="none" stroke="rgb(14 42 36 / 0.3)" strokeWidth="0.3" strokeDasharray="0.8 1.2" />
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgb(14 42 36 / 0.22)" strokeWidth="0.3" strokeDasharray="0.8 1.2" />
      </svg>
      {/* El centro: la marca sobre el verde de la app */}
      <div aria-hidden className="absolute left-1/2 top-1/2 flex h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink shadow-[0_0_0_10px_rgb(14_42_36/0.06),0_20px_40px_-16px_rgb(14_42_36/0.6)]">
        <span className="font-logo text-[clamp(0.7rem,2.6vw,0.95rem)] tracking-[0.22em] text-[#F0EFE6]">KUOVA</span>
      </div>
      {anillos.map((a) => (
        <div key={a.radio} aria-hidden className={`orbita absolute inset-0 ${a.clase}`}>
          {a.items.map((it, i) => {
            const ang = ((i / a.items.length) * 360 - 90) * (Math.PI / 180);
            return (
              <div
                key={it.texto}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${50 + a.radio * Math.cos(ang)}%`, top: `${50 + a.radio * Math.sin(ang)}%` }}
              >
                <span className={`orbita orbita-contra ${a.clase} vidrio flex items-center gap-1.5 whitespace-nowrap !rounded-full px-2.5 py-1.5 text-[11px] font-medium sm:px-3 sm:py-2 sm:text-[13px]`}>
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {ICONO[it.icono as Icono]}
                  </svg>
                  {it.texto}
                </span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
