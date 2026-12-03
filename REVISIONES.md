# Revisión del portafolio

Fecha de revisión: 2026-12-01
Archivos revisados: `index.html`, `assets/js/content-data.js`, `assets/js/script.js`, `assets/images/`, `README.md`.

Marca cada punto con `[x]` cuando quede resuelto.

---

## 1. Errores de contenido (prioridad alta)

### 1.1 Tecnologías inconsistentes entre idiomas (`content-data.js`)

| Proyecto | Español | Inglés / Portugués |
|---|---|---|
| Convertidor MP3 | Python | Java, JavaFX, FFmpeg |
| Gestión de Transporte | PHP, API, React, MySQL, JavaScript | PHP, Laravel, MySQL, JavaScript, jQuery |
| Registro de Compras | PHP, MVC, MySQL, JavaScript, Bootstrap | PHP, Laravel, MySQL, JavaScript, Bootstrap |
| Inventario | React, Laravel, MySQL, JavaScript | PHP, Laravel, MySQL, JavaScript |
| Ecommerce | React, Laravel, MySQL, JavaScript | PHP, Laravel, MySQL, JavaScript, WhatsApp API |

- [x] Confirmar el stack real de cada proyecto → **decisión: la versión en español es la correcta.**
- [x] Igualar `tech` en EN y PT a la versión en español.
- [x] `tech` definido una sola vez por proyecto en `src/data/projects.ts` (migración a Astro).

### 1.2 Fechas y periodos
- [x] Byma-ve "Dic 2023 — Nov 2024" es correcto (remoto, en paralelo); se indica en el texto. Agregado también Byma-ve "Jun 2025 — Dic 2025" (remoto por objetivos, en paralelo).
- [x] En español usar "Dic" en lugar de "Dec" (aparece en Byma-ve).
- [x] Unificar el periodo de la UTP → "2024 — Presente (…Convalidados)" en los 3 idiomas y en el HTML.
- [x] Unificar el separador de fechas ("—" también en PNACP).

### 1.3 Textos
- [x] Quitar la edad de `about.p1` (texto reescrito, ver 4).
- [x] "Bucles en Amazon S3" → "carga y gestión automatizada de archivos en Amazon S3" (ES/EN/PT y HTML).

## 2. Proyectos verificables (prioridad alta)

- [ ] **(Pendiente: subir los repos)** Agregar enlace a GitHub y/o demo. Gestión de Transporte es privado del cliente (queda sin enlace); el resto aún no está publicado.
- [x] Rol y resultados en Gestión de Transporte (Byma-ve, +10 usuarios, seguimiento automatizado de paquetes, en producción desde 2025) y en PNACP. Pendiente para el resto si hay métricas.
- [x] Proyecto "Sistema PNACP" agregado al portafolio (captura del login en `src/assets/images/portafolio/SistemaPNACP.png`) y experiencia ampliada (+20 usuarios, corrección de errores de datos y de flujo, mejoras en curso).
- [x] Convertidor MP3: se mantiene (decisión del autor), en la categoría renombrada "Herramientas" / "Tools" / "Ferramentas" (valor interno `tools`).

## 3. Privacidad

- [x] Quitar la fecha de nacimiento del sidebar (y la clave `sidebar.birthday`).
- [x] Quitar el mapa de Google Maps de la sección Contacto (estilos `.mapbox` eliminados en la migración).
- [x] Mostrar solo "Lima, Perú" en lugar del distrito.
- [x] Teléfono reemplazado por enlace de WhatsApp (`wa.me`) con el texto "Enviar mensaje".

## 4. Mensaje y posicionamiento

- [x] Rol del sidebar → "Desarrollador Backend · PHP / Laravel" (EN: "Backend Developer", PT: "Desenvolvedor Backend").
- [x] Reescribir "Acerca de mí" con especialidad, experiencia desde 2023 y el sistema PNACP. Pendiente sumar métricas propias cuando las tengas.
- [x] "Desarrollo Móvil" reemplazado por "APIs e Integraciones" (Amazon S3, Google Drive API, SIRE SUNAT); claves `services.api.*`.
- [x] Testimonios: cargo y empresa agregados (Gerente General de Byma-ve Innovation y de PROEMCO S.A.C.), visibles en la tarjeta y en el modal.
- [ ] Testimonios: evaluar fotos reales en lugar de avatares de stock.
- [x] Skills: quitado "Office".
- [x] Skills: agregados Git y AWS (logos de devicon), con el nombre visible bajo cada logo. APIs REST y Google APIs ya se mencionan en "APIs e integraciones".

## 5. Técnico / SEO

> Resuelto durante la migración a Astro (sección 7).

- [x] Contenido duplicado: el HTML tiene textos fijos que luego `content-data.js` reemplaza; el HTML está desactualizado (no incluye PNACP). Dejar una sola fuente.
- [x] Agregar `<meta name="description">` y etiquetas Open Graph (`og:title`, `og:description`, `og:image`, `og:url`).
- [x] Convertir las capturas de `assets/images/portafolio/` (110–260 KB en PNG) a WebP.
- [x] `index.html:252`: el `src` de `icon-design.svg` tiene un salto de línea dentro de la ruta.
- [x] Reemplazar los `alert()` del formulario de contacto por un mensaje dentro de la página.
- [x] Agregar `aria-label` a los enlaces de redes sociales (solo tienen ícono) y `rel="noopener"` a los `target="_blank"`.
- [x] README: describir este proyecto (captura, enlace al sitio, tecnologías) en lugar del perfil de GitHub.

## 6. Extras opcionales

- [x] Dominio propio: `roberth.inscode.pe` (subdominio de InsCode, en Cloudflare). `SITE_URL` por defecto actualizado en `astro.config.mjs`.
- [ ] Analítica ligera (Plausible o GoatCounter).
- [ ] Modo claro / mejoras de accesibilidad.

## 7. Migración a Astro

Decisión: migrar el sitio a [Astro](https://astro.build) **después** de corregir el contenido (secciones 1–4).

**Motivos**
- Idiomas con URL propia (`/`, `/en/`, `/pt/`) generados como páginas estáticas: indexables y con vista previa propia al compartir. Hoy EN y PT solo existen tras ejecutar JavaScript.
- Una sola fuente de contenido: se elimina la duplicación entre `index.html` y `content-data.js`.
- Optimización automática de imágenes (WebP, tamaños) con `<Image>`.
- Sigue siendo un sitio estático, sin servidor; y suma como muestra de un stack moderno.

**Tareas**
- [x] Crear el proyecto Astro y mover `assets/` (CSS, imágenes, CV).
- [x] Pasar el contenido de `content-data.js` a módulos TypeScript tipados en `src/data/` (más simple que content collections para este tamaño) (proyectos, experiencia, educación, testimonios), con `tech`, `image` y `category` comunes y solo los textos por idioma.
- [x] Pasar las traducciones de UI de `script.js` a archivos de i18n y configurar el routing de idiomas de Astro (`es` por defecto, `en`, `pt`).
- [x] Dividir `index.html` en componentes: Sidebar, Navbar, About, Resume, Portfolio, Contact, Modal.
- [x] Reescribir la interactividad mínima (navegación entre secciones, filtros, modal, formulario Formspree) como scripts del cliente.
- [x] Resolver aquí la sección 5: metaetiquetas y Open Graph por idioma, imágenes WebP, `aria-label`, mensajes del formulario sin `alert()`.
- [x] Configurar el despliegue: `wrangler.jsonc` (Cloudflare Workers). El workflow de GitHub Pages se eliminó (dic 2026) y Pages se desactiva: el sitio solo se publica en Cloudflare.
- [x] Cloudflare: comando de build `npm run build` en el panel (el sitio ya se publica en `roberth.inscode.pe`). GitHub Pages: desactivarlo en Settings → Pages, o cada push falla al intentar compilar con Jekyll.
- [x] Actualizar `README.md` y `CLAUDE.md` con la nueva estructura y comandos (`npm run dev`, `npm run build`).

## 8. Auditoría de impeccable (después de la migración)

Corregido:
- [x] Avatar del sidebar y de testimonios deformados o encimados en móvil (tamaños base que antes venían del HTML).
- [x] Selector de idioma: el `<select>` cambiaba de página al elegir (WCAG 3.2.2) → enlaces ES / EN / PT con `aria-current`.
- [x] Placeholders del formulario (sus únicas etiquetas visibles) con contraste bajo → `--light-gray-70` (~6:1).
- [x] Botón "Mostrar contactos" de 20×20 px en móvil → área táctil de 44 px.
- [x] Íconos de servicios no centrados en móvil (las imágenes eran inline).
- [x] Movimiento reducido: se quitan escalas y desplazamientos sin anular toda la retroalimentación.
- [x] `text-wrap` para evitar palabras sueltas. La medida máxima (~75 caracteres) se aplica solo en el modal: en las tarjetas el texto ocupa todo el ancho (decisión del autor, para no dejar hueco a la derecha).
- [x] Modal accesible: `role="dialog"`, Escape, foco al botón cerrar y de vuelta al disparador, resto de la página `inert`.
- [x] Proyectos y testimonios como `<button>` (antes `<a href="#">` y `<div>` clicables), foco visible en todo.

Pendiente (menor):
- [x] Ionicons se cargaba desde unpkg (2 scripts de terceros) → SVG locales en `src/icons` con el componente `Icon.astro`.
- [x] Logos de skills en gris al 60 % hasta pasar el mouse → en pantallas táctiles (`hover: none`) se muestran siempre en color.

---

## Prioridad sugerida

1. ~~Corregir las tecnologías inconsistentes (1.1).~~ Hecho.
2. ~~Resto del contenido (1.2, 1.3, 3, 4).~~ Hecho, salvo los puntos marcados como pendientes.
3. ~~Rol y resultados (2).~~ Hecho; los enlaces de GitHub quedan pendientes hasta subir los repos.
4. ~~Migrar a Astro (7) y sección 5.~~ Hecho.
5. ~~Revisión de impeccable (8).~~ Hecho.
