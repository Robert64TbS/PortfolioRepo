'use strict';

const translations = {
  es: {
    strings: {
      'meta.title': 'Roberth Torres - Portafolio',
      'sidebar.role': 'Desarrollador Backend · PHP / Laravel',
      'sidebar.download': 'Descargar Curriculum',
      'sidebar.showContacts': 'Mostrar Contactos',
      'sidebar.email': 'Correo Electrónico',
      'sidebar.phone': 'WhatsApp',
      'sidebar.whatsapp': 'Enviar mensaje',
      'sidebar.location': 'Ubicación',
      'nav.profile': 'Perfil',
      'nav.resume': 'Resumen',
      'nav.portfolio': 'Portafolio',
      'nav.contact': 'Contacto',
      'nav.language': 'Idioma',
      'about.title': 'Acerca de Mí',
      'about.p1': 'Soy desarrollador de software enfocado en backend con PHP, Laravel y MySQL, con experiencia profesional desde 2023. Actualmente doy soporte y mantenimiento al sistema del Programa Nacional "A Comer Pescado", utilizado en las 26 regiones del Perú.',
      'about.p2': 'He desarrollado sistemas de gestión de transporte, compras e inventario, integrando servicios como Amazon S3 y la API de Google Drive. Me enfoco en entregar a tiempo, escribir código mantenible y adaptarme rápido a cada proyecto.',
      'services.title': '¿Qué estoy haciendo?',
      'services.web.title': 'Desarrollador Web',
      'services.web.desc': 'Uso tecnologías y servicios modernos para crear sitios web y aplicaciones web.',
      'services.db.title': 'Bases de Datos',
      'services.db.desc': 'Diseño y gestión de bases de datos eficientes y seguras para cualquier aplicación.',
      'services.api.title': 'APIs e Integraciones',
      'services.api.desc': 'Conecto aplicaciones web con servicios externos como Amazon S3, la API de Google Drive y archivos del SIRE de SUNAT.',
      'testimonials.title': 'Testimonios',
      'resume.title': 'Resumen',
      'resume.education': 'Educación',
      'resume.experience': 'Experiencia',
      'resume.skills': 'Skills',
      'portfolio.title': 'Portafolio',
      'portfolio.filter.all': 'Todos',
      'portfolio.filter.web': 'Desarrollo Web',
      'portfolio.filter.apps': 'Herramientas',
      'portfolio.filter.select': 'Seleccionar Categoria',
      'projects.registroCompras.title': 'Sistema de Registro de Compras',
      'projects.gestionTransporte.title': 'Sistema de Gestión de Transporte',
      'projects.inventario.title': 'Sistema de Inventario con Sucursales',
      'projects.ecommerce.title': 'Ecommerce',
      'projects.mp3.title': 'Convertidor MP3',
      'contact.title': 'Contacto',
      'contact.form.title': 'Formulario de Contacto',
      'contact.form.namePlaceholder': 'Nombre Completo',
      'contact.form.emailPlaceholder': 'Correo Electrónico',
      'contact.form.messagePlaceholder': 'Tu Mensaje',
      'contact.form.send': 'Enviar Mensaje'
    },
    ui: {
      hiddenTitle: ' ¡Tu café se derramó!',
      selectLanguageAria: 'Seleccionar idioma',
      formSuccess: '✅ ¡Gracias por tu mensaje! Te responderé pronto.',
      formError: '⚠️ Ocurrió un error al enviar el mensaje. Intenta más tarde.',
      formNetwork: '❌ Error de red o de conexión.'
    },
    projects: {
      'registro-compras': 'Sistema web para agilizar y tener un registro sobre las compras que se hace en una empresa.<ul><li>Control de acceso</li><li>Registro de compras</li><li>Gestión de proveedores, categorías y productos</li><li>Generación de reportes PDF</li><li>Dashboard de estadísticas</li><li>Registro de Auditoría</li></ul>',
      'gestion-transporte': 'Sistema web para empresas transportistas, que permite gestionar sus operaciones de manera eficiente.<ul><li>Control de acceso</li><li>Registro de operaciones</li><li>Registro de Tarifarios por Clientes y Propio</li><li>Mensajería entre usuarios</li><li>Dashboard estadísticos</li><li>Consultas de seguimientos</li><li>Consultas de liquidaciones</li><li>Generación de reportes PDF y Excel</li></ul>',
      inventario: 'Sistema web para gestionar inventarios en empresas con múltiples sucursales.<ul><li>Control de acceso</li><li>Registros de Entradas y Salidas</li><li>Gestión de sucursales y productos</li><li>Generación de reportes PDF</li><li>Dashboard de estadísticas</li></ul>',
      ecommerce: 'Ecommerce con gestión de productos y carrito de compra redirigido a whatsapp.<ul><li>Control de acceso administrativo</li><li>Gestión de productos y categorías</li><li>Carrito de Compras</li></ul>',
      'convertidor-mp3': 'Aplicación para convertir urls de YouTube a MP3, con descarga directa.'
    }
  },
  en: {
    strings: {
      'meta.title': 'Roberth Torres - Portfolio',
      'sidebar.role': 'Backend Developer · PHP / Laravel',
      'sidebar.download': 'Download Resume',
      'sidebar.showContacts': 'Show Contacts',
      'sidebar.email': 'Email',
      'sidebar.phone': 'WhatsApp',
      'sidebar.whatsapp': 'Send a message',
      'sidebar.location': 'Location',
      'nav.profile': 'Profile',
      'nav.resume': 'Resume',
      'nav.portfolio': 'Portfolio',
      'nav.contact': 'Contact',
      'nav.language': 'Language',
      'about.title': 'About Me',
      'about.p1': 'I am a backend-focused software developer working with PHP, Laravel and MySQL, with professional experience since 2023. I currently support and maintain the system of the "A Comer Pescado" National Program, used across all 26 regions of Peru.',
      'about.p2': 'I have built transportation, purchasing and inventory management systems, integrating services such as Amazon S3 and the Google Drive API. I focus on delivering on time, writing maintainable code and adapting quickly to each project.',
      'services.title': 'What am I doing?',
      'services.web.title': 'Web Development',
      'services.web.desc': 'I use modern technologies and services to build websites and web applications.',
      'services.db.title': 'Databases',
      'services.db.desc': 'I design and manage efficient and secure databases for any application.',
      'services.api.title': 'APIs & Integrations',
      'services.api.desc': 'I connect web applications with external services such as Amazon S3, the Google Drive API and SUNAT SIRE files.',
      'testimonials.title': 'Testimonials',
      'resume.title': 'Resume',
      'resume.education': 'Education',
      'resume.experience': 'Experience',
      'resume.skills': 'Skills',
      'portfolio.title': 'Portfolio',
      'portfolio.filter.all': 'All',
      'portfolio.filter.web': 'Web Development',
      'portfolio.filter.apps': 'Tools',
      'portfolio.filter.select': 'Select Category',
      'projects.registroCompras.title': 'Purchase Registration System',
      'projects.gestionTransporte.title': 'Transportation Management System',
      'projects.inventario.title': 'Inventory System with Branches',
      'projects.ecommerce.title': 'E-commerce',
      'projects.mp3.title': 'MP3 Converter',
      'contact.title': 'Contact',
      'contact.form.title': 'Contact Form',
      'contact.form.namePlaceholder': 'Full Name',
      'contact.form.emailPlaceholder': 'Email',
      'contact.form.messagePlaceholder': 'Your Message',
      'contact.form.send': 'Send Message'
    },
    ui: {
      hiddenTitle: ' Your coffee spilled!',
      selectLanguageAria: 'Select language',
      formSuccess: '✅ Thanks for your message! I will reply soon.',
      formError: '⚠️ There was an error sending your message. Please try again later.',
      formNetwork: '❌ Network or connection error.'
    },
    projects: {
      'registro-compras': 'Web system to speed up and keep track of company purchases.<ul><li>Access control</li><li>Purchase records</li><li>Supplier, category and product management</li><li>PDF report generation</li><li>Statistics dashboard</li><li>Audit log</li></ul>',
      'gestion-transporte': 'Web system for transport companies that helps manage operations efficiently.<ul><li>Access control</li><li>Operation records</li><li>Rate management by clients and own fleet</li><li>User messaging</li><li>Statistics dashboard</li><li>Tracking queries</li><li>Settlement queries</li><li>PDF and Excel reports</li></ul>',
      inventario: 'Web system to manage inventory in companies with multiple branches.<ul><li>Access control</li><li>Inbound and outbound records</li><li>Branch and product management</li><li>PDF report generation</li><li>Statistics dashboard</li></ul>',
      ecommerce: 'E-commerce with product management and cart redirect to WhatsApp.<ul><li>Admin access control</li><li>Product and category management</li><li>Shopping cart</li></ul>',
      'convertidor-mp3': 'Application to convert YouTube URLs to MP3 with direct download.'
    }
  },
  pt: {
    strings: {
      'meta.title': 'Roberth Torres - Portfólio',
      'sidebar.role': 'Desenvolvedor Backend · PHP / Laravel',
      'sidebar.download': 'Baixar Currículo',
      'sidebar.showContacts': 'Mostrar Contatos',
      'sidebar.email': 'E-mail',
      'sidebar.phone': 'WhatsApp',
      'sidebar.whatsapp': 'Enviar mensagem',
      'sidebar.location': 'Localização',
      'nav.profile': 'Perfil',
      'nav.resume': 'Resumo',
      'nav.portfolio': 'Portfólio',
      'nav.contact': 'Contato',
      'nav.language': 'Idioma',
      'about.title': 'Sobre Mim',
      'about.p1': 'Sou desenvolvedor de software focado em backend com PHP, Laravel e MySQL, com experiência profissional desde 2023. Atualmente dou suporte e manutenção ao sistema do Programa Nacional "A Comer Pescado", utilizado nas 26 regiões do Peru.',
      'about.p2': 'Desenvolvi sistemas de gestão de transporte, compras e estoque, integrando serviços como Amazon S3 e a API do Google Drive. Meu foco é entregar no prazo, escrever código de fácil manutenção e me adaptar rapidamente a cada projeto.',
      'services.title': 'O que estou fazendo?',
      'services.web.title': 'Desenvolvimento Web',
      'services.web.desc': 'Uso tecnologias e serviços modernos para criar sites e aplicações web.',
      'services.db.title': 'Bancos de Dados',
      'services.db.desc': 'Projeto e gerencio bancos de dados eficientes e seguros para qualquer aplicação.',
      'services.api.title': 'APIs e Integrações',
      'services.api.desc': 'Conecto aplicações web a serviços externos como Amazon S3, a API do Google Drive e arquivos do SIRE da SUNAT.',
      'testimonials.title': 'Depoimentos',
      'resume.title': 'Resumo',
      'resume.education': 'Educação',
      'resume.experience': 'Experiência',
      'resume.skills': 'Skills',
      'portfolio.title': 'Portfólio',
      'portfolio.filter.all': 'Todos',
      'portfolio.filter.web': 'Desenvolvimento Web',
      'portfolio.filter.apps': 'Ferramentas',
      'portfolio.filter.select': 'Selecionar Categoria',
      'projects.registroCompras.title': 'Sistema de Registro de Compras',
      'projects.gestionTransporte.title': 'Sistema de Gestão de Transporte',
      'projects.inventario.title': 'Sistema de Inventário com Filiais',
      'projects.ecommerce.title': 'E-commerce',
      'projects.mp3.title': 'Conversor MP3',
      'contact.title': 'Contato',
      'contact.form.title': 'Formulário de Contato',
      'contact.form.namePlaceholder': 'Nome Completo',
      'contact.form.emailPlaceholder': 'E-mail',
      'contact.form.messagePlaceholder': 'Sua Mensagem',
      'contact.form.send': 'Enviar Mensagem'
    },
    ui: {
      hiddenTitle: ' Seu café derramou!',
      selectLanguageAria: 'Selecionar idioma',
      formSuccess: '✅ Obrigado pela sua mensagem! Responderei em breve.',
      formError: '⚠️ Ocorreu um erro ao enviar a mensagem. Tente novamente mais tarde.',
      formNetwork: '❌ Erro de rede ou conexão.'
    },
    projects: {
      'registro-compras': 'Sistema web para agilizar e registrar as compras de uma empresa.<ul><li>Controle de acesso</li><li>Registro de compras</li><li>Gestão de fornecedores, categorias e produtos</li><li>Geração de relatórios PDF</li><li>Dashboard de estatísticas</li><li>Registro de auditoria</li></ul>',
      'gestion-transporte': 'Sistema web para empresas de transporte, permitindo gerenciar operações com eficiência.<ul><li>Controle de acesso</li><li>Registro de operações</li><li>Gestão de tabelas de tarifas por clientes e frota própria</li><li>Mensageria entre usuários</li><li>Dashboard estatístico</li><li>Consultas de acompanhamento</li><li>Consultas de liquidações</li><li>Relatórios em PDF e Excel</li></ul>',
      inventario: 'Sistema web para gerenciar estoques em empresas com múltiplas filiais.<ul><li>Controle de acesso</li><li>Registro de entradas e saídas</li><li>Gestão de filiais e produtos</li><li>Geração de relatórios PDF</li><li>Dashboard de estatísticas</li></ul>',
      ecommerce: 'E-commerce com gestão de produtos e carrinho redirecionado para o WhatsApp.<ul><li>Controle de acesso administrativo</li><li>Gestão de produtos e categorias</li><li>Carrinho de compras</li></ul>',
      'convertidor-mp3': 'Aplicativo para converter URLs do YouTube para MP3 com download direto.'
    }
  }
};

let currentLang = localStorage.getItem('portfolio-lang') || 'es';
const portfolioContent = window.portfolioContent || {};

function getContentData(lang) {
  const fallback = portfolioContent.es || {
    testimonials: [],
    education: [],
    experience: [],
    portfolio: []
  };

  return {
    ...fallback,
    ...(portfolioContent[lang] || {})
  };
}

function getTranslation(lang, key) {
  return translations[lang]?.strings?.[key] ?? translations.es.strings[key] ?? '';
}

function getFilterLabel(value, lang) {
  const map = {
    'todos': 'portfolio.filter.all',
    'desarrollo web': 'portfolio.filter.web',
    'aplicaciones': 'portfolio.filter.apps'
  };

  return getTranslation(lang, map[value] || 'portfolio.filter.select');
}

function renderTestimonials(lang) {
  const testimonialsList = document.getElementById('testimonials-list');
  if (!testimonialsList) return;

  const { testimonials } = getContentData(lang);
  testimonialsList.innerHTML = testimonials.map((item) => `
    <li class="testimonials-item">
      <div class="content-card" data-testimonials-item>
        <figure class="testimonials-avatar-box">
          <img src="${item.avatar}" alt="${item.name}" width="60" data-testimonials-avatar>
        </figure>
        <h4 class="h4 testimonials-item-title" data-testimonials-title>${item.name}</h4>
        <p class="testimonials-item-role" data-testimonials-role>${item.role || ''}</p>
        <p style="display: none;" data-testimonials-time>${item.time || ''}</p>
        <div class="testimonials-text" data-testimonials-text>
          <p>${item.text}</p>
        </div>
      </div>
    </li>
  `).join('');
}

function renderEducation(lang) {
  const educationList = document.getElementById('education-list');
  if (!educationList) return;

  const { education } = getContentData(lang);
  educationList.innerHTML = education.map((item) => `
    <li class="timeline-item">
      <h4 class="h4 timeline-item-title">${item.title}</h4>
      <span>${item.period}</span>
      <p class="timeline-text">${item.text}</p>
    </li>
  `).join('');
}

function renderExperience(lang) {
  const experienceList = document.getElementById('experience-list');
  if (!experienceList) return;

  const { experience } = getContentData(lang);
  experienceList.innerHTML = experience.map((item) => `
    <li class="timeline-item">
      <span>${item.company}</span>
      <h4 class="h4 timeline-item-title">${item.role}</h4>
      <span>${item.period}</span>
      <p class="timeline-text">${item.text}</p>
    </li>
  `).join('');
}

function renderPortfolio(lang) {
  const projectList = document.getElementById('project-list');
  if (!projectList) return;

  const { portfolio } = getContentData(lang);
  projectList.innerHTML = portfolio.map((item) => `
    <li class="project-item active" data-filter-item data-category="${item.category}" data-project-key="${item.key}" data-project-desc="${item.desc}">
      <a href="#">
        <figure class="project-img">
          <div class="project-item-icon-box">
            <ion-icon name="eye-outline"></ion-icon>
          </div>
          <img src="${item.image}" alt="${item.alt}" loading="lazy">
        </figure>
        <h3 class="project-title" data-project-title>${item.title}</h3>
        <p class="project-category">${item.categoryLabel}</p>
      </a>
    </li>
  `).join('');
}

function renderContentSections(lang) {
  renderTestimonials(lang);
  renderEducation(lang);
  renderExperience(lang);
  renderPortfolio(lang);
}

function getProjectTechLabel(lang) {
  const labels = {
    es: 'Tecnologías',
    en: 'Technologies',
    pt: 'Tecnologias'
  };

  return labels[lang] || labels.es;
}

function renderProjectTechnologies(projectKey) {
  const { portfolio } = getContentData(currentLang);
  const project = portfolio.find((item) => item.key === projectKey);
  const techList = project?.tech || [];

  if (!techList.length) return '';

  const techItems = techList
    .map((tech) => `<li class="project-tech-tag">${tech}</li>`)
    .join('');

  return `
    <div class="project-tech-wrapper">
      <h5 class="project-tech-title">${getProjectTechLabel(currentLang)}</h5>
      <ul class="project-tech-list">${techItems}</ul>
    </div>
  `;
}

function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : 'es';
  localStorage.setItem('portfolio-lang', currentLang);
  document.documentElement.lang = currentLang;

  renderContentSections(currentLang);

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    const value = getTranslation(currentLang, key);
    if (value) {
      element.textContent = value;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.getAttribute('data-i18n-placeholder');
    const value = getTranslation(currentLang, key);
    if (value) {
      element.setAttribute('placeholder', value);
    }
  });

  const languageSelect = document.getElementById('language-select');
  if (languageSelect) {
    languageSelect.value = currentLang;
    languageSelect.setAttribute('aria-label', translations[currentLang].ui.selectLanguageAria);
  }

  const activeFilterButton = document.querySelector('[data-filter-btn].active');
  const activeFilterValue = activeFilterButton?.dataset.filterValue || 'todos';
  const selectValueElement = document.querySelector('[data-select-value]');
  if (selectValueElement) {
    selectValueElement.innerText = getFilterLabel(activeFilterValue, currentLang);
  }

  filterFunc(activeFilterValue);
}

// funcion de alternar clase
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// funcionalidad del botón de la barra lateral
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });


const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");
const modalTime = document.querySelector("[data-modal-time]");
const modalImgWrapper = document.querySelector(".modal-img-wrapper");

document.addEventListener("click", function (e) {
  const testimonialItem = e.target.closest("[data-testimonials-item]");
  if (testimonialItem) {
    modalImgWrapper.style.display = "";
    modalTime.style.display = "";
    const avatar = testimonialItem.querySelector("[data-testimonials-avatar]");
    modalImg.src = avatar.src;
    modalImg.alt = avatar.alt;
    modalTitle.textContent = testimonialItem.querySelector("[data-testimonials-title]").textContent;
    modalText.innerHTML = testimonialItem.querySelector("[data-testimonials-text]").innerHTML;
    modalTime.textContent = testimonialItem.querySelector("[data-testimonials-role]")?.textContent || "";
    modalContainer.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
    return;
  }

  const projectItem = e.target.closest(".project-item");
  if (projectItem) {
    e.preventDefault();
    modalImgWrapper.style.display = "none";
    modalTime.style.display = "none";
    modalTitle.textContent = projectItem.getAttribute("data-project-title") || projectItem.querySelector(".project-title").textContent;
    const projectDesc = projectItem.getAttribute("data-project-desc") || "";
    const projectKey = projectItem.getAttribute("data-project-key") || "";
    modalText.innerHTML = `<div class="project-modal-desc">${projectDesc}</div>${renderProjectTechnologies(projectKey)}`;
    modalContainer.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
});

// añadir evento de clic al botón de cierre del modal y al overlay
modalCloseBtn.addEventListener("click", function () {
  modalContainer.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
});
overlay.addEventListener("click", function () {
  modalContainer.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
});

// variables de selección y filtro
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// añadir evento de clic a todos los elementos de selección
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.dataset.filterValue || this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

const filterFunc = function (selectedValue) {
  const filterItems = document.querySelectorAll("[data-filter-item]");

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "todos") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// añadir evento de clic a todos los botones de filtro en pantalla completa
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.dataset.filterValue || this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}


// variables del formulario de contacto
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// validación del formulario
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}

// variables de navegación
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// añadir evento de clic a todos los enlaces de navegación
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.dataset.navLink === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}

// Cambiar favicon y título al cambiar la visibilidad de la página
const favicon = document.getElementById("favicon");

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    favicon.href = "./assets/images/derrame.png";
    document.title = translations[currentLang].ui.hiddenTitle;
  } else {
    favicon.href = "./assets/images/cafe.png";
    document.title = getTranslation(currentLang, 'meta.title');
  }
});

//Enviar correo electrónico con Formspree

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const formData = new FormData(form);

  try {
    const response = await fetch('https://formspree.io/f/xanjlbgl', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      alert(translations[currentLang].ui.formSuccess);
      form.reset();
    } else {
      alert(translations[currentLang].ui.formError);
    }
  } catch (error) {
    alert(translations[currentLang].ui.formNetwork);
  }
});

const languageSelect = document.getElementById('language-select');
if (languageSelect) {
  languageSelect.addEventListener('change', (event) => {
    applyLanguage(event.target.value);
  });
}

applyLanguage(currentLang);