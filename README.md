# LB Solutions — Web App

Catálogo e información de **LB Solutions | Iluminación y paisajismo** (Monterrey).
Sitio estático (HTML + CSS + JS, sin build) publicado en GitHub Pages.

## Estructura

| Archivo | Qué contiene |
|---|---|
| `index.html` | Estructura de la página |
| `css/styles.css` | Estilos según la Guía de Identidad Visual 2026: paleta oficial (Dorado, Perla, Verdes), Outfit + DM Sans y los arcos del lenguaje gráfico, todo en `:root` |
| `js/data.js` | **Todo el contenido**: productos, precios, fotos, servicios, proyectos, FAQ y contacto. El catálogo de aquí es la base; los cambios hechos en el panel (Ajustes → Catálogo) se aplican encima |
| `js/app.js` | Lógica: filtros del catálogo, ficha de producto, calculadora y enlaces a WhatsApp |
| `assets/brand/` | Logo de la guía de marca en PNG transparente: `logo-horizontal` (para fondo oscuro), `logo-horizontal-claro` (para fondo claro), `simbolo` y `favicon-64`. Íconos de la app en `assets/icon-192/512.png` |
| `assets/img/` | Fotos de productos y proyectos, y las 3 escenas de la sección "Cómo funciona" (`escena-dia`, `escena-atardecer`, `escena-noche`, 1920×1080 WebP) |
| `admin/` | **Centro de control** (cotizaciones, pedidos, clientes y PDF). Ver sección abajo |
| `supabase/schema.sql` | Tablas y seguridad de la base de datos del centro de control |
| `fuentes/` | Originales de alta resolución generados con IA. No se suben a GitHub (están en `.gitignore`) |

## Centro de control (admin/)

Panel privado en `/admin/` para crear cotizaciones y pedidos, llevar clientes y descargar los PDF con la identidad de la marca (`admin/documento.html`, se guarda con *Imprimir → Guardar como PDF*).

En **Ajustes → Catálogo** el cliente cambia precio, nombre, descripción, dato destacado, etiqueta, especificaciones y foto de cada producto, oculta productos o agrega nuevos. Se guarda en la tabla `productos` (lectura pública) y las fotos en el bucket `catalogo` de Supabase Storage; el sitio los lee al cargar. *Restaurar original* vuelve a lo que dice `js/data.js`.

Mientras `admin/config.js` esté vacío funciona en **modo demostración** (datos solo en el navegador). Para conectarlo a Supabase:

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. En **SQL Editor** pega y ejecuta `supabase/schema.sql`.
3. En **Authentication → Sign In / Providers** desactiva *Allow new users to sign up* (nadie más puede registrarse).
4. En **Authentication → Users → Add user** crea el usuario del cliente (correo y contraseña).
5. En SQL Editor dale acceso (cambia el correo):
   ```sql
   insert into public.administradores (user_id, nombre)
   select id, 'Administrador' from auth.users where email = 'correo@del-cliente.com';
   ```
6. En **Authentication → URL Configuration** pon como *Site URL* `https://juansdl.github.io/LB_Solutions/admin/` (para el correo de "olvidé mi contraseña").
7. Copia *Project URL* y la clave *anon / publishable* de **Project Settings → API** en `admin/config.js` y súbelo.

La clave anon es pública por diseño: los datos los protege la seguridad por filas (RLS) del esquema, que solo deja leer y escribir a usuarios de la tabla `administradores` (la única tabla que cualquiera puede leer es `productos`, porque es el catálogo público). Los datos bancarios se capturan en **Ajustes** del panel y viven en la base de datos, no en el código.

## Pendiente

- Identidad visual aplicada. El logo se extrajo del PDF de la guía; pedir el archivo vectorial (SVG/AI) para máxima nitidez.
- Las fotos de `assets/img/` vienen de las publicaciones de Instagram (640 px). Reemplazar por fotos originales en mayor resolución cuando el cliente las envíe.
- Confirmar con el cliente la cobertura en m² de los reflectores TITAN (se usa en la calculadora) y si los precios del catálogo incluyen IVA.
- Conectar Supabase (pasos arriba).

## Ver en local

Abre `index.html` con cualquier servidor estático, por ejemplo:

```
npx serve .
```
