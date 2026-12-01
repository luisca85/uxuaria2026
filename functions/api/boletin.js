/**
 * POST /api/boletin
 *
 * Suma un email a la lista del boletín en Brevo (spec 20-boletin). Lo usan los
 * formularios de NewsletterSignup.astro (home del blog, artículos y footer).
 *
 * Con JS (public/newsletter.js manda `Accept: application/json`) responde JSON
 * { ok, error }. Sin JS responde una página simple con el resultado.
 *
 * Campos: email y website (campo trampa: si viene con valor, se responde como
 * éxito y no se toca Brevo).
 *
 * Variables del proyecto (Cloudflare Pages → Settings → Variables and secrets):
 *   BOLETIN_BREVO_API_KEY secreto  API key v3 de Brevo, restringida a contactos.
 *                  No usa BREVO_API_KEY, que quedó de la misma integración vieja.
 *   BOLETIN_LIST_ID opcional id de la lista (por defecto 6, "Lista Marketing").
 *                  No usa BREVO_LIST_ID: esa variable quedó de una integración
 *                  vieja del formulario de contacto y apunta a otra lista (3).
 * Sin BOLETIN_BREVO_API_KEY responde 503 `no_configurado`: nunca finge haber suscripto.
 */

const DEFAULT_LIST_ID = 6;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MESSAGES = {
  ok: 'Listo, ya estás en la lista. Te escribiremos cuando publiquemos algo nuevo.',
  email: 'Revisa el email: parece que no está bien escrito.',
  error: 'No se pudo enviar. Intenta de nuevo o escríbenos a info@uxuaria.com.',
};

function wantsJson(request) {
  return (request.headers.get('accept') || '').includes('application/json');
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

// Only same-site paths are allowed as the "back" link
function backPath(request) {
  try {
    const ref = new URL(request.headers.get('referer') || '');
    if (ref.host === new URL(request.url).host) return ref.pathname;
  } catch {}
  return '/blog';
}

function respond(request, status, error) {
  if (wantsJson(request)) {
    return new Response(JSON.stringify(error ? { ok: false, error } : { ok: true }), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  const message = error === 'email' ? MESSAGES.email : error ? MESSAGES.error : MESSAGES.ok;
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Boletín | Uxuaria</title></head>
<body style="font-family:Inter,system-ui,sans-serif;max-width:560px;margin:80px auto;padding:0 24px;line-height:1.6">
<h1 style="font-size:28px">Boletín de Uxuaria</h1><p>${escapeHtml(message)}</p>
<p><a href="${escapeHtml(backPath(request))}">Volver</a></p></body></html>`;
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

async function addContact(env, email) {
  const listId = Number(env.BOLETIN_LIST_ID) || DEFAULT_LIST_ID;
  const r = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: { 'api-key': env.BOLETIN_BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, listIds: [listId], updateEnabled: true }),
  });
  // 201 created, 204 updated
  if (!r.ok) {
    const detail = await r.text().catch(() => '');
    throw new Error(`Brevo ${r.status}: ${detail.slice(0, 200)}`);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.BOLETIN_BREVO_API_KEY) return respond(request, 503, 'no_configurado');

  let form;
  try {
    form = await request.formData();
  } catch {
    return respond(request, 400, 'servidor');
  }

  // Honeypot: bots fill it. Success response so they get no hint.
  if (String(form.get('website') || '').trim()) return respond(request, 200);

  const email = String(form.get('email') || '').trim().toLowerCase().slice(0, 254);
  if (!EMAIL_RE.test(email)) return respond(request, 400, 'email');

  try {
    await addContact(env, email);
  } catch (err) {
    console.error('boletin:', err && err.message);
    return respond(request, 502, 'servidor');
  }
  return respond(request, 200);
}
