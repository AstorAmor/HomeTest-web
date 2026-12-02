// La web también responde en la dirección que Vercel da al proyecto (hometest-web.vercel.app): una
// copia exacta de kuovahealth.com que los buscadores (Bing, sobre todo) pueden tomar por una web
// duplicada. Todo lo que llega ahí se manda a kuovahealth.com con una redirección permanente (308),
// salvo /api, por si algún servicio externo (p. ej. un webhook) llama a esa dirección. Las
// direcciones de cada despliegue (hometest-<id>-….vercel.app) no se tocan: son para previsualizar.
const DIRECCION_VERCEL = [{ type: "host", value: "hometest-web.vercel.app" }];

// Vista previa privada de la estrategia 2027: en los despliegues de Vercel de la rama «estrategia-2027»
// (nunca en producción) se enciende la web nueva y se quita el pre-lanzamiento, sin tocar las variables
// del panel de Vercel. Solo cambia cómo se compila esa rama; kuovahealth.com sigue igual.
if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_GIT_COMMIT_REF === "estrategia-2027") {
  process.env.NEXT_PUBLIC_ESTRATEGIA_2027 = "true";
  process.env.NEXT_PUBLIC_ESTRATEGIA_2027_EN = "true";
  process.env.NEXT_PUBLIC_PORTADA_MOTIVOS = "true";
  process.env.NEXT_PUBLIC_PRELAUNCH = "false";
}

// Publicada en kuovahealth.com el 01/12 (Astor: «publica en español ya»): en producción, la web nueva en
// español; el inglés sigue como antes hasta que se encienda NEXT_PUBLIC_ESTRATEGIA_2027_EN. Para volver a
// la web anterior, quitar estas líneas y publicar. El bloque «¿Cuál es tu motivo?» de la portada, encendido
// también en producción desde el 01/12 (Astor: «puedes publicar, sí»); para apagarlo, quitar su línea.
// El inglés nuevo, también en producción desde el 02/12 (Astor: «la página web en inglés es la antigua:
// puedes actualizarla con el nuevo formato?»); para volver al inglés anterior, quitar su línea.
if (process.env.VERCEL_ENV === "production") {
  process.env.NEXT_PUBLIC_ESTRATEGIA_2027 = "true";
  process.env.NEXT_PUBLIC_PORTADA_MOTIVOS = "true";
  process.env.NEXT_PUBLIC_ESTRATEGIA_2027_EN = "true";
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Carpeta de compilación aparte para un segundo servidor local (p. ej. la web completa en otro
  // puerto) sin pisar la del que ya esté en marcha. Por defecto, la normal (.next).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Encargo web 27/11, W13: los vídeos y las fotos de la portada no cambian nunca con el mismo nombre
  // (si cambia un vídeo, cambia su nombre: content/README.md), así que el navegador y la red de Vercel
  // pueden guardarlos un año sin volver a preguntar.
  async headers() {
    const unAno = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/videos/:ruta*", headers: unAno },
      { source: "/images/inicio/:ruta*", headers: unAno },
    ];
  },
  // Las páginas legales viven en inglés (/privacy, /terms); las rutas antiguas redirigen.
  async redirects() {
    return [
      { source: "/privacidad", destination: "/privacy", permanent: true },
      { source: "/condiciones", destination: "/terms", permanent: true },
      { source: "/legal", destination: "/terms", permanent: true },
      { source: "/", has: DIRECCION_VERCEL, destination: "https://kuovahealth.com/", permanent: true },
      {
        source: "/:ruta((?!api(?:/|$)).+)",
        has: DIRECCION_VERCEL,
        destination: "https://kuovahealth.com/:ruta",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
