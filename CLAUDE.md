# HomeTest-web: kuovahealth.com

Web pública de Kuova Health: portada, páginas de producto, guías, fichas de biomarcadores, comparativas, newsletter y
lista de espera. La app es otro repositorio (`HomeTest`): aquí no va código de la app.

Next.js 14 (App Router), React 18, TypeScript y Tailwind 3, en Vercel. Sin CMS: los textos son archivos de `content/`.
Lista de espera, newsletter y medición se guardan en Supabase; los correos salen por Brevo.

**Antes de tocar `content/`, lee `content/README.md`.** Es la única guía de textos: formato, fuentes, comparativas, SEO,
fotos, UTM, idiomas y cómo se publica un número de Kuova Letter. Lee también la nota `_como_editar` de cada `.json`.

## Lo primero

- **Este repositorio es público.** Ni claves, ni datos personales, ni rutas de un ordenador, ni notas internas de
  negocio: tampoco en comentarios, commits o descripciones de PR.
- **`master` es producción.** Cada push o merge a `master` publica kuovahealth.com. Trabaja en una rama y junta solo con
  el OK explícito del fundador a esa publicación.
- **Las migraciones de Supabase viven en el repositorio de la app**, también las de la web. `supabase/pendiente/` guarda
  SQL escrito y **sin aplicar**: no lo apliques sin permiso.
- Si cambias un texto que existe en `content/en/`, cambia los dos idiomas.

## Comandos

```bash
npm install
NEXT_PUBLIC_PRELAUNCH=false npm run dev   # sin la variable, en local sale la página de pre-lanzamiento
npm run lint
npm run build                             # también comprueba los tipos
```

- No hay tests automáticos: antes de dar algo por hecho, pasa lint y build, y mira la página en móvil y en escritorio.
- Un build normal lleva apagadas las páginas nuevas, así que no las comprueba. Para construir como la web publicada:
  `VERCEL_ENV=production NEXT_PUBLIC_PRELAUNCH=false npm run build`.
- `NEXT_DIST_DIR=.next-otra` permite un segundo servidor sin pisar `.next`. Next reescribe entonces `tsconfig.json`: no
  lo incluyas en el commit.
- Con `SUPABASE_URL` en `.env.local`, los formularios en local escriben en la base **real**. Pruébalos sin esa variable.

## Interruptores (`lib/launch.ts`)

| Variable | Qué enciende | En kuovahealth.com |
|---|---|---|
| `NEXT_PUBLIC_PRELAUNCH` | Solo la página de pre-lanzamiento (activo salvo que valga `false`) | Apagado, desde Vercel |
| `NEXT_PUBLIC_ESTRATEGIA_2027` | Portada nueva, historial, imágenes, profesionales, quiénes somos | Encendido, en `next.config.mjs` |
| `NEXT_PUBLIC_ESTRATEGIA_2027_EN` | Lo mismo en inglés, más guías, fichas y comparativas en `/en` | Encendido, en `next.config.mjs` |
| `NEXT_PUBLIC_PORTADA_MOTIVOS` | Bloque «¿Cuál es tu motivo?» de la portada | Encendido, en `next.config.mjs` |
| `NEXT_PUBLIC_NEWSLETTER` | Formularios, confirmación y página de la newsletter | Encendido, desde Vercel |
| `NEXT_PUBLIC_KNOWLEDGE` | `/conocimiento` | Apagado |

- Para apagar uno de los tres de la estrategia, quita su línea de `next.config.mjs` y publica.
- Las vistas previas de Vercel solo los encienden en la rama `estrategia-2027`. En otra rama puede salir el
  pre-lanzamiento: no es un fallo de tu cambio.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Portada publicada | `components/portada/Portada2027.tsx`, textos en `content/portada.json` |
| Portada anterior | `components/inicio/`, textos en `content/inicio.json`. No la borres: la nueva usa piezas suyas |
| Historial, imágenes, profesionales, quiénes somos | `app/<ruta>/`, `components/estrategia/`, `content/<nombre>.json` |
| Guías, fichas y comparativas | `app/[guia]/`, `app/biomarcadores/`, `app/comparativas/`; textos en `content/` |
| Privacidad y condiciones | `content/legal.ts` |
| Lector de Markdown, citas, tablas y regla de cifras | `lib/knowledge.ts`, `lib/regla.ts`, `components/knowledge/` |
| Idioma por URL y redirecciones | `middleware.ts`, `lib/locale.ts` |
| Títulos, canonical, hreflang, JSON-LD | `lib/seo.ts`, `components/seo/JsonLd.tsx` |
| Medición sin cookies y panel privado | `lib/medicion*.ts`, `lib/canales.ts`, `app/api/medir/`, `app/panel/` |
| Lista de espera y newsletter | `app/api/waitlist/`, `app/api/newsletter/`, `lib/newsletter.ts` |

Se generan y no se editan a mano: `lib/raices/` (`scripts/importar-raices.mjs`; la app es la fuente),
`content/panel.json` (`scripts/sync-panel.mjs`) y los números de Kuova Letter (`scripts/importar-numero.mjs`).

## Lo que no se puede decir

Además de las reglas de fuentes de `content/README.md`:

- **La firma es Kuova Health**, nunca una persona. En los textos legales, la sociedad.
- **Revisión médica:** solo se dice si `REVISOR` está relleno en `lib/autoria.ts`. Hoy es `null`.
- **Sin precios** y sin número total de marcadores.
- **Imágenes médicas:** solo guardar, ver y compartir. Nunca medir, analizar, interpretar, IA ni «gratis».
- **Lo que aún no existe no se da por hecho:** compruébalo en la app antes de anunciarlo.
- Los titulares van sin punto final.

## Diseño

- Colores solo con los nombres de Tailwind (`bg`, `ink`, `accent`, `gold`…), definidos en `app/globals.css`. Nada de
  hexadecimales sueltos. El oro es decorativo: nunca texto pequeño.
- Inter para el texto, Playfair Display para los titulares y Montserrat para el logo.
- Toda animación respeta `prefers-reduced-motion` y se para fuera de la pantalla.
- Imagen o vídeo cambiado, nombre nuevo: se guardan un año en caché.

## Privacidad

- La medición no usa cookies ni guarda la IP. No añadas otros rastreadores.
- La cifra que alguien escribe en la regla de una ficha no sale del navegador: ni se guarda, ni se envía, ni se mide.
- La newsletter lleva doble confirmación. Si cambias su texto de consentimiento, sube la `version` en
  `content/newsletter.json`: se guarda con cada alta.
- Si la web empieza a recoger un dato nuevo, avisa: hay que cambiar antes `content/legal.ts`.

## Al terminar

Di qué has comprobado y qué no. Commits en español y con el asunto diciendo qué cambia para quien visita la web.
