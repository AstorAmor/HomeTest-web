// Valores que admite la lista de espera (app/api/waitlist/route.ts) y que guarda la migración
// supabase/pendiente/20261127120000_waitlist_interes_profesionales.sql. Los textos que ve la persona
// están en content/espera.json.

export const INTERESES = ["informes", "analisis", "profesional"] as const;
export type Interes = (typeof INTERESES)[number];

export const PROFESIONES = ["dietista-nutricionista", "entrenador", "medico", "psicologo", "otra"] as const;
export type Profesion = (typeof PROFESIONES)[number];

export const COMUNIDADES = [
  "Andalucía",
  "Aragón",
  "Asturias",
  "Canarias",
  "Cantabria",
  "Castilla-La Mancha",
  "Castilla y León",
  "Cataluña",
  "Ceuta",
  "Comunidad de Madrid",
  "Comunidad Valenciana",
  "Extremadura",
  "Galicia",
  "Illes Balears",
  "La Rioja",
  "Melilla",
  "Murcia",
  "Navarra",
  "País Vasco",
] as const;
