import type { Portada } from "@/lib/content";

// Órbita de la portada 2027 (comentarios de Astor del 28/11): todo lo que reúne Kuova girando muy despacio
// alrededor de la marca. Las píldoras giran con su anillo y a la vez en sentido contrario, para quedar
// siempre derechas. Segunda versión (28/11, «que se vea mucho mejor», y luego «más transparente»): disco
// de cristal casi transparente con un halo suave, anillos finos
// con un destello que recorre el de fuera, radios desde el centro hasta cada píldora, puntos que viajan por
// el anillo de dentro y un latido lento alrededor de la marca. En el móvil las píldoras se mecen en vez de girar.
// Con «reducir movimiento» se queda quieta
// (app/globals.css, .orbita y .orbita-latido).

type Icono =
  | "animo"
  | "ciclo"
  | "corazon"
  | "sueno"
  | "pasos"
  | "calorias"
  | "sangre"
  | "imagen";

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
  calorias: (
    <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.9 2.4-5 .3 1.6 1 2.5 2 3 .3-3.2.6-5.4.6-8Z" />
  ),
  sangre: (
    <path d="M12 3.5c3 3.6 5 6.6 5 9.2a5 5 0 0 1-10 0c0-2.6 2-5.6 5-9.2Z" />
  ),
  imagen: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9 8v8M12 7v10M15 8v8" />
    </>
  ),
};

const RADIO = 43;
const ORDEN: Icono[] = [
  "sangre",
  "sueno",
  "pasos",
  "imagen",
  "animo",
  "corazon",
  "ciclo",
  "calorias",
]; // % del lado: donde van las píldoras
const DENTRO = 25; // anillo de dentro, por donde viajan los puntos

// Un anillo fino que solo deja ver un borde del degradado cónico: así el destello es una cola de luz
const ANILLO_FINO =
  "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))";

export default function Orbita({ copy }: { copy: Portada["hero"]["orbita"] }) {
  // Un solo anillo con las ocho píldoras, alternando lo de la clínica con lo del día a día. El orden va
  // por icono para que las etiquetas cortas caigan a los lados: en el móvil las píldoras se quedan quietas
  // (girando se pisaban) y las de los lados no deben salirse de la pantalla.
  const todos = [...copy.dentro, ...copy.fuera];
  const items = ORDEN.map((ic) => todos.find((t) => t.icono === ic)).filter(
    (t): t is (typeof todos)[number] => Boolean(t),
  );
  for (const t of todos) if (!items.includes(t)) items.push(t);
  const angulo = (i: number) =>
    ((i / items.length) * 360 - 90) * (Math.PI / 180);
  return (
    <div
      role="img"
      aria-label={copy.alt}
      className="relative mx-auto my-6 aspect-square w-[88%] max-w-[29rem] select-none sm:my-0 sm:w-[92%]"
    >
      {/* Halo de luz detrás: separa la órbita del vídeo sin una caja */}
      <div
        aria-hidden
        className="absolute -inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.28),rgb(255_255_255/0.12)_60%,transparent)] blur-xl"
      />
      {/* El disco: cristal claro con un toque de jade abajo */}
      <div
        aria-hidden
        className="absolute inset-[2%] rounded-full border border-white/50 bg-[radial-gradient(circle_at_50%_35%,rgb(var(--color-bg)/0.34),rgb(var(--color-bg)/0.18)_60%,rgb(131_214_180/0.12))] shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_40px_90px_-50px_rgb(14_42_36/0.4)] backdrop-blur-[3px]"
      />
      {/* Anillos finos y continuos */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <circle
          cx="50"
          cy="50"
          r={RADIO}
          fill="none"
          stroke="rgb(14 42 36 / 0.14)"
          strokeWidth="0.25"
        />
        <circle
          cx="50"
          cy="50"
          r={DENTRO}
          fill="none"
          stroke="rgb(14 42 36 / 0.16)"
          strokeWidth="0.25"
        />
        <circle
          cx="50"
          cy="50"
          r={(RADIO + DENTRO) / 2}
          fill="none"
          stroke="rgb(14 42 36 / 0.1)"
          strokeWidth="0.2"
          strokeDasharray="0.4 1.6"
        />
      </svg>
      {/* El destello que recorre el anillo de fuera */}
      <div
        aria-hidden
        className="orbita orbita-rapida absolute rounded-full bg-[conic-gradient(from_0deg,transparent_0_72%,rgb(131_214_180/0.15)_80%,rgb(47_133_104/0.9)_100%)]"
        style={{
          inset: `${50 - RADIO}%`,
          WebkitMaskImage: ANILLO_FINO,
          maskImage: ANILLO_FINO,
        }}
      />
      {/* Puntos que viajan por el anillo de dentro, en sentido contrario */}
      <div
        aria-hidden
        className="orbita orbita-media orbita-contra absolute inset-0"
      >
        {[0, 120, 240].map((g, i) => {
          const a = ((g - 90) * Math.PI) / 180;
          return (
            <span
              key={g}
              className={`absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${i === 0 ? "bg-gold shadow-[0_0_8px_2px_rgb(216_185_120/0.6)]" : "bg-accent/70"}`}
              style={{
                left: `${50 + DENTRO * Math.cos(a)}%`,
                top: `${50 + DENTRO * Math.sin(a)}%`,
              }}
            />
          );
        })}
      </div>
      {/* El centro: la marca sobre el verde de la app, con un latido muy lento */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[27%] w-[27%] -translate-x-1/2 -translate-y-1/2"
      >
        <span className="orbita-latido absolute inset-0 rounded-full border border-accent/40" />
        <span className="orbita-latido absolute inset-0 rounded-full border border-accent/40 [animation-delay:3s]" />
        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(34_78_66),rgb(var(--color-ink))_70%)] shadow-[0_0_0_6px_rgb(255_255_255/0.6),0_0_0_7px_rgb(14_42_36/0.08),0_24px_44px_-18px_rgb(14_42_36/0.7)]">
          <span className="font-logo text-[clamp(0.7rem,2.6vw,0.95rem)] tracking-[0.22em] text-[#F0EFE6]">
            KUOVA
          </span>
        </div>
      </div>
      {/* Las píldoras, con un radio fino desde el centro que gira con ellas */}
      <div
        aria-hidden
        className="orbita orbita-lenta orbita-movil-quieta absolute inset-0"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient
              id="orbita-radio"
              gradientUnits="userSpaceOnUse"
              x1="50"
              y1="50"
              x2="50"
              y2={50 - RADIO}
            >
              <stop offset="0.3" stopColor="rgb(47 133 104)" stopOpacity="0" />
              <stop offset="1" stopColor="rgb(47 133 104)" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          {items.map((it, i) => (
            <line
              key={it.texto}
              x1="50"
              y1="50"
              x2="50"
              y2={50 - RADIO}
              stroke="url(#orbita-radio)"
              strokeWidth="0.25"
              transform={`rotate(${(i / items.length) * 360} 50 50)`}
            />
          ))}
        </svg>
        {items.map((it, i) => {
          const a = angulo(i);
          return (
            <div
              key={it.texto}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${50 + RADIO * Math.cos(a)}%`,
                top: `${50 + RADIO * Math.sin(a)}%`,
              }}
            >
              <span className="orbita orbita-lenta orbita-contra orbita-movil-quieta block">
                <span
                  style={{ animationDelay: `${-i * 0.9}s` }}
                  className="orbita-flota flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/70 bg-white/75 py-1 pl-1 pr-2.5 text-[10.5px] font-medium text-text shadow-[0_10px_24px_-12px_rgb(14_42_36/0.45),0_1px_0_rgb(255_255_255)_inset] backdrop-blur-md sm:gap-2 sm:pr-3 sm:text-[12.5px]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink sm:h-6 sm:w-6">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3 w-3 text-[#83D6B4] sm:h-3.5 sm:w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {ICONO[it.icono as Icono]}
                    </svg>
                  </span>
                  {it.texto}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
