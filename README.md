# LB Solutions — Web App

Catálogo e información de **LB Solutions | Iluminación y paisajismo** (Monterrey).
Sitio estático (HTML + CSS + JS, sin build) publicado en GitHub Pages.

## Estructura

| Archivo | Qué contiene |
|---|---|
| `index.html` | Estructura de la página |
| `css/styles.css` | Estilos. Los colores y tipografías de la marca están en `:root` al inicio |
| `js/data.js` | **Todo el contenido**: productos, precios, fotos, servicios, proyectos, FAQ y contacto |
| `js/app.js` | Lógica: filtros del catálogo, ficha de producto, calculadora y enlaces a WhatsApp |
| `assets/brand/` | Logo oficial (`logo-original.jpg`) y versiones limpias en PNG (`logo-512`, `logo-mark-512` sin fondo, `logo-64` favicon) |
| `assets/img/` | Fotos de productos y proyectos, y las 3 escenas de la sección "Cómo funciona" (`escena-dia`, `escena-atardecer`, `escena-noche`, 1920×1080 WebP) |
| `fuentes/` | Originales de alta resolución generados con IA. No se suben a GitHub (están en `.gitignore`) |

## Pendiente

- Logo aplicado. Pendiente: resto de la identidad (paleta completa y tipografías) en `:root` de `css/styles.css`. Pedir el logo en vector (SVG/AI/PDF) para máxima nitidez.
- Las fotos de `assets/img/` vienen de las publicaciones de Instagram (640 px). Reemplazar por fotos originales en mayor resolución cuando el cliente las envíe.
- Confirmar precios y especificaciones con el cliente.

## Ver en local

Abre `index.html` con cualquier servidor estático, por ejemplo:

```
npx serve .
```
