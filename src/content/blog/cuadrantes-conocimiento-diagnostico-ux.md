---
title: "Diagnóstico UX: los cuatro cuadrantes del conocimiento para saber qué investigar"
subtitle: "Ubica qué sabes y qué no sabes de tu producto para saber hacia dónde preguntar"
seoTitle: "Diagnóstico UX: 4 cuadrantes para saber qué investigar"
description: "Antes de una evaluación UX, define qué necesitas saber. En tiempos de IA, los cuatro cuadrantes te ayudan a elegir el research UX y dónde invertir."
category: "UX · DIAGNÓSTICO"
pubDate: 2026-11-27
readingTime: 7
cover:
  src: "/images/blog/cuadrantes-conocimiento-ux/og.png"
  width: 1200
  height: 630
  alt: "Los cuatro cuadrantes del conocimiento en UX para un diagnóstico UX"
ogImage: "/images/blog/cuadrantes-conocimiento-ux/og.png"
showCover: false
draft: false
---

Si estás construyendo una app con IA, o una herramienta para tu empresa, seguro te pasó esto: avanzas rápido, pero en algún momento no tienes claro qué revisar, qué mejorar primero ni dónde poner el presupuesto.

Con la IA es fácil conseguir respuestas. Lo difícil es saber qué preguntar. Muchas veces la pregunta que te haces vale más que cualquier respuesta que te pueda dar una IA.

Con un diagnóstico UX pasa lo mismo: empieza antes de abrir la app. Primero hay que saber qué pregunta quieres responder, porque de esa pregunta depende qué tipo de evaluación UX o de research UX te conviene hacer. Si la pregunta es difusa, la revisión también lo será: terminas con una lista larga de observaciones y sin saber por dónde empezar.

Para ordenar esa pregunta usamos en Uxuaria los cuatro cuadrantes del conocimiento en UX. Es una herramienta simple: separa lo que ya sabes de lo que todavía no sabes, y a cada cuadrante le corresponde una forma distinta de actuar.

Este artículo amplía una de las secciones de nuestra [guía completa para diagnosticar la experiencia de tus usuarios](/blog/guia-diagnostico-ux-app-lista-usuarios-reales).

## Por qué esta pregunta pesa más en tiempos de IA

Con inteligencia artificial hoy se puede investigar, prototipar y construir más rápido que hace pocos años. Por eso mismo, decidir dónde vamos a poner nuestros esfuerzos se volvió un factor clave: es lo que determina cómo vamos a usar la IA.

Antes de elegir una herramienta, conviene definir en qué elementos vamos a hacer foco. De ese foco depende cuáles son las herramientas más importantes para tu caso y dónde vas a poner el presupuesto. Los cuatro cuadrantes sirven para eso: te muestran qué parte del problema ya está resuelta, cuál necesita evidencia y cuál todavía no conoces.

Por eso, en cada cuadrante te dejamos un prompt de ejemplo. Todos parten de una pregunta concreta, porque una IA responde tan bien como le preguntas.

## De dónde vienen los cuadrantes

La distinción entre lo conocido y lo desconocido la popularizó Donald Rumsfeld en 2002. Existen versiones aplicadas a diseño y a requisitos de producto, como el [Knowns and Unknowns Framework del UX Strategy Kit de Merck](https://strategykit.liquid.emd.design/methods/knowns-and-unknowns-framework/). La Ventana de Johari (Luft e Ingham, 1955) es un antecedente parecido, aunque cruza lo que sabe una persona de sí misma con lo que saben los demás. La adaptación a diagnóstico UX es nuestra.

<figure class="article-figure"><img class="article-figure__img" src="/images/blog/auditoria-ux/cuadrantes-conocimiento-ux.svg" width="800" height="620" alt="Cuatro cuadrantes del conocimiento en UX: lo que sabemos que sabemos, lo que sabemos que desconocemos, lo que desconocemos que sabemos y lo que no sabemos que desconocemos, cada uno con su definición y un ejemplo" loading="lazy"></figure>

## Los cuatro cuadrantes, uno por uno

### Lo que sabemos que sabemos

Son hechos confirmados con datos o con investigación previa. Por ejemplo: el 60% de nuestros usuarios abandona el carrito en el paso de envío.

**Cómo se aborda:** es conocimiento que pasó de ser una hipótesis a tener un alto grado de confirmación. Lo que sigue es accionar con algún nivel de ejecución de diseño.

**Con apoyo de IA:** la IA puede acelerar esa ejecución, por ejemplo con prototipos para validar la solución antes de programarla o con variantes de diseño y de textos para probar. Las decisiones de dirección siguen siendo del equipo.

<div class="post-note" role="note">

> **Prompt de ejemplo:** Sabemos con datos que el 60% de nuestros usuarios abandona el carrito en el paso de envío. Propón tres variantes de diseño para ese paso que reduzcan la fricción. Para cada una, describe qué cambia en la pantalla, escribe los textos y explica qué hipótesis valida. No cambies el resto del checkout.

</div>

### Lo que sabemos que desconocemos

Son preguntas o hipótesis claras que todavía no investigamos. Aquí hay dos tipos de información que podemos desconocer: cuantitativa y cualitativa. La información cuantitativa nos dice qué sucedió, pero no cómo ni por qué. La información cualitativa nos entrega lo que hay detrás de ese dato cuantitativo.

Un ejemplo: el abandono en las visitas del sitio web aumentó un 30%. Eso es lo que sabemos. Lo que desconocemos es por qué aumentó.

**Cómo se aborda:** en este caso, la información cualitativa es la clave, y la estrategia indicada es un test con usuarios.

**Con apoyo de IA:** la IA puede ayudarte a cruzar y resumir los datos cuantitativos para decidir dónde mirar, y a transcribir, ordenar y etiquetar las sesiones del test. El test lo siguen haciendo personas reales, y la IA ayuda a ordenar lo que muestran.

<div class="post-note" role="note">

> **Prompt de ejemplo:** Te paso las transcripciones de cinco sesiones de test con usuarios en las que pedimos [describe la tarea]. El abandono de esa página aumentó un 30% y queremos entender por qué. Agrupa lo que dijeron e hicieron los participantes por tema, indica cuántos mencionaron cada uno y cita la frase textual que lo respalda. No agregues causas que no aparezcan en las transcripciones.

</div>

### Lo que desconocemos que sabemos

En organizaciones y equipos, el conocimiento puede estar distribuido de manera heterogénea. Eso hace que exista información que no tenemos mapeada ni organizada: algunos equipos trabajan con ciertas hipótesis, otros no están enterados, y se terminan haciendo desarrollos o diseños con hipótesis diferentes.

Y no solo pasa en diseño. Hay equipos que están más cerca del cliente, como ventas o atención al cliente. La información ya existe dentro de nuestra empresa, pero hay barreras para llegar a ella. Por ejemplo: el equipo de soporte sabe por qué llaman los clientes, pero esa información nunca llegó a quienes diseñan.

**Cómo se aborda:** lo mejor siempre es ir a lo personal. Acercarnos a las personas que están en contacto con los clientes y tratar de obtener esa información.

**Con apoyo de IA:** puedes usar IA para agrupar por tema los tickets de soporte, las notas de ventas o las transcripciones de llamadas, y llegar a esas conversaciones con preguntas más precisas. Igual conviene hablar con las personas, porque buena parte del contexto que tienen no está escrito en ningún lado.

<div class="post-note" role="note">

> **Prompt de ejemplo:** Te paso una exportación de los tickets de soporte de los últimos tres meses. Agrúpalos por motivo de contacto, ordénalos de más a menos frecuente y dame dos ejemplos textuales de cada grupo. Al final, sugiere cinco preguntas para conversar con el equipo de soporte sobre los grupos más frecuentes.

</div>

### Lo que no sabemos que desconocemos

Son los puntos ciegos totales: comportamientos ocultos, usos inesperados, barreras invisibles. Por ejemplo: descubrir que los usuarios comparten una misma cuenta entre toda su familia.

**Cómo se aborda:** con investigación exploratoria, es decir, entrevistas y observación. Es el cuadrante donde el research UX aporta lo que ninguna lista de chequeo puede anticipar.

**Con apoyo de IA:** la IA sirve para preparar las guías de entrevista y para sintetizar lo que salga de las entrevistas y la observación. El contacto con personas reales sigue siendo la fuente, porque un punto ciego aparece justamente donde nadie lo esperaba. Como decimos en [otro artículo](/blog/prompt-ear-no-es-disenar): escuchar primero, con personas. Sintetizar después, con IA.

<div class="post-note" role="note">

> **Prompt de ejemplo:** Vamos a entrevistar a [tipo de usuario] que usan nuestra app de [categoría]. Prepara una guía de entrevista de 45 minutos para entender cómo, cuándo y con quién usan la app en su día a día. Usa preguntas abiertas, evita las que sugieran una respuesta y no preguntes por funciones específicas del producto.

</div>

## Qué evaluación UX corresponde a cada cuadrante

<div class="post-table" role="region" aria-label="Tabla: qué evaluación UX corresponde a cada cuadrante" tabindex="0">

| Cuadrante | Qué tienes | Qué hacer | Con apoyo de IA |
| --- | --- | --- | --- |
| Lo que sabemos que sabemos | Un dato confirmado | Pasar a la ejecución de diseño | Prototipos y variantes para validar antes de programar |
| Lo que sabemos que desconocemos | Un dato cuantitativo sin su porqué | Test con usuarios para obtener información cualitativa | Cruzar datos y ordenar las sesiones del test |
| Lo que desconocemos que sabemos | Información dispersa en la empresa | Acercarte a quienes están en contacto con los clientes | Agrupar tickets, notas y llamadas por tema |
| Lo que no sabemos que desconocemos | Puntos ciegos | Investigación exploratoria: entrevistas y observación | Preparar entrevistas y sintetizar hallazgos |

</div>

## Preguntas para ubicar tu caso

- ¿Qué dato tengo hoy que pueda mostrar con una cifra? (primer cuadrante)
- ¿Qué sospecho, pero todavía no comprobé? ¿Dónde se pierde la gente? (segundo)
- ¿Quién en mi empresa conoce las quejas y los errores más frecuentes, y le llegó esa información a quien diseña? (tercero)
- ¿Quién usa de verdad mi producto, cómo y en qué situaciones? ¿Habrá usos que ni imagino? (cuarto)

## El siguiente paso: del cuadrante al flujo

Cuando sepas en qué cuadrante está tu duda, define el flujo a revisar (por ejemplo, el registro de un cliente nuevo), su objetivo y el tipo de usuario. Con eso ya puedes elegir el método: una evaluación con expertos, un test con usuarios o una revisión de accesibilidad. En la guía explicamos [los tres métodos del triángulo técnico](/blog/guia-diagnostico-ux-app-lista-usuarios-reales#el-tri%C3%A1ngulo-t%C3%A9cnico-tres-m%C3%A9todos-que-se-complementan) y cuándo conviene cada uno, y hay [checklists para revisar tu app antes de probarla con usuarios reales](/blog/guia-diagnostico-ux-app-lista-usuarios-reales#checklist-errores-comunes-antes-de-probar-con-usuarios-reales).

<aside class="article-callout" aria-label="Diagnóstico UX gratis"><span class="badge">Diagnóstico UX gratis</span><p class="article-callout__title">¿No sabes en qué cuadrante está tu problema?</p><p class="article-callout__text">Revisamos tu app o web y te decimos qué investigar y qué corregir primero. Sin costo y sin compromiso.</p><a class="article-callout__link" href="/diagnostico/?cta=blog_cuadrantes_callout" data-track="blog_cuadrantes_callout_diagnostico">Pide tu diagnóstico UX gratis <img src="/images/home/arrow-up-right.svg" width="20" height="20" alt=""></a><p class="article-callout__text">¿Lo quieres hacer tú con tu equipo? <a href="/mutisux/" data-track="blog_cuadrantes_callout_mutisux">Haz tu evaluación heurística con Mutis UX</a>.</p></aside>

### Fuentes

- [Guía completa para diagnosticar la experiencia de tus usuarios en tu app o web, Uxuaria](/blog/guia-diagnostico-ux-app-lista-usuarios-reales)
- [Knowns and Unknowns Framework, Merck UX Strategy Kit](https://strategykit.liquid.emd.design/methods/knowns-and-unknowns-framework/)
