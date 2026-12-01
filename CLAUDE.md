# CLAUDE.md

Contexto para Claude Code al trabajar en este repositorio.

## El autor

- Roberth Torres Solano, desarrollador de software de Lima, Perú.
- Perfil principalmente **backend**: PHP (puro y Laravel), MySQL; también JavaScript, React, Java y Python.
- Formación: técnico titulado de SENATI (2020–2023); estudia Ingeniería de Software en la UTP desde 2024.
- Trabajo actual (desde ago 2025): Programador en el Programa Nacional "A Comer Pescado" (sistema PNACP en PHP puro + MySQL, +20 usuarios en las 26 regiones del Perú; corrigió errores de datos y de flujo y desarrolla mejoras).
- Experiencia previa: Byma-ve Innovation (backend de Bytransload, AWS S3, Google Drive API; trabajos remotos en paralelo dic 2023–nov 2024 y jun–dic 2025), Evolución Perú, TRANSCORP Industrial (módulo SIRE SUNAT, ERP POINTER), PROEMCO (freelance, sistema de compras).
- Gestión de Transporte (hecho en Byma-ve): en producción desde 2025, +10 usuarios, automatiza el seguimiento de paquetes. Código privado del cliente: nunca enlazarlo.
- Se comunica en **español**; responder en español.

## Qué es este proyecto

Portafolio personal **estático** (sin build, sin backend, sin Laravel pese al nombre de la carpeta). Se abre directamente `index.html`.

```
index.html                 Estructura y textos base (con atributos data-i18n)
assets/css/style.css       Todos los estilos
assets/js/content-data.js  window.portfolioContent: testimonios, educación, experiencia y proyectos por idioma (es/en/pt)
assets/js/script.js        Traducciones de la UI, render de secciones, navegación, filtros, modal y formulario
assets/docs/               CV en PDF (botón "Descargar Curriculum")
assets/images/             Avatares, íconos, logos de skills y capturas de proyectos (portafolio/)
```

## Cómo funciona

- **Navegación tipo SPA**: botones `data-nav-link` muestran el `<article data-page>` correspondiente (perfil, resumen, portafolio, contacto). El orden de los botones debe coincidir con el de los artículos (`script.js` usa el mismo índice).
- **Idiomas (es/en/pt)**:
  - Textos de la UI: objeto `translations` en `script.js`, aplicados a elementos con `data-i18n` / `data-i18n-placeholder`.
  - Contenido largo: `content-data.js`, renderizado por `renderTestimonials/Education/Experience/Portfolio`.
  - El idioma se guarda en `localStorage` (`portfolio-lang`); por defecto `es`.
  - Al agregar o cambiar contenido, actualizar **los tres idiomas** a la vez.
- **Proyectos**: filtro por `category` (`"desarrollo web"`, `"aplicaciones"`; esta última se muestra como "Herramientas"/"Tools"/"Ferramentas"); el modal muestra `desc` (HTML) y `tech`.
  - `desc` se inserta dentro de un atributo HTML con comillas dobles (`data-project-desc="..."`): **no usar `"` en `desc`**, usar comillas tipográficas “ ”.
- **Testimonios**: cada uno tiene `role` (cargo y empresa), que se muestra bajo el nombre y como subtítulo del modal.
- **Formulario de contacto**: envía a Formspree con `fetch`.
- **Íconos**: Ionicons 5.5.2 desde unpkg. **Fuente**: Poppins (Google Fonts).
- El favicon y el título cambian cuando la pestaña queda oculta (`visibilitychange`).

## Convenciones

- Comentarios y nombres de archivos/carpetas en español (`portafolio/`, `data-page="resumen"`).
- `content-data.js` es la fuente de verdad del contenido; el HTML tiene textos de respaldo que hoy están desactualizados.
- Las categorías internas (`category`) se mantienen en español en todos los idiomas; solo cambia `categoryLabel`.

## Estado y pendientes

- Las revisiones pendientes están en `REVISIONES.md` (fechas, textos, privacidad, posicionamiento, SEO, enlaces de proyectos).
- El stack (`tech`) de cada proyecto es el de la versión en español; EN y PT ya están igualados a él.
- **Plan decidido:** primero corregir el contenido (secciones 1–4 de `REVISIONES.md`) en el sitio actual; luego migrar a **Astro** (sección 7), con rutas por idioma (`/`, `/en/`, `/pt/`) y content collections. Las mejoras técnicas/SEO (sección 5) se hacen durante la migración, no en el código actual.

## Cuidado

- No publicar ni ampliar datos personales (teléfono, fecha de nacimiento, ubicación exacta); la tendencia es reducirlos.
- No hacer commit ni push sin que el autor lo pida.
