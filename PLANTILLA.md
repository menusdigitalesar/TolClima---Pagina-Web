# 🍕 PLANTILLA — Cómo crear la web de un cliente nuevo

Esta carpeta es una plantilla lista para vender. Para cada cliente nuevo:

## Paso 1 — Cloná la carpeta

Copiá `proyecto.elangel` completa y renombrala, ej: `proyecto.donmario`.

## Paso 2 — Editá `js/config.js` (2 minutos)

Todos los datos del negocio están ahí. Cambiá:

| Campo | Qué es |
|---|---|
| `nombre` | Nombre del negocio |
| `brandHtml` | Logo de texto. La palabra entre `<em>` sale dorada e itálica |
| `tema` | Paleta de color: `"fuego"`, `"rosso"`, `"verde"` o `"noche"` |
| `telefonoDisplay` | Teléfono como se ve: `011 1234-5678` |
| `telefonoE164` | Teléfono para llamar: `+541112345678` |
| `whatsapp` | Solo números con código de país: `5491112345678` |
| `direccion` / `localidad` | Dirección del local |
| `mapsQuery` | Texto de búsqueda en Google Maps |
| `instagram` / `facebook` | URLs de las redes |
| `titulo` | Título SEO de la pestaña |

Al guardar, **teléfonos, WhatsApp, mapa, redes, logo y colores se actualizan solos** en toda la página.

## Paso 3 — Temas de color (demo para el cliente)

Cambiá `tema` en config.js y recargá:

- `"fuego"` → naranja/dorado (pizzería, parrilla, comida)
- `"rosso"` → rojo italiano (trattoria, pastas)
- `"verde"` → verde (saludable, vegano, café)
- `"noche"` → azul eléctrico (bar, delivery nocturno, tech)

Para agregar más paletas: copiá un bloque `[data-theme="..."]` al final de `css/styles.css` y cambiá los colores.

## Paso 4 — Contenido que se edita en `index.html`

Buscá estas secciones (están comentadas con `<!-- ===== X ===== -->`):

- **HERO**: título principal y subtítulo
- **HISTORIA**: texto "sobre nosotros" + lista de features
- **CARTA**: los 6 productos (nombre + descripción)
- **OPINIONES**: rating, cantidad de reseñas y 3 citas
- **GALERIA**: 6 fotos
- **FAQ**: 4 preguntas frecuentes
- Horario en sección UBICACION

## Paso 5 — Fotos reales

Los placeholders son los `<div class="photo-ph">emoji<small>texto</small></div>`.
Reemplazá cada uno por: `<img src="img/foto1.jpg" alt="descripción" style="width:100%;height:100%;object-fit:cover">`
(creá una carpeta `img/` con las fotos del cliente).

## Paso 6 — Publicar

1. **Gratis y rápido**: arrastrá la carpeta a https://app.netlify.com/drop
2. **Con dominio propio**: compralo en Netlify/Cloudflare y conectalo (el cliente paga ~USD 10/año)
3. Alternativas: Vercel, GitHub Pages, Cloudflare Pages — todas gratis para sitios estáticos

## Checklist de entrega

- [ ] config.js con datos reales del cliente
- [ ] Tema de color elegido por el cliente
- [ ] Textos de hero, historia, carta y FAQ adaptados
- [ ] Fotos reales (mínimo: hero/historia y galería)
- [ ] Links de Instagram/Facebook verificados
- [ ] Probar botón de llamada y WhatsApp desde un celular
- [ ] Mapa apunta al local correcto
- [ ] Publicado y probado en celular + computadora

## Qué incluye la plantilla (argumentos de venta)

- Diseño premium dark con 4 temas de color
- 10+ animaciones profesionales (partículas, spotlight, tilt 3D, contadores, shimmer)
- Botón de WhatsApp y llamada directa
- Mapa de Google integrado
- SEO completo: meta tags + datos estructurados (aparece mejor en Google)
- 100% responsive (celular, tablet, desktop)
- Carga instantánea: sin frameworks, sin dependencias, archivos estáticos
- Hosting gratis de por vida (Netlify/Vercel)
