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
| `assets/` | Logo e íconos de la app (provisionales) |

## Pendiente

- Aplicar la identidad visual definitiva (logo, colores, tipografías) en `assets/` y `:root`.
- Sustituir las fotos enlazadas desde Instagram por archivos propios en `assets/img/` (los enlaces de Instagram caducan).
- Confirmar precios y especificaciones con el cliente.

## Ver en local

Abre `index.html` con cualquier servidor estático, por ejemplo:

```
npx serve .
```
