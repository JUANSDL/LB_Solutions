# LB Solutions — Web App

Catálogo e información de **LB Solutions | Iluminación y paisajismo** (Monterrey).
Sitio estático (HTML + CSS + JS, sin build) publicado en GitHub Pages.

## Estructura

| Archivo | Qué contiene |
|---|---|
| `index.html` | Estructura de la página |
| `css/styles.css` | Estilos según la Guía de Identidad Visual 2026: paleta oficial (Dorado, Perla, Verdes), Outfit + DM Sans y los arcos del lenguaje gráfico, todo en `:root` |
| `js/data.js` | **Todo el contenido**: productos, precios, fotos, servicios, proyectos, FAQ y contacto |
| `js/app.js` | Lógica: filtros del catálogo, ficha de producto, calculadora y enlaces a WhatsApp |
| `assets/brand/` | Logo de la guía de marca en PNG transparente: `logo-horizontal` (para fondo oscuro), `logo-horizontal-claro` (para fondo claro), `simbolo` y `favicon-64`. Íconos de la app en `assets/icon-192/512.png` |
| `assets/img/` | Fotos de productos y proyectos, y las 3 escenas de la sección "Cómo funciona" (`escena-dia`, `escena-atardecer`, `escena-noche`, 1920×1080 WebP) |
| `fuentes/` | Originales de alta resolución generados con IA. No se suben a GitHub (están en `.gitignore`) |

## Pendiente

- Identidad visual aplicada. El logo se extrajo del PDF de la guía; pedir el archivo vectorial (SVG/AI) para máxima nitidez.
- Las fotos de `assets/img/` vienen de las publicaciones de Instagram (640 px). Reemplazar por fotos originales en mayor resolución cuando el cliente las envíe.
- Confirmar precios y especificaciones con el cliente.

## Ver en local

Abre `index.html` con cualquier servidor estático, por ejemplo:

```
npx serve .
```
