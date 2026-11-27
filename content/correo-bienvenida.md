# Correo de bienvenida de la lista de espera (propuesta, pendiente de aprobar)

Encargo web 27/11, W8: un correo de bienvenida y nada más, sin PDF de regalo. Lo envía
`app/api/waitlist/route.ts` (función `bienvenida`) con una plantilla de Brevo, solo a quien se apunta por
primera vez y no a los profesionales. **Hasta que exista la plantilla y su número esté en la variable
`BREVO_PLANTILLA_BIENVENIDA` de Vercel, no se envía nada** (y la página de gracias no dice que te ha
llegado un correo). Para la versión inglesa, `BREVO_PLANTILLA_BIENVENIDA_EN` (opcional).

Cómo crearla en Brevo: Campañas → Plantillas → Nueva plantilla de correo transaccional, remitente
`hello@kuovahealth.com`, con el diseño de Kuova Letter (logo, fondo crema, botón verde). Copia el número
de la plantilla en la variable de Vercel y vuelve a desplegar.

Reglas del texto (brief de marca y `feedback-tono-emails`): cálido y breve, sin bromas (es un correo de
confirmación), sin fecha de lanzamiento, sin precio, sin promesas de salud y sin «gratis».

---

**Asunto:** Ya estás en la lista de Kuova

**Preencabezado:** Gracias por apuntarte. Te escribimos cuando puedas empezar.

**Cuerpo:**

Hola:

Gracias por apuntarte a Kuova. Nos alegra mucho tenerte en la lista.

Kuova es tu historial de salud en un solo sitio: tus análisis, tus informes, tus imágenes médicas y lo
que mide tu reloj, para que veas cómo cambias con los años y entiendas cada valor.

Te escribiremos cuando puedas empezar a usarla. Hasta entonces, no te llegará nada más de la lista.

Si quieres ir abriendo boca, en nuestras guías te contamos qué mide cada análisis y cómo leer tu informe:

[Botón: Leer las guías] → https://kuovahealth.com/aprende?utm_source=brevo&utm_medium=email&utm_campaign=bienvenida

Un saludo,
El equipo de Kuova Health

---

*Si no te has apuntado tú, ignora este correo: no volverás a recibir nada.*
*Kuova Health · Pulse Health, S.L. (en constitución) · Madrid · [Política de privacidad](https://kuovahealth.com/privacy)*
