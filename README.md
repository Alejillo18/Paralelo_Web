# Paralelo Estudio Creativo — Landing (MVP)

Landing de una sola página hecha con **Astro** + **GSAP (ScrollTrigger)** + **Lenis**.
Contenido, paleta y tipografías salen del manual de marca.

## Comandos

```bash
npm install        # una sola vez
npm run dev        # desarrollo en http://localhost:4321
npm run build      # genera la carpeta dist/ (sitio estático)
npm run preview    # prueba local del build
```

Requiere Node 20 o superior.

## Qué editar

| Qué | Dónde |
| --- | --- |
| WhatsApp, Instagram, LinkedIn, clientes, textos SEO, zonas | `src/config/site.ts` |
| Secciones y textos | `src/pages/index.astro` |
| Colores, tipografías y estilos | `src/styles/global.css` (variables al inicio) |
| Animaciones de scroll | `src/scripts/motion.ts` |
| Fotos | `src/assets/` (Astro las convierte a WebP y las redimensiona) |

## Cuando se defina el dominio

Compilar con la URL real para activar canonical, Open Graph absoluto y sitemap:

```bash
SITE_URL=https://tu-dominio.com npm run build
```

## Pendiente (no incluido en este MVP)

- Logo en 3D en el hero (Three.js, carga diferida y fallback en móvil).
- Canales de contacto reales (hoy se muestra "Muy pronto").
- Reels de video y casos por rubro.
- Confirmar tipografía oficial (el manual declara Josefin Sans / Tenor Sans / Raleway).
- Confirmar permiso de los clientes para publicar las fotos de la galería.

## Publicar en GitHub Pages (versión de prueba)

1. Crear un repositorio en GitHub y subir esta carpeta a la rama `main`.
2. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
3. Cada `push` a `main` ejecuta `.github/workflows/deploy.yml` y publica en
   `https://<usuario>.github.io/<repositorio>/`.

Notas:
- La versión de prueba lleva `noindex` (Google no la indexa) gracias a `PUBLIC_NOINDEX` en el workflow.
  Al pasar al dominio definitivo, quitar esa variable.
- Si el repositorio se llama `<usuario>.github.io`, cambiar `BASE_PATH` a `/` en el workflow.
- En el plan gratuito, GitHub Pages requiere repositorio público.
