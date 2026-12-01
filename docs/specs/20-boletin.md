# 20 · Suscripción al boletín

**Estado:** construido (2026-12-01), pendiente de configurar `BREVO_API_KEY` en Cloudflare.

## Qué

Un campo de email para suscribirse al boletín de Uxuaria, que suma el contacto a la **Lista Marketing** de Brevo (id 6). Aparece en dos lugares:

1. Home del blog (`/blog`), debajo del listado de artículos.
2. Debajo de cada artículo (`/blog/<slug>`), antes de "Más artículos". En las guías (con índice) va dentro de la columna de lectura, debajo del autor y alineado con el texto.

Los dos usan el mismo componente (`src/components/NewsletterSignup.astro`), que carga `public/newsletter.js`. Va uno solo por página.

El footer no lleva el formulario (decisión del 2026-12-01).

## Cómo funciona

- El formulario hace `POST /api/boletin` (Pages Function, `functions/api/boletin.js`).
- La función crea o actualiza el contacto en Brevo (`POST https://api.brevo.com/v3/contacts`, `updateEnabled: true`, `listIds: [6]`). La API key vive solo en el servidor.
- Con JS: `public/newsletter.js` envía por `fetch`, muestra el resultado en el mismo bloque y manda el evento `newsletter_signup` a GA4 (solo si hubo consentimiento de cookies). Sin JS: el formulario se envía igual y la función responde una página simple con el resultado y un link para volver.
- Campo trampa `website`: si viene con valor, se responde éxito sin tocar Brevo.
- Un `POST` sin email válido responde `400` sin tocar Brevo.
- Si falta `BREVO_API_KEY` responde `503 no_configurado`: nunca finge haber suscripto.

## Criterios

1. Dado un email válido, el contacto queda en la Lista Marketing y el bloque muestra "Listo, ya estás en la lista".
2. Dado un email inválido, el bloque muestra el error y lo escrito sigue en el campo.
3. Dado un error de red o de Brevo, el bloque muestra "No se pudo enviar. Intenta de nuevo o escríbenos a info@uxuaria.com" y el botón se reactiva.
4. El texto junto al botón enlaza la política de privacidad.

## Variables (Cloudflare Pages → Settings → Variables and secrets)

- `BREVO_API_KEY` (secreto, obligatorio)
- `BREVO_LIST_ID` (opcional, por defecto `6`)

## A CONFIRMAR

- Doble opt-in de Brevo (la persona confirma por email antes de entrar a la lista). Hoy entra directo.
- Si se guarda de qué página vino cada contacto (atributo de Brevo, por ejemplo `ORIGEN`, que habría que crear en la cuenta).
