// Interactividad del portafolio: secciones, filtros, modal, formulario e idioma.

const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector);
const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector));

/* ---------- Barra lateral (contactos en móvil) ---------- */
const sidebar = $('[data-sidebar]');
const sidebarBtn = $<HTMLButtonElement>('[data-sidebar-btn]');
sidebarBtn?.addEventListener('click', () => {
  const open = sidebar?.classList.toggle('active') ?? false;
  sidebarBtn.setAttribute('aria-expanded', String(open));
});

/* ---------- Secciones (pestañas con #hash) ---------- */
const navLinks = $$<HTMLAnchorElement>('[data-nav-link]');
const pages = $$('[data-page]');
const pageIds = pages.map((page) => page.dataset.page);

function showPage(id: string, { scroll = true } = {}) {
  if (!pageIds.includes(id)) return;
  pages.forEach((page) => page.classList.toggle('active', page.dataset.page === id));
  navLinks.forEach((link) => {
    const active = link.dataset.navLink === id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (scroll) window.scrollTo({ top: 0 });
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const id = link.dataset.navLink!;
    history.replaceState(null, '', `#${id}`);
    showPage(id);
  });
});

const initialHash = location.hash.slice(1);
if (initialHash) showPage(initialHash, { scroll: false });
window.addEventListener('hashchange', () => showPage(location.hash.slice(1)));

/* ---------- Idioma: conservar la sección abierta al cambiar de idioma ---------- */
$$<HTMLAnchorElement>('[data-lang-link]').forEach((link) => {
  link.addEventListener('click', () => {
    if (location.hash) link.href = link.href.split('#')[0] + location.hash;
  });
});

/* ---------- Filtros de proyectos ---------- */
const filterBtns = $$<HTMLButtonElement>('[data-filter-btn]');
const filterSelect = $<HTMLSelectElement>('[data-filter-select]');
const filterItems = $$('[data-filter-item]');

function applyFilter(value: string) {
  // Quitar y volver a poner .active (con un reflow entre medio) reinicia la animación
  // también en las tarjetas que ya estaban visibles, p. ej. al pasar de "Todos" a una categoría.
  filterItems.forEach((item) => item.classList.remove('active'));
  void document.body.offsetWidth;
  // Entrada escalonada: cada tarjeta visible empieza 40 ms después de la anterior (máx. 320 ms)
  let visible = 0;
  filterItems.forEach((item) => {
    if (value === 'all' || item.dataset.category === value) {
      item.style.animationDelay = `${Math.min(visible++, 8) * 40}ms`;
      item.classList.add('active');
    }
  });
  filterBtns.forEach((btn) => {
    const active = btn.dataset.filterBtn === value;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (filterSelect) filterSelect.value = value;
}

filterBtns.forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.dataset.filterBtn!)));
filterSelect?.addEventListener('change', () => applyFilter(filterSelect.value));

/* ---------- Modal (testimonios y proyectos) ---------- */
const modalContainer = $('[data-modal-container]');
const modal = $('[data-modal]');
const modalBody = $('[data-modal-body]');
const main = $('[data-main]');
let lastTrigger: HTMLElement | null = null;

function openModal(id: string, trigger: HTMLElement) {
  const template = $<HTMLTemplateElement>(`template[data-modal-template="${id}"]`);
  if (!template || !modalContainer || !modal || !modalBody) return;

  modalBody.replaceChildren(template.content.cloneNode(true));
  const title = $('[data-modal-title]', modalBody);
  if (title) title.id = 'modal-title';

  lastTrigger = trigger;
  modalContainer.classList.add('active');
  $('[data-overlay]')?.classList.add('active');
  document.body.style.overflow = 'hidden';
  main?.setAttribute('inert', '');
  const closeBtn = $<HTMLButtonElement>('[data-modal-close]', modal);
  closeBtn?.focus();
  // Por si el navegador aún no aplicó visibility:visible al contenedor.
  setTimeout(() => closeBtn?.focus(), 50);
}

function closeModal() {
  if (!modalContainer?.classList.contains('active')) return;
  modalContainer.classList.remove('active');
  $('[data-overlay]')?.classList.remove('active');
  document.body.style.overflow = '';
  main?.removeAttribute('inert');
  lastTrigger?.focus();
}

$$<HTMLElement>('[data-modal-open]').forEach((trigger) => {
  trigger.addEventListener('click', () => openModal(trigger.dataset.modalOpen!, trigger));
});
$('[data-modal-close]')?.addEventListener('click', closeModal);
$('[data-overlay]')?.addEventListener('click', closeModal);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

/* ---------- Formulario de contacto (Formspree) ---------- */
const form = $<HTMLFormElement>('[data-form]');
const formBtn = $<HTMLButtonElement>('[data-form-btn]');
const formBtnLabel = $('[data-form-btn-label]');
const formStatus = $('[data-form-status]');

if (form && formBtn && formStatus) {
  const sendLabel = formBtnLabel?.textContent ?? '';
  const setStatus = (message: string, state: 'success' | 'error' | '') => {
    formStatus.textContent = message;
    formStatus.dataset.state = state;
  };

  form.addEventListener('input', () => {
    formBtn.disabled = !form.checkValidity();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    formBtn.disabled = true;
    if (formBtnLabel) formBtnLabel.textContent = form.dataset.msgSending ?? '';
    setStatus('', '');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        form.reset();
        setStatus(form.dataset.msgSuccess ?? '', 'success');
      } else {
        setStatus(form.dataset.msgError ?? '', 'error');
      }
    } catch {
      setStatus(form.dataset.msgNetwork ?? '', 'error');
    } finally {
      if (formBtnLabel) formBtnLabel.textContent = sendLabel;
      formBtn.disabled = !form.checkValidity();
    }
  });
}

/* ---------- Favicon y título al cambiar de pestaña ---------- */
const favicon = $<HTMLLinkElement>('#favicon');
const originalTitle = document.title;
const { hiddenTitle, faviconDefault, faviconHidden } = document.body.dataset;

document.addEventListener('visibilitychange', () => {
  if (!favicon) return;
  if (document.hidden) {
    favicon.href = faviconHidden ?? favicon.href;
    document.title = hiddenTitle ?? originalTitle;
  } else {
    favicon.href = faviconDefault ?? favicon.href;
    document.title = originalTitle;
  }
});
