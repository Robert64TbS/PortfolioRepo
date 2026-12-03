# CLAUDE.md

Contexto para Claude Code al trabajar en este repositorio.

## El autor

- Roberth Torres Solano, desarrollador de software de Lima, Perú.
- Perfil principalmente **backend**: PHP (puro y Laravel), MySQL; también JavaScript, React, Java y Python.
- Formación: técnico titulado de SENATI (2020–2023); estudia Ingeniería de Software en la UTP desde 2024.
- Trabajo actual (desde ago 2025): Programador en el Programa Nacional "A Comer Pescado" (sistema PNACP en PHP puro + MySQL, +20 usuarios en las 26 regiones del Perú; corrigió errores de datos y de flujo y desarrolla mejoras).
- Experiencia previa: Byma-ve Innovation (backend de Bytransload, AWS S3, Google Drive API; trabajos remotos en paralelo dic 2023–nov 2024 y jun–dic 2025), Evolución Perú, TRANSCORP Industrial (módulo SIRE SUNAT, ERP POINTER), PROEMCO (freelance, sistema de compras).
- Emprendimiento propio: **InsCode** (inscode.pe), fundador y desarrollador desde nov 2026; primer cliente InkaToys. Proyectos públicos en el portafolio: Teniente Peseta y JDS Power Oil.
- Gestión de Transporte (hecho en Byma-ve): en producción desde 2025, +10 usuarios, automatiza el seguimiento de paquetes. Código privado del cliente: nunca enlazarlo.
- Se comunica en **español**; responder en español.

## Qué es este proyecto

Portafolio personal hecho con **Astro 7** (sitio estático). Migrado desde HTML/CSS/JS plano en diciembre de 2026.

```
src/data/        Fuente única del contenido (proyectos, experiencia, educación, testimonios, perfil, skills)
src/i18n/ui.ts   Textos de la interfaz por idioma + tipos Lang / Localized
src/i18n/utils   homeUrl(lang), withBase(path), alternateUrls()
src/components/  HomePage (compone todo), Sidebar, Navbar, About, Resume, Portfolio, Contact, Modal
src/layouts/     BaseLayout: <head>, metaetiquetas, Open Graph, hreflang, canonical
src/pages/       index.astro (es), en/index.astro, pt/index.astro, 404.astro
src/scripts/     main.ts: pestañas por #hash, filtros, modal, formulario Formspree, favicon al ocultar pestaña
src/styles/      global.css (heredado del sitio anterior + ajustes al final del archivo)
public/          CV (docs/Curriculum_Vitae.pdf) y favicons
```

Comandos: `npm run dev`, `npm run build`, `npm run preview`, `npm run check`.

## Cómo funciona

- **Idiomas**: routing i18n de Astro, `es` por defecto sin prefijo (`/`), `en` en `/en/`, `pt` en `/pt/`. El selector son enlaces ES/EN/PT (no un `<select>`), y conservan el `#hash` de la sección abierta.
- **Contenido**: cada texto traducible es `Localized` (`{ es, en, pt }`); se lee con `pick(valor, lang)`. Los campos comunes (tecnologías, imagen, categoría) se escriben una sola vez. Al agregar contenido, completar **los tres idiomas**.
- **Secciones**: una sola página por idioma con cuatro `<article data-page>` (perfil, resumen, portafolio, contacto); `main.ts` muestra una a la vez y actualiza el `#hash`.
- **Modal**: cada testimonio y proyecto renderiza su contenido en un `<template data-modal-template>`; el script lo clona en el modal. Escape y el fondo cierran; el foco vuelve al disparador; `main` queda `inert` mientras está abierto.
- **Proyectos**: categorías `systems` ("Sistemas": internos con login y base de datos), `web` ("Webs": sitios públicos) y `tools` ("Herramientas"). `url` es opcional: si existe, el modal muestra el enlace.
- **Experiencia**: `url` es opcional; si existe, el nombre de la empresa se muestra como enlace. `stages` agrupa varias etapas en una misma empresa (Byma-ve). Textos en primera persona y con resultados concretos.
- **Testimonios**: tienen `role` (cargo y empresa).
- **Imágenes**: van en `src/assets` e importadas en `src/data`; Astro las convierte a WebP. Los íconos son SVG de Ionicons 5.5.2 copiados en `src/icons` y se insertan con `<Icon name="…" />` (`src/components/Icon.astro`); no se carga ningún script de terceros.
- **Base path**: `astro.config.mjs` lee `SITE_URL` y `BASE_PATH`. Por defecto el sitio es `https://roberth.inscode.pe` (Cloudflare Workers, raíz); el workflow de GitHub Pages usa `/PortfolioRepo`. Usar siempre `homeUrl()` / `withBase()` para rutas internas. En Git Bash de Windows, exportar `MSYS_NO_PATHCONV=1` al probar `BASE_PATH`, o la ruta se convierte a una ruta de Windows.

## Despliegue

- Cloudflare Workers, con dominio propio `roberth.inscode.pe` (antes `portfoliorepo.tsroberth64.workers.dev`): `wrangler.jsonc` sirve `dist/`; el build en el panel debe ser `npm run build`.
- GitHub Pages: `.github/workflows/deploy-pages.yml`; la fuente de Pages debe ser "GitHub Actions".

## Convenciones

- Comentarios y textos en español; ids de sección en español (`perfil`, `resumen`, `portafolio`, `contacto`).
- Títulos en mayúscula inicial (no "Title Case").
- Pendientes en `REVISIONES.md`.

## Cuidado

- No publicar ni ampliar datos personales (fecha de nacimiento, ubicación exacta); el teléfono solo aparece dentro del enlace de WhatsApp.
- No hacer commit ni push sin que el autor lo pida.
