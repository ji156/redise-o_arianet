# Registro de cambios

El proyecto no usa versiones ni etiquetas: cada push a `main` se publica. Los
cambios se agrupan por fecha, a partir del historial de Git.

## 2026-12-19

### Cambiado
- Páginas de servicio: marco nuevo con migas, preguntas frecuentes (también
  en los datos estructurados), cierre y dos o tres servicios relacionados en
  lugar de la lista de los nueve. Cada servicio tiene su color de acento.
- «Agentes de IA y automatización» y «Diseño de páginas web» pasan a tener
  página propia, con piezas interactivas y negocios ficticios rotulados como
  «Ejemplo», en castellano, euskera e inglés.
- «Branding e identidad», «Tiendas online» y «Landing pages» estrenan también
  página propia: una marca que se arma pieza a pieza, un pedido seguido de
  principio a fin y una web a la que se le quita el ruido.
- «UX / UI de apps» y «Aplicaciones móviles» también: un mapa de pantallas
  que se ordena, un prototipo que se puede tocar y un comparador de antes y
  después; y un móvil en el que cae el icono y se abre la app, con las
  diferencias entre iOS y Android.
- «SEO y posicionamiento» y «Mantenimiento web» cierran la serie: una web
  pasada por un escáner para ver lo que lee Google, y un panel de estado con
  una copia de seguridad a la que volver. Con las nueve páginas hechas se
  retira la plantilla anterior de tres tarjetas.
- Títulos y descripciones de los nueve servicios, de ámbito nacional en los
  tres idiomas.

## 2026-12-17

### Cambiado
- En euskera se usa «IA» en lugar de «AA». La URL del servicio pasa de
  `/eu/zerbitzuak/aa-agenteak/` a `/eu/zerbitzuak/ia-agenteak/`.
- Rediseño completo en estilo oscuro: portada nueva en los tres idiomas con
  partículas, boceto de web en vivo, chat de agente y formulario conectado a
  la API. Cabecera y pie comunes en todas las páginas.
- Servicios, landings locales, formulario, páginas legales y 404 pasan al
  diseño nuevo.
- El formulario `/empezar` pregunta «¿Qué necesitas?» en lugar de ofrecer
  planes con precio.
- Tipografía única: Inter variable, auto-hospedada.
- Landing de San Sebastián reescrita, sin las menciones a no tener oficina.
- La portada presenta el boceto de web como una idea para inspirarse, no como
  algo generado: textos, botón y mensajes nuevos en los tres idiomas.
- Las seis tarjetas de sectores de la portada enlazan a su landing, solo en
  castellano.
- Descripciones de las tarjetas Tiendas e Industria de la portada, más
  prudentes, en los tres idiomas.

### Añadido
- Servicio «Agentes de IA y automatización».
- Landings por sector en `/sectores/`, solo en castellano y de ámbito
  nacional: restaurantes, clínicas, inmobiliarias, despachos, tiendas e
  industria. Cada una lleva seis bloques, preguntas frecuentes y datos
  estructurados, y entra en el sitemap.
- Demo interactiva en las landings por sector: un móvil con seis escenas que
  cambia según el bloque que se lee, con un negocio ficticio rotulado como
  «Ejemplo». Incluye un aviso bajo la cabecera y una nota que lo aclara.
- En la demo de industria, dos escenas propias: el parte de trabajo dictado
  por voz y el resumen semanal que se revisa antes de enviarlo.

### Corregido
- Titular de las landings por sector, más pequeño para que no se corte en
  pantallas estrechas.
- La carta de la demo de restaurantes deja de cambiar sola de idioma en cuanto
  se toca.
- Landing de restaurantes: intro más corta y sin promesas de resultados en
  los bloques.
- El mensaje del expediente en la demo de despachos concuerda con los
  documentos que faltan.
- En la demo de industria, el agente ya no da por hecho un pedido nuevo: lo
  pasa a una persona del equipo.
- La foto de la tienda de ejemplo va recortada para que no se lea un rótulo.
- Colores de las demos de clínicas, inmobiliarias e industria algo más
  oscuros, para que el texto cumpla el contraste AA.

### Eliminado
- Precios y «sin permanencia» de todo lo visible.
- Componentes de las secciones antiguas.
- Columna de zonas del pie.

## 2026-10-31

### Eliminado
- Sección de proyectos de la portada. Se conservan datos e imágenes.

## 2026-09-29

### Cambiado
- Términos y condiciones sustituidos por un texto nuevo y afinados en varias
  pasadas: permanencia, cambios, plazos, cancelación, reembolsos,
  subencargados y devolución de datos.
- Textos de las tarjetas de tarifas, con la alta gratuita destacada.

## 2026-07-29 y 2026-07-30

### Añadido
- Inglés en rutas propias `/en/` con `hreflang`.
- Euskera publicado en `/eu/`, con el material de traducción en
  `traducciones/`.
- Página 404 por idioma.

### Corregido
- Landmark `main` en la portada.
- Variantes del nombre y `sameAs` en los datos estructurados.

## 2026-07-24 a 2026-07-28

### Añadido
- Posicionamiento local: landings de Irún, Donostia-San Sebastián, Gipuzkoa y
  Hondarribia, títulos y descripciones por página, JSON-LD y sitemap generado
  en el build.
- Teléfono de contacto en los datos del negocio.
- Servicio de apps móviles.
- Favicon de 96 px y tamaño 48×48 en `favicon.ico`.

### Cambiado
- Los textos reflejan que el estudio trabaja en remoto y sin oficina; el pie y
  el JSON-LD publican el municipio y no la calle.

## 2026-07-13 a 2026-07-15

### Añadido
- Analítica con Umami y `security.txt`.
- Despliegue continuo con `deploy.sh` y GitHub Actions.
- Anti-spam con Cloudflare Turnstile en `/empezar`.
- Semavor en el portfolio.

### Cambiado
- Preparación para producción en `arianet.eu`: dominio y datos fiscales, sin
  pago por Stripe.

## 2026-07-04 y 2026-07-05

### Añadido
- Páginas de servicio y formulario de proyecto conectado a la API.
- Sección de trabajo con proyectos reales.
- Tarifa Premium y cuota de alta.
- Favicons, manifest y logo en las cabeceras.

### Corregido
- Datos personales del titular retirados de los textos legales.

## 2026-06-26

### Añadido
- Primera versión: landing de una página en castellano e inglés, páginas
  legales, aviso de cookies, `robots.txt` y sitemap.
