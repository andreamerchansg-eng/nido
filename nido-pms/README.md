# Nido PMS — sitio y recursos visuales

Proyecto independiente para la web de Nido PMS (software de gestión hotelera para hoteles y apartamentos turísticos en Colombia). No depende de ningún otro proyecto de Blureffect.

## Contenido

| Carpeta | Qué hay |
|---|---|
| `landing/` | Landing page. `index.html` es la entrada; `recorrido.html` es el recorrido interactivo del producto que la landing muestra en "Cómo funciona"; `assets/` tiene el visual de portada en WebP. |
| `product-ui/src/` | Fuente de las pantallas del producto reconstruidas a partir de la app real (Registros, Folio, Check-in): `nido-ui.css` y `nido-ui.js`, más `showcase.html` (recorrido) y `hero.html` (visual de portada). |
| `product-ui/build.py` | Genera `landing/recorrido.html`, `landing/app-demo.html` y `hero-visual/nido-hero.html` a partir de `product-ui/src/`, y copia el sistema de diseño a `landing/ds/`. |
| `design-system/` | Sistema de diseño de Nido con la estructura de Atlassian (ADS): `tokens.css` (tokens semánticos), `components.css` (componentes reutilizables) y `README.md` con las reglas. |
| `hero-visual/` | Visual de portada exportado a 2x (escritorio, escritorio sin fondo, móvil, móvil sin fondo) y su fuente editable `nido-hero.html`. |

## Cómo verlo

No necesita instalación ni dependencias: son páginas HTML estáticas.

```bash
cd landing
python3 -m http.server 8080
# abre http://localhost:8080
```

`recorrido.html` también se puede abrir solo (sin `#embed`) como página completa.

## Cómo editar

1. Cambia las pantallas en `product-ui/src/` (`nido-ui.css`, `nido-ui.js`, `showcase.html`, `hero.html`).
2. Ejecuta `python3 product-ui/build.py` desde la raíz del proyecto.
3. Para volver a exportar las imágenes del visual de portada, abre `hero-visual/nido-hero.html?v=d` (escritorio) o `?v=m` (móvil); `&bg=0` lo deja sin fondo.

## Notas

- Colores del sitio: azul #1E40AF y tipografía Poppins. Las pantallas del producto usan los colores reales de la app (índigo #5563E6) y la tipografía Inter.
- Los nombres, montos y datos de las pantallas son de ejemplo (entorno de demostración "Hotel Casa Demo").
- El diseño de alta fidelidad está en Figma, página "Etapa 3 — Alta fidelidad v3 (azul)".

## Publicación (Vercel)

- Sitio: https://nido-pms-nine.vercel.app
- Proyecto de Vercel: `nido-pms` (cuenta personal sbarcenascode, separado de Handsdown).
- Se publica desde el repositorio de GitHub `andreamerchansg-eng/nido`, rama `main`, carpeta `nido-pms/landing`. Es un sitio estático: sin instalación ni comando de build.
