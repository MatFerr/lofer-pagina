# Lofer Repuestos

Sitio web de venta de repuestos para camiones, desplegado en **Cloudflare Workers** con assets estáticos.

**Sitio en producción:** https://lofer-repuestos.matias06ferreyra.workers.dev

---

## Qué incluye

- **Home** con hero, rubros, catálogo, marcas, sección "Nosotros", CTA y formulario de contacto.
- **Catálogo de 12 productos** con código único (`LFR-0001` … `LFR-0012`), imagen, precio y botón de consulta por WhatsApp.
- **Filtros** por marca y por categoría, combinables entre sí.
- **Buscador** por código, nombre, marca o número de parte.
- **Búsqueda por voz** (Web Speech API, español `es-AR`) como complemento del buscador de texto.
- **Detección automática** de marca y categoría en la frase: "pastillas Scania" activa los chips correspondientes.
- **Ficha individual** por producto en `/producto?codigo=LFR-0001`.
- **Paleta** amarillo `#ffd400`, negro y blanco.
- Diseño responsive (móvil, tablet, escritorio).

---

## Estructura

```
.
├── index.html          # Home + catálogo
├── producto.html       # Ficha de producto (datos embebidos)
├── styles.css          # Todos los estilos
├── app.js              # Filtros, buscador, voz y formulario
├── 404.html            # Página de error
├── favicon.svg
├── worker.js           # Worker que sirve los assets
├── wrangler.toml       # Configuración de despliegue
├── .assetsignore       # Archivos que no se publican
└── assets/             # Ilustraciones SVG de los productos
```

---

## Desarrollo local

Requiere Node.js 18 o superior.

```bash
npm install -g wrangler
wrangler dev
```

Abre `http://localhost:8787`.

---

## Despliegue

```bash
wrangler login
wrangler deploy
```

El `wrangler.toml` ya tiene el nombre del Worker (`lofer-repuestos`) y la configuración de assets.

---

## Cómo agregar un producto

1. En `index.html`, dentro de `<div class="grid grid-4">`, copiá un bloque `<article class="product">` y cambiá:
   - `data-code` → el código nuevo (ej. `LFR-0013`)
   - `data-brand` → `mercedes-benz`, `scania`, `volvo`, `iveco`, `man`, `daf`, `volkswagen` o `universal`
   - `data-category` → `motor`, `frenos`, `suspension`, `transmision`, `filtros`, `electrico` o `carroceria`
   - imagen, nombre, descripción, precio y el link de WhatsApp
2. En `producto.html`, agregá el objeto correspondiente al array `window.PRODUCTOS` con los campos:
   `c` (código), `n` (nombre), `b` (marca), `cat` (categoría), `p` (precio), `r` (referencia),
   `i` (imagen), `bd` (etiqueta), `ba` (1 si es "Alternativo"), `d` (descripción),
   `s` (especificaciones) y `k` (compatibilidad).
3. Actualizá el contador inicial `<span id="filterCount">` si cambia el total.

---

## Datos de ejemplo

Los datos del negocio (nombre, teléfono, email, dirección, precios y productos) son de ejemplo.
Antes de publicar en producción hay que reemplazarlos por los reales.

El número de WhatsApp aparece como `5491155555555` en `index.html` y `producto.html`.

##Como subir cambios
Cada vez que modifiques un archivo:
`git status
git add .
git commit -m "Descripción del cambio"
git push`

---

**Qué agregué respecto del anterior:**

| Sección | Para qué sirve |
|---|---|
| **Requisitos** | Qué instalar antes de empezar, con comandos de verificación |
| **Cómo volver a subir el repositorio** | Los 6 pasos completos: clonar → verificar → instalar Wrangler → login → deploy → verificar |
| **Cómo subir cambios** | El ciclo `add` / `commit` / `push` y cómo generar el token |
| **Cómo restaurar si algo se rompe** | Rollback desde el dashboard (sin terminal) o desde Git |
| **Advertencias** | Que cada deploy reemplaza todo el paquete, no subir tokens, datos de ejemplo |

La advertencia sobre el deploy completo es importante: es exactamente lo que nos causó los problemas de las últimas horas.

## Requisitos

- **Git** 2.30 o superior — [git-scm.com/downloads](https://git-scm.com/downloads)
- **Node.js** 18 o superior — [nodejs.org](https://nodejs.org)
- **Wrangler** (CLI de Cloudflare) — se instala con `npm install -g wrangler`
- Una cuenta de **Cloudflare** con acceso al Worker `lofer-repuestos`
- Una cuenta de **GitHub**

Verificar que estén instalados:

```bash
git --version
node --version
wrangler --version


