# Spec 17 — Índice de servicios y metadatos SEO

Pedido por Luis el 2026-11-13, a partir del diagnóstico de Google Analytics y Search Console (90 días al 2026-11-12).

## Contexto

| Página | Dato de Search Console | Problema |
|---|---|---|
| `/servicios/` | 247 impresiones, posición 49 | Redirigía a `/#servicios` desde el 2026-11-11 (spec 16): Google conocía la URL pero no había página |
| `/` | 281 impresiones, posición 11,6 | `<title>` "Consultora UX…" no coincidía con el H1 nuevo "Agencia de diseño UX/UI AI-native para startups" |
| `/ai-mvp-rescue` | 88 impresiones, 1 clic, posición 8,6 | Primera página pero casi sin clics; búsquedas: "mvp ia", "ai mvp", "claude mvp" |

## Cambios

1. **`/servicios/` vuelve a ser una página** (`src/pages/servicios/index.astro`). Revierte la redirección de spec 16 solo para `/servicios`, `/servicios/` y `/servicios/index.html`; las de `/servicios/mvp`, `/experiencia` y `/crecimiento` siguen.
   - H1: "Servicios de diseño UX/UI para startups".
   - Sección "El recorrido": una tarjeta por servicio (símbolo de la home, número, nombre, resumen y enlace, tomados de `src/lib/services.ts`, copy ya aprobado en spec 16), en zigzag y unidas por una línea doble con esquinas redondeadas, como la línea de la home. En tablet y móvil (≤ 900 px) las tarjetas van en una columna y la línea baja recta.
   - La línea es CSS (`public/services-hub.css`), no un trazado de Figma: se adapta al alto de cada tarjeta. Pedido por Luis el 2026-11-13.
   - Copy nuevo aprobado por Luis el 2026-11-13: subtítulo del hero, "El recorrido" y "¿Por dónde empieza tu producto?". La tarjeta de Diseño de experiencia AI Native suma, debajo del resumen, "Amplifica el alcance y acelera el desarrollo de tu producto con un sistema que usa IA donde realmente aporta y criterio humano donde hay que decidir." (aprobado por Luis el 2026-11-13; campo `description` en `services.ts`, se muestra en su tarjeta de /servicios/ y como segundo párrafo del hero de /servicios/diseno-ai-native/). AI MVP Rescue repite el símbolo de diagnóstico rotado: falta un símbolo propio.
   - JSON-LD `ItemList` de `Service` + `BreadcrumbList`. Eventos GA4: `cta_servicios_*`, `servicios_<id>`.
2. **Home**: title "Consultora de diseño de experiencia de usuario AI-native para startups | Uxuaria" (cambiado a pedido de Luis, 2026-11-16), description ("Agencia de diseño de experiencia de usuario AI-native…") y og:description ("Consultora y agencia de diseño de experiencia de usuario AI-native…") alineadas con el H1 (2026-11-16).
3. **AI MVP Rescue**: title "Rescate de MVP hecho con IA (Claude, Lovable, Cursor) | Uxuaria" y description que empieza con "¿Creas tu MVP con IA?".

## A medir

Comparar en Search Console 28 días antes y después de publicar: posición de `/servicios/` y de la home, CTR de `/ai-mvp-rescue`.

## Segunda tanda (2026-11-13)

A partir del mismo diagnóstico:

- **Enlaces internos a `/servicios/`**: "Ver todos los servicios" en el menú desplegable (`data-track="nav_servicios_todos"`), "Servicios" en el menú móvil y en el pie, y un nivel "Servicios" en la ruta de navegación (y en el `BreadcrumbList`) de las cuatro páginas de servicio.
- **Pie**: "Consultoría UX para productos que crecen en LATAM" pasa a "Agencia de diseño UX/UI para startups que crecen en LATAM".
- **Tuteo** (decisions.md 2026-11-03) en la página de contacto, los mensajes de error del formulario (`contact.js`), el cierre de los artículos ("¿Quieres aplicar…?") y una pregunta del FAQ de la home. Quedan con voseo: `/privacidad/` y los artículos `3-cosas-ux`, `6-preguntas-ux` y `diferencias-creacion-ia-vs-diseno`.
- **Contacto**: description nueva orientada a diseño UX/UI para startups.
- **Reservas de Cal.com**: `public/booking.js` envía `generate_lead` con `lead_source: agenda` al confirmar una reserva, una sola vez por reserva: `form_id: cal_embed` en el calendario embebido y `cal_popup` en la ventana emergente (spec 14-contacto, criterios 11b y 11c; reemplazó al `cal_booking` de `CalEmbed` el 2026-11-14). A CONFIRMAR con una reserva de prueba. Solo el link "Abrir la agenda en Cal.com ↗" (`data-booking-external`) sigue abriendo otra pestaña y no se mide.
- **Datos estructurados de la home**: nodo `Organization` "Uxuaria" (`#organization`) con fundador `#luis`; la persona suma `worksFor`.

- **FAQ oculto de la home**: se quitó el `FAQPage` de los datos estructurados (decisión de Luis, 2026-11-13). Sus cuatro preguntas no se veían en la página y repetían "diseñador UX freelance" y una afirmación de exclusividad.

## Tercera tanda (2026-12-10)

Pedido por Luis a partir de la auditoría SEO con Search Console y GA4 (7 sep al 7 dic 2026). Objetivo: posicionar a Uxuaria como consultora y agencia de diseño para empresas de LATAM y países de habla hispana, manteniendo fintech y SaaS como especialidad. Copy en español neutro, primera persona plural.

- **Home**: title "Consultora de diseño UX para empresas en LATAM | Uxuaria"; description, og:description y H1 alineados. El H1 quedó en "Consultora de diseño UX para empresas de LATAM" y la bajada del hero suma "Usamos IA con criterio humano…" y nombra a startups y empresas (ajuste de Luis, 2026-12-10). Se quita "AI-native" del title, la meta y el H1. El JSON-LD de la persona suma Chile, Perú y España a `areaServed`, y la descripción de `Organization` pasa a "empresas y startups". Copy del hero aprobado por Luis en el chat el 2026-12-10.
- **`/servicios/`**: title "Consultoría y diseño UX/UI para empresas en LATAM | Uxuaria", description nueva, H1 "Consultoría y diseño UX/UI para empresas de LATAM y habla hispana" y subtítulo más largo. Suma tres secciones con clases existentes (`service-head`, `service-links`, `faq`): "Empieza con un diagnóstico UX gratuito", "Productos que ya diseñamos" (Monge Pay, WeLink y Greenify, con las cifras de sus casos) y "Preguntas frecuentes". Sin CSS nuevo. El `ItemList` suma `areaServed` y el `@id` de la organización. No lleva `FAQPage` (ver decisión del 2026-11-13).
- **`/servicios/investigacion/`**: title "Consultoría UX: diagnóstico gratis de tu producto | Uxuaria", description nueva, nota del hero con el público (empresas y startups de fintech y SaaS de LATAM y habla hispana) y una pregunta nueva en el FAQ ("¿Trabajan con empresas de mi país?"). El H1 no cambia (decisión del 2026-11-05).
- **A CONFIRMAR**: duración del diagnóstico (ninguna página la indica), rango de precios del servicio completo, lista de países que se quieren nombrar en el sitio.

### A medir

Comparar en Search Console 28 días antes y después de publicar, con base del 7 sep al 7 dic: `/servicios/` (posición 37,5, 179 impresiones, 0 clics), `/servicios/investigacion/` (posición 18, 3 impresiones), y las consultas "consultoría ux" (posición 34,9, 70 impresiones) y "consultora ux" (posición 29,6, 75 impresiones).
