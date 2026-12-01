# Portafolio · Roberth Torres

Portafolio personal de **Roberth Torres Solano**, desarrollador backend (PHP / Laravel / MySQL) en Lima, Perú.

- Sitio: <https://portfoliorepo.tsroberth64.workers.dev>
- También en GitHub Pages: <https://robert64tbs.github.io/PortfolioRepo/>
- Idiomas: español (`/`), inglés (`/en/`) y portugués (`/pt/`)

## Tecnologías

- [Astro](https://astro.build) 7: sitio estático, una página por idioma con su propia URL.
- TypeScript para los datos y el script del cliente.
- CSS propio (`src/styles/global.css`), fuente Poppins autoalojada con `@fontsource/poppins`.
- Imágenes optimizadas a WebP con `astro:assets`.
- Formulario de contacto con [Formspree](https://formspree.io).

## Desarrollo

Requiere Node 22 o superior.

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/
npm run check    # verificación de tipos
```

## Estructura

```
src/
  data/        Contenido: proyectos, experiencia, educación, testimonios y perfil (una sola fuente, textos en es/en/pt)
  i18n/        Textos de la interfaz y utilidades de idioma
  components/  Sidebar, Navbar, About, Resume, Portfolio, Contact, Modal
  layouts/     BaseLayout (metaetiquetas, Open Graph, hreflang)
  pages/       index (es), en/, pt/ y 404
  scripts/     Interactividad: secciones, filtros, modal, formulario
  styles/      global.css
  assets/      Imágenes (se optimizan al compilar)
public/        CV en PDF y favicons
```

Para agregar o editar un proyecto, una experiencia o un testimonio, se modifica el archivo correspondiente en `src/data/`; cada texto lleva sus tres idiomas (`{ es, en, pt }`).

## Despliegue

- **Cloudflare Workers** (sitio principal): `wrangler.jsonc` publica `dist/`. En el panel de Cloudflare el comando de build debe ser `npm run build`.
- **GitHub Pages**: el workflow `.github/workflows/deploy-pages.yml` compila con `BASE_PATH=/PortfolioRepo` en cada push a `main`. En *Settings → Pages* la fuente debe ser **GitHub Actions**.
