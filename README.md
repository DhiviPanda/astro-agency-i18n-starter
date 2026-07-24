# 🚀 Astro Agency i18n Starter

Template gratuito para agencias de marketing — Astro 7 + WordPress headless ready + i18n nativo (ES / EN / FR).

Diseño premium con tipografía Bebas Neue, fondo negro, acento amarillo neón y animaciones al scroll. Listo para producción, accesible (WCAG AA), optimizado para Core Web Vitals y con GA4 + Consent Mode v2 integrado.

Creado por [Cris Culebras](https://darumaproducciones.es) · [Daruma Producciones](https://darumaproducciones.es) · Licencia MIT

---

## ✨ Demo

🚧 Próximamente — URL de demo en vivo

![Agencia Pulso i18n Starter](./public/preview.png)

---

## 📋 Secciones incluidas

| Sección | Componente | Notas |
|---|---|---|
| Navegación | `Nav.astro` | Fija, language switcher integrado |
| Hero | `Hero.astro` | Tipografía gigante, outline text, animación scroll |
| Ticker | `Ticker.astro` | Banda de servicios infinita en amarillo neón |
| Métricas | `Metrics.astro` | Contadores animados on-scroll, card destacada |
| Servicios | `Services.astro` | Lista con hover, tags, flecha animada |
| Manifiesto | `Manifesto.astro` | Texto tipográfico de impacto |
| Contacto | `Contact.astro` | Email directo, fondo amarillo neón |
| Footer | `Footer.astro` | Minimalista, logo con acento |
| Cookies | `CookieBanner.astro` | Banner RGPD, GA4 Consent Mode v2, 3 idiomas |

---

## 🌍 i18n: 3 idiomas listos

| Ruta | Idioma |
|---|---|
| `/` | Español (por defecto, sin prefijo) |
| `/en/` | English |
| `/fr/` | Français |

- **hreflang automático** en todas las páginas
- **Language switcher** en la nav
- **Mock data en JSON** traducido por idioma
- **Banner de cookies** traducido en los 3 idiomas
- **Schema.org** con `availableLanguage` en los 3 idiomas

---

## 🚀 Inicio rápido

```bash
# 1. Clona el repositorio
git clone https://github.com/DhiviPanda/astro-agency-i18n-starter
cd astro-agency-i18n-starter

# 2. Instala dependencias
npm install

# 3. Copia el archivo de variables de entorno
cp .env.example .env

# 4. Inicia el servidor de desarrollo
npm run dev        # http://localhost:4321

# 5. Build de producción
npm run build
npm run preview
```

Sin WordPress, sin configuración extra. Funciona con los JSON de `/src/data/mock/` por defecto.

---

## 🎨 Design system

```css
/* Colores */
--color-bg:           #000000
--color-surface:      #0a0a0a
--color-accent:       #F5FF40   /* amarillo neón — cambia por tu color de marca */
--color-text:         #ffffff
--color-muted:        rgba(255,255,255,0.35)

/* Tipografía */
Bebas Neue  — display, titulares (local, sin Google Fonts)
DM Sans     — cuerpo de texto (local, sin Google Fonts)
```

Para cambiar el color de marca: busca `--color-accent` en `src/layouts/BaseLayout.astro`.

---

## ⚙️ Stack

- **Astro 7** — static output, cero JS por defecto
- **CSS vanilla** — variables en `BaseLayout.astro`, sin Tailwind
- **Bebas Neue + DM Sans** — fuentes locales (sin dependencias externas)
- **@astrojs/sitemap** — sitemap multilocale automático
- **Vanilla JS** — cursor custom, contadores, reveals

---

## 🔌 Modos de contenido

### Modo mock (por defecto)

```env
WP_MODE=false
```

El contenido se sirve desde `src/data/mock/es.json`, `en.json`, `fr.json`. Edita estos archivos para personalizar el starter.

### Modo WordPress + Polylang

```env
WP_MODE=true
WP_API_URL=https://cms.tudominio.com/wp-json/wp/v2
```

#### Configuración de WordPress

1. Instala [Polylang](https://polylang.pro/) (versión gratuita funciona)
2. Configura 3 idiomas: `es`, `en`, `fr`
3. Añade en `functions.php`:

```php
add_filter('rest_prepare_post', function($response, $post) {
    $response->data['translations'] = pll_get_post_translations($post->ID);
    return $response;
}, 10, 2);
```

4. Crea los CPTs `servicios` con CPT UI
5. Conecta ACF para los campos de la home

---

## 🔤 Fuentes locales

El starter usa **Bebas Neue** y **DM Sans** en local — 0 peticiones a Google Fonts, 0 render blocking.

Coloca los `.woff2` en `/public/fonts/`:

```
public/fonts/
├── BebasNeue-Regular.woff2
├── DMSans-Regular.woff2
├── DMSans-Italic.woff2
└── DMSans-Medium.woff2
```

Descarga gratuita en [Google Fonts](https://fonts.google.com) → convierte TTF a WOFF2 en [cloudconvert.com](https://cloudconvert.com/ttf-to-woff2).

---

## 📊 Analytics: GA4 + Consent Mode v2

### Activar GA4

```env
PUBLIC_GA_ID=G-TU_ID_REAL
```

Si la variable está vacía, no se carga ningún script de analytics.

### Cómo funciona

- Por defecto el consentimiento está **denegado** (`analytics_storage: 'denied'`)
- El banner aparece 1.2s después de la carga (no interfiere con LCP ni CLS)
- Si el usuario **acepta** → GA4 empieza a registrar
- Si el usuario **rechaza** → no se envía ningún dato
- La decisión se guarda en `localStorage`

### Alternativa sin cookies: Plausible

```html
<!-- En BaseLayout.astro, elimina CookieBanner y añade: -->
<script defer data-domain="tudominio.com" src="https://plausible.io/js/script.js"></script>
```

---

## 🌐 Deploy

### Netlify / Vercel (SSG, recomendado)

```
Build command:     npm run build
Publish directory: dist
```

### IONOS / Hosting compartido (FTP)

```bash
npm run build
# Sube el contenido de /dist a tu public_html via FTP
```

### Con SSR (middleware de detección de idioma activo)

Cambia en `astro.config.mjs`:

```js
output: 'server',
```

Y añade el adaptador correspondiente. Luego descomenta el código en `src/middleware/index.ts`.

---

## 📝 Checklist de personalización

### Marca

- [ ] `BaseLayout.astro` → cambia `--color-accent` por tu color corporativo
- [ ] `Nav.astro` → cambia `PULSO` por el nombre de tu agencia
- [ ] `public/favicon.svg` → sustituye por tu logo
- [ ] `BaseLayout.astro` → actualiza `title`, `description`, schema

### Contenido

- [ ] `src/data/mock/es.json` → textos en español
- [ ] `src/data/mock/en.json` → textos en inglés
- [ ] `src/data/mock/fr.json` → textos en francés
- [ ] Métricas reales (ROI, clientes, años...)
- [ ] Servicios reales con sus tags
- [ ] Email y teléfono reales

### SEO

- [ ] `astro.config.mjs` → actualiza `site` con tu dominio real
- [ ] `public/robots.txt` → actualiza la URL del sitemap
- [ ] `BaseLayout.astro` → schema: teléfono, dirección, redes sociales (`sameAs`)
- [ ] `public/og-default.svg` → sustituye por imagen 1200×630px real
- [ ] Añadir a Google Search Console y enviar sitemap

### Fuentes

- [ ] Descarga y coloca los 4 `.woff2` en `public/fonts/`

### Analytics

- [ ] `.env` → añade `PUBLIC_GA_ID=G-TU_ID`

### Seguridad

- [ ] Configurar cabeceras de seguridad en tu hosting (ver comentario en `BaseLayout.astro`)
- [ ] Netlify → `netlify.toml` con `[[headers]]`
- [ ] Vercel → `vercel.json` con `"headers"`
- [ ] Apache/IONOS → `.htaccess` con `Header set X-Frame-Options SAMEORIGIN`

### Social / Meta

- [ ] `BaseLayout.astro` → actualiza `og:site_name` con tu nombre real
- [ ] `BaseLayout.astro` → añade `twitter:site` con tu handle de X/Twitter
- [ ] `public/llms.txt` → actualiza con tu dominio y redes reales

---

## 🌍 Añadir un nuevo idioma

1. Añade el locale a `LOCALES` en `src/i18n/index.ts`
2. Crea `src/data/mock/[lang].json` con el mismo shape que `es.json`
3. Añade el idioma al objeto `locales` en `astro.config.mjs`
4. Astro genera las rutas automáticamente en el siguiente build

---

## 🔒 Seguridad

- `npm audit` → 0 vulnerabilidades
- Sin claves API expuestas en el código
- `.env` en `.gitignore`
- GA4 con Consent Mode v2 — no rastrea sin consentimiento explícito

---

## ♿ Accesibilidad

- WCAG AA en contraste de color
- `aria-label` en elementos de navegación
- `aria-hidden` en elementos decorativos
- `aria-current` en el language switcher
- `@media (prefers-reduced-motion)` respetado

---

## 📊 Performance (localhost)

| Métrica | Valor |
|---|---|
| First Contentful Paint | ~1.0s |
| LCP | ~1.4s |
| Total Blocking Time | ~90ms |
| CLS | 0 |
| Speed Index | ~1.0s |

En producción con CDN los valores mejoran significativamente.

---

## 🔍 SEO

### Schema.org JSON-LD incluido

| Schema | Dónde | Para qué |
|---|---|---|
| `MarketingAgency` | `BaseLayout.astro` | Entidad principal — nombre, dirección, teléfono, servicios |

### Personalizar el schema

En `BaseLayout.astro` busca el bloque `application/ld+json` y actualiza:

```js
"name": "Tu Agencia",
"email": "hola@tuagencia.com",
"telephone": "+34910000000",
"address": { "streetAddress": "Tu calle", "addressLocality": "Tu ciudad" },
"sameAs": ["https://linkedin.com/company/tu-agencia", "https://instagram.com/tu-agencia"],
```

### Validar el schema

- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema.org Validator](https://validator.schema.org/)

---

## 🗂️ Guía de placeholders

### 🔴 Imprescindible

| Qué | Dónde | Valor actual |
|---|---|---|
| Nombre agencia | `Nav.astro`, `Footer.astro`, JSONs | `Agencia Pulso` |
| Dominio | `astro.config.mjs` → `site` | `https://agenciapulso.com` |
| Email | JSONs mock + schema | `hola@agenciapulso.com` |
| Teléfono | `BaseLayout.astro` → schema | `+34910000000` |
| Fuentes | `public/fonts/` | ⚠️ No incluidas — descargar |

### 🟡 Importante (SEO y redes)

| Qué | Dónde | Notas |
|---|---|---|
| Color de marca | `BaseLayout.astro` → `--color-accent` | Actualmente `#F5FF40` |
| OG image | `public/og-default.svg` | Sustituir por PNG 1200×630px |
| Redes sociales | `BaseLayout.astro` → `sameAs` | Array vacío por defecto |
| Métricas | `src/data/mock/*.json` → `metrics` | ROI, clientes, años... |
| Servicios | `src/data/mock/*.json` → `services.list` | Nombres y tags reales |

### 🟢 Opcional

- [ ] Conectar WordPress + Polylang (`WP_MODE=true`)
- [ ] Activar middleware SSR para detección automática de idioma
- [ ] Añadir páginas internas: `/servicios/[slug]`, blog...
- [ ] OG images dinámicas con Satori (requiere SSR)
- [ ] Añadir idiomas adicionales (PT, DE, IT...)

---

## 🙋 Sobre la autora

Hecho con mucho ❤️ por **Cris Culebras Barreiro** — desarrolladora web freelance especializada en rendimiento web (WPO), SEO técnico y arquitectura moderna con Astro + WordPress headless.

Fundadora de [Daruma Producciones](https://darumaproducciones.es), estudio de desarrollo web en Madrid orientado a resultados: sitios rápidos, accesibles y bien posicionados.

**Especialidades:**
- Arquitectura JAMstack: Astro, WordPress headless, APIs REST
- Core Web Vitals y optimización de rendimiento (WPO)
- SEO técnico: Schema.org, indexación, auditorías técnicas
- i18n con Astro: multiidioma sin frameworks adicionales
- Licenciada en Bellas Artes — el diseño y el código van de la mano

**Proyectos destacados con este stack:**
- [FILMADRID Festival Internacional de Cine](https://filmadrid.com) — cliente desde 2017
- [La Parada del Bus](https://laparadadelbus.com) — portal de música indie, 54K impresiones en el primer mes
- [Ana Suela Fotografía](https://anasuela.com) — 93/100 PageSpeed, top 25 en Google en menos de 4 semanas

Este starter kit forma parte de una **serie de templates open source** para distintos sectores. El objetivo: que cualquier desarrolladora o desarrollador pueda arrancar un proyecto profesional sin perder días en configuración inicial.

📩 hola@darumaproducciones.es · 🌐 [darumaproducciones.es](https://darumaproducciones.es) · 💼 [LinkedIn](https://linkedin.com/in/cristina-culebras-barreiro) · 🐙 [GitHub](https://github.com/DhiviPanda)

¿Necesitas un template adaptado para tu sector o un sitio web a medida? [Hablamos](mailto:hola@darumaproducciones.es)

---

## 📦 Más starters de Culebra Lab

- [astro-medical-starter](https://github.com/DhiviPanda/astro-medical-starter) — Clínicas y centros médicos, Schema MedicalClinic avanzado
- [astro-wp-starter](https://github.com/DhiviPanda/astro-wp-starter) — Base WordPress headless + Astro

---

MIT License · [Culebra Lab](https://github.com/DhiviPanda)
