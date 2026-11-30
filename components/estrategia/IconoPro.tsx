// Iconos de cada especialidad, a línea como los de la app. Se usan en la portada (bloque de profesionales)
// y en /profesionales («¿Con quién trabajas?», Astor, 30/11). Clave: el id del rol o el nombre del icono.
const ICONOS: Record<string, JSX.Element> = {
  nutricion: (
    <>
      <path d="M12 7c-2.5-2-7-1.2-7 3.8 0 4.6 3.4 9.7 7 9.7s7-5.1 7-9.7C19 5.8 14.5 5 12 7Z" />
      <path d="M12 7c0-2 1-3.5 3-4" />
    </>
  ),
  entreno: <path d="M6.5 8v8M17.5 8v8M3.5 10v4M20.5 10v4M6.5 12h11" />,
  medicina: (
    <>
      <path d="M6 3.5v5a4 4 0 0 0 8 0v-5" />
      <path d="M10 12.5v2a4.5 4.5 0 0 0 9 0v-2" />
      <circle cx="19" cy="10.5" r="2" />
    </>
  ),
  // Asesoría genética (Astor, 01/12): la doble hélice
  genetica: (
    <>
      <path d="M8 3c0 4.5 8 4.5 8 9s-8 4.5-8 9" />
      <path d="M16 3c0 4.5-8 4.5-8 9s8 4.5 8 9" />
      <path d="M9.5 6h5M9.5 18h5M10.5 9.5h3M10.5 14.5h3" />
    </>
  ),
  psicologia: (
    <>
      <path d="M4 11.5a8 7 0 1 1 3.5 5.8L4 19.5l1-3.6a6.8 6.8 0 0 1-1-4.4Z" />
      <path d="M9 11.5h.01M12 11.5h.01M15 11.5h.01" strokeWidth="2.2" />
    </>
  ),
};
const POR_ROL: Record<string, string> = { "dietista-nutricionista": "nutricion", entrenador: "entreno", medico: "medicina", psicologo: "psicologia" };

export default function IconoPro({ id, className = "h-5 w-5" }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONOS[POR_ROL[id] ?? id]}
    </svg>
  );
}
