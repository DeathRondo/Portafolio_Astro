# Portafolio de Edgardo

Sitio personal hecho con [Astro](https://astro.build), basado en la dirección de diseño **Terminal** (oscura).
Bilingüe (español / inglés), sin frameworks de interfaz y con muy poco JavaScript.

## Páginas

| Español | Inglés | Contenido |
| --- | --- | --- |
| `/` | `/en/` | Presentación y proyectos destacados |
| `/proyectos/` | `/en/projects/` | Todos los proyectos, con filtro por tecnología |
| `/proyectos/<slug>/` | `/en/projects/<slug>/` | Ficha de cada proyecto: rol por capa, stack, enlaces y detalle |
| `/sobre-mi/` | `/en/about/` | Biografía y stack |
| `/contacto/` | `/en/contact/` | Formulario de contacto (Formspree) |

## Trabajar en local

Requiere Node 22.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera el sitio en dist/
npm run preview   # sirve dist/ para revisarlo
npm run check     # revisa tipos y errores
```

## Qué editar

| Quiero cambiar… | Archivo |
| --- | --- |
| Links de GitHub / LinkedIn, CV | `src/config.ts` |
| Proyectos (agregar, capturas, links) | `src/content/projects/es/*.md` y `src/content/projects/en/*.md` |
| Textos en español e inglés | `src/i18n/ui.ts` |
| Stack de "Sobre mí" | `src/data/stack.ts` |
| Colores y tipografías | `src/styles/global.css` |

- **Proyectos:** cada uno es un archivo Markdown con sus datos arriba (título, resumen, stack, rol por capa,
  `repo`, `demo`, `status`, `order`) y el detalle debajo. La versión en inglés va en `en/` con el mismo nombre de archivo.
- **Capturas de proyectos:** guarda la imagen 16:9 junto al Markdown (por ejemplo `es/delivery.png`) y agrega
  `cover: "./delivery.png"`. Astro la optimiza sola. Sin imagen se muestra la ventana de terminal.
- **"Sobre mí":** reemplaza `aboutPlaceholder` en `src/i18n/ui.ts` con tu experiencia (en los dos idiomas).
- **CV:** copia el PDF a `public/` y pon su ruta en `cv` dentro de `src/config.ts`.

## Formulario de contacto

1. Crea un formulario gratis en [formspree.io](https://formspree.io) y copia su ID (lo que va después de `/f/`).
2. En local: crea `.env` con `PUBLIC_FORMSPREE_ID=tu_id` (ver `.env.example`).
3. En GitHub: Settings → Secrets and variables → Actions → pestaña **Variables** → `PUBLIC_FORMSPREE_ID`.

Mientras no esté configurado, el formulario valida los campos pero muestra el mensaje de error al enviar.
El formulario incluye un campo trampa (`_gotcha`) para frenar bots.

## Publicar en GitHub Pages

1. Sube el repositorio a GitHub (rama `main`).
2. Settings → Pages → Source: **GitHub Actions**.
3. Cada push a `main` publica el sitio con `.github/workflows/deploy.yml`.

Si el repo se llama `usuario.github.io` el sitio queda en la raíz; si no, en `usuario.github.io/nombre-del-repo`.
Para usar un dominio propio, configúralo en Settings → Pages y cambia `SITE_URL` / `BASE_PATH` en el workflow.
