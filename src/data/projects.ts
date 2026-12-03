// Generado desde el antiguo content-data.js. Fuente única: editar aquí.
import sistemaPNACP from '../assets/images/portafolio/SistemaPNACP.png';
import cronogramaPNACP from '../assets/images/portafolio/CronogramaPNACP.png';
import eventosPNACP from '../assets/images/portafolio/EventosPNACP.png';
import tenientePeseta from '../assets/images/portafolio/TenientePeseta.png';
import jdsPowerOil from '../assets/images/portafolio/JdsPowerOil.png';
import registroCompras from '../assets/images/portafolio/RegistroCompras.png';
import gestionTransporte from '../assets/images/portafolio/GestionTransporte.png';
import inventario from '../assets/images/portafolio/Inventario.png';
import convertidorMp3 from '../assets/images/portafolio/ConvertidorMp3.png';
import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/ui';

export type ProjectCategory = 'systems' | 'web' | 'tools';

export const projectCategories: { id: ProjectCategory; label: Localized }[] = [
  { id: 'systems', label: { es: 'Sistemas', en: 'Systems', pt: 'Sistemas' } },
  { id: 'web', label: { es: 'Webs', en: 'Websites', pt: 'Sites' } },
  { id: 'tools', label: { es: 'Herramientas', en: 'Tools', pt: 'Ferramentas' } },
];

export interface Project {
  key: string;
  category: ProjectCategory;
  image: ImageMetadata;
  tech: string[];
  /** Enlace a GitHub o demo; vacío si el código es privado o aún no se publicó. */
  url?: string;
  title: Localized;
  alt: Localized;
  /** Resumen en una o dos frases. */
  summary: Localized;
  /** Funcionalidades principales. */
  features: Localized<string[]>;
}

export const projects: Project[] = [
  {
    key: "sistema-pnacp",
    category: "systems",
    image: sistemaPNACP,
    tech: ["PHP","MySQL"],
    title: { es: "Sistema PNACP", en: "PNACP System", pt: "Sistema PNACP" },
    alt: { es: "pantalla de inicio de sesión del sistema PNACP", en: "PNACP system login screen", pt: "tela de login do sistema PNACP" },
    summary: { es: "Sistema del Programa Nacional “A Comer Pescado”, utilizado por más de 20 usuarios en las 26 regiones del Perú. Mi rol: soporte, mantenimiento y mejoras.", en: "System of the “A Comer Pescado” National Program, used by more than 20 users across all 26 regions of Peru. My role: support, maintenance and improvements.", pt: "Sistema do Programa Nacional “A Comer Pescado”, utilizado por mais de 20 usuários nas 26 regiões do Peru. Meu papel: suporte, manutenção e melhorias." },
    features: {
      es: ["Corrección de errores de datos al guardar y editar registros","Corrección de errores de flujo en los procesos de registro","Registro de actividades a nivel nacional","Generación de reportes y consultas","Desarrollo de mejoras en curso"],
      en: ["Fixed data errors when saving and editing records","Fixed workflow errors in record processes","Nationwide activity records","Reports and queries","Ongoing improvements"],
      pt: ["Correção de erros de dados ao salvar e editar registros","Correção de erros de fluxo nos processos de registro","Registro de atividades em nível nacional","Relatórios e consultas","Desenvolvimento de melhorias em andamento"],
    },
  },
  {
    key: "cronograma-pnacp",
    category: "web",
    image: cronogramaPNACP,
    tech: ["Astro","PHP","API","JavaScript"],
    url: "https://actividades.acomerpescado.gob.pe/pnacp/CronogramaSemanaSanta",
    title: { es: "Cronograma de ferias PNACP", en: "PNACP fair schedule", pt: "Cronograma de feiras PNACP" },
    alt: { es: "cronograma de ferias del Programa Nacional “A Comer Pescado” con filtros por región, plataforma y horario", en: "fair schedule of the “A Comer Pescado” National Program with filters by region, platform and time", pt: "cronograma de feiras do Programa Nacional “A Comer Pescado” com filtros por região, plataforma e horário" },
    summary: { es: "Nueva versión del cronograma público de ferias del Programa Nacional “A Comer Pescado”, que reemplaza a la tabla anterior. Muestra más de 500 actividades en 23 regiones para que cualquier persona encuentre una feria cerca de ella.", en: "New version of the public fair schedule of the “A Comer Pescado” National Program, replacing the previous table. It shows more than 500 activities across 23 regions so anyone can find a fair nearby.", pt: "Nova versão do cronograma público de feiras do Programa Nacional “A Comer Pescado”, que substitui a tabela anterior. Mostra mais de 500 atividades em 23 regiões para que qualquer pessoa encontre uma feira perto de si." },
    features: {
      es: ["Frontend en Astro conectado a una API en PHP","Filtros por región, plataforma y horario","Búsqueda por lugar, distrito o región","Vistas por días, calendario y tabla","Enlaces de “Cómo llegar” y para compartir por WhatsApp","Diseño responsive para celular"],
      en: ["Astro frontend connected to a PHP API","Filters by region, platform and time","Search by place, district or region","Day, calendar and table views","“Get directions” links and WhatsApp sharing","Responsive design for mobile"],
      pt: ["Frontend em Astro conectado a uma API em PHP","Filtros por região, plataforma e horário","Busca por local, distrito ou região","Visualizações por dias, calendário e tabela","Links de “Como chegar” e compartilhamento por WhatsApp","Design responsivo para celular"],
    },
  },
  {
    key: "eventos-pnacp",
    category: "systems",
    image: eventosPNACP,
    tech: ["PHP","MySQL"],
    title: { es: "Sistema de Eventos PNACP", en: "PNACP Events System", pt: "Sistema de Eventos PNACP" },
    alt: { es: "pantalla de inicio de sesión del sistema de Eventos PNACP", en: "PNACP Events system login screen", pt: "tela de login do sistema de Eventos PNACP" },
    summary: { es: "Sistema para gestionar los eventos del Programa Nacional “A Comer Pescado”: desde la preinscripción de las personas hasta el control de asistencia y el sorteo entre los asistentes.", en: "System to manage the events of the “A Comer Pescado” National Program: from people's pre-registration to attendance control and the raffle among attendees.", pt: "Sistema para gerenciar os eventos do Programa Nacional “A Comer Pescado”: desde a pré-inscrição das pessoas até o controle de presença e o sorteio entre os participantes." },
    features: {
      es: ["Preinscripción mediante un formulario externo al sistema","Estimación de cuántas personas podrían asistir a cada evento","Inscripción de las personas al evento","Registro de entrada y salida de los asistentes","Sorteo entre todos los asistentes inscritos"],
      en: ["Pre-registration through a form outside the system","Estimate of how many people might attend each event","Event registration","Attendee check-in and check-out","Raffle among all registered attendees"],
      pt: ["Pré-inscrição por meio de um formulário externo ao sistema","Estimativa de quantas pessoas poderiam participar de cada evento","Inscrição das pessoas no evento","Registro de entrada e saída dos participantes","Sorteio entre todos os participantes inscritos"],
    },
  },
  {
    key: "teniente-peseta",
    category: "web",
    image: tenientePeseta,
    tech: ["Next.js","React"],
    url: "https://tenientepeseta.com",
    title: { es: "Teniente Peseta", en: "Teniente Peseta", pt: "Teniente Peseta" },
    alt: { es: "sección Sobre Nosotros del sitio web del gastrobar Teniente Peseta", en: "About Us section of the Teniente Peseta gastrobar website", pt: "seção Sobre Nós do site do gastrobar Teniente Peseta" },
    summary: { es: "Sitio web para un gastrobar en España, desarrollado con InsCode: cartas, menús de temporada, galería y reservas.", en: "Website for a gastrobar in Spain, built with InsCode: menus, seasonal menus, gallery and bookings.", pt: "Site para um gastrobar na Espanha, desenvolvido com a InsCode: cardápios, menus de temporada, galeria e reservas." },
    features: {
      es: ["Cartas con página propia: principal, vinos y menú para grupos","Menús de temporada","Galería de fotos","Reservas y contacto directo","Sitio en varios idiomas"],
      en: ["Menus with their own pages: main, wines and group menu","Seasonal menus","Photo gallery","Bookings and direct contact","Multilingual site"],
      pt: ["Cardápios com página própria: principal, vinhos e menu para grupos","Menus de temporada","Galeria de fotos","Reservas e contato direto","Site em vários idiomas"],
    },
  },
  {
    key: "jds-power-oil",
    category: "web",
    image: jdsPowerOil,
    tech: ["Astro","Vercel"],
    url: "https://jdspoweroil.com",
    title: { es: "JDS Power Oil", en: "JDS Power Oil", pt: "JDS Power Oil" },
    alt: { es: "página de inicio del sitio web corporativo de JDS Power Oil", en: "home page of the JDS Power Oil corporate website", pt: "página inicial do site corporativo da JDS Power Oil" },
    summary: { es: "Sitio web corporativo para un aditivo de combustible, desarrollado con InsCode, con soluciones según el perfil del cliente: gasolineras, flotas, distribuidores y conductores.", en: "Corporate website for a fuel additive, built with InsCode, with solutions by customer profile: gas stations, fleets, distributors and drivers.", pt: "Site corporativo para um aditivo de combustível, desenvolvido com a InsCode, com soluções por perfil de cliente: postos de combustível, frotas, distribuidores e motoristas." },
    features: {
      es: ["Soluciones por perfil: gasolineras, flotas, distribuidores y conductores","Catálogo de productos","Sección de material de apoyo","Contacto y solicitud de llamada"],
      en: ["Solutions by profile: gas stations, fleets, distributors and drivers","Product catalog","Support material section","Contact and call request"],
      pt: ["Soluções por perfil: postos, frotas, distribuidores e motoristas","Catálogo de produtos","Seção de material de apoio","Contato e solicitação de ligação"],
    },
  },
  {
    key: "registro-compras",
    category: "systems",
    image: registroCompras,
    tech: ["PHP","MVC","MySQL","JavaScript","Bootstrap"],
    title: { es: "Sistema de Registro de Compras", en: "Purchase Registration System", pt: "Sistema de Registro de Compras" },
    alt: { es: "sistema de registro de compras", en: "purchase registration system", pt: "sistema de registro de compras" },
    summary: { es: "Sistema web para agilizar y tener un registro sobre las compras que se hace en una empresa.", en: "Web system to speed up and keep track of company purchases.", pt: "Sistema web para agilizar e registrar as compras de uma empresa." },
    features: {
      es: ["Control de acceso","Registro de compras","Gestión de proveedores, categorías y productos","Generación de reportes PDF","Dashboard de estadísticas","Registro de Auditoría"],
      en: ["Access control","Purchase records","Supplier, category and product management","PDF report generation","Statistics dashboard","Audit log"],
      pt: ["Controle de acesso","Registro de compras","Gestão de fornecedores, categorias e produtos","Geração de relatórios PDF","Dashboard de estatísticas","Registro de auditoria"],
    },
  },
  {
    key: "gestion-transporte",
    category: "systems",
    image: gestionTransporte,
    tech: ["PHP","API","React","MySQL","JavaScript"],
    title: { es: "Sistema de Gestión de Transporte", en: "Transportation Management System", pt: "Sistema de Gestão de Transporte" },
    alt: { es: "sistema de gestión de transporte", en: "transportation management system", pt: "sistema de gestão de transporte" },
    summary: { es: "Sistema web para empresas transportistas que permite gestionar sus operaciones de manera eficiente. Lo desarrollé como programador backend en Byma-ve Innovation; está en producción desde 2025, lo usan más de 10 usuarios y automatizó el seguimiento de cada paquete desde que el cliente lo entrega hasta que llega a su destino.", en: "Web system for transport companies that helps manage operations efficiently. I built it as a backend developer at Byma-ve Innovation; it has been in production since 2025, is used by more than 10 users, and automated the tracking of each package from customer drop-off to final destination.", pt: "Sistema web para empresas de transporte, permitindo gerenciar operações com eficiência. Desenvolvi como desenvolvedor backend na Byma-ve Innovation; está em produção desde 2025, é usado por mais de 10 usuários e automatizou o rastreamento de cada pacote desde a entrega pelo cliente até o destino final." },
    features: {
      es: ["Control de acceso","Registro de operaciones","Registro de Tarifarios por Clientes y Propio","Mensajería entre usuarios","Dashboard estadísticos","Consultas de seguimientos","Consultas de liquidaciones","Generación de reportes PDF y Excel"],
      en: ["Access control","Operation records","Rate management by clients and own fleet","User messaging","Statistics dashboard","Tracking queries","Settlement queries","PDF and Excel reports"],
      pt: ["Controle de acesso","Registro de operações","Gestão de tabelas de tarifas por clientes e frota própria","Mensageria entre usuários","Dashboard estatístico","Consultas de acompanhamento","Consultas de liquidações","Relatórios em PDF e Excel"],
    },
  },
  {
    key: "inventario",
    category: "systems",
    image: inventario,
    tech: ["React","Laravel","MySQL","JavaScript"],
    title: { es: "Sistema de Inventario con Sucursales", en: "Inventory System with Branches", pt: "Sistema de Inventário com Filiais" },
    alt: { es: "sistema de inventario con sucursales", en: "inventory system with branches", pt: "sistema de inventário com filiais" },
    summary: { es: "Sistema web para gestionar inventarios en empresas con múltiples sucursales.", en: "Web system to manage inventory in companies with multiple branches.", pt: "Sistema web para gerenciar estoques em empresas com múltiplas filiais." },
    features: {
      es: ["Control de acceso","Registros de Entradas y Salidas","Gestión de sucursales y productos","Generación de reportes PDF","Dashboard de estadísticas"],
      en: ["Access control","Inbound and outbound records","Branch and product management","PDF report generation","Statistics dashboard"],
      pt: ["Controle de acesso","Registro de entradas e saídas","Gestão de filiais e produtos","Geração de relatórios PDF","Dashboard de estatísticas"],
    },
  },
  {
    key: "convertidor-mp3",
    category: "tools",
    image: convertidorMp3,
    tech: ["Python"],
    title: { es: "Convertidor MP3", en: "MP3 Converter", pt: "Conversor MP3" },
    alt: { es: "convertidor mp3", en: "mp3 converter", pt: "conversor mp3" },
    summary: { es: "Aplicación para convertir urls de YouTube a MP3, con descarga directa.", en: "Application to convert YouTube URLs to MP3 with direct download.", pt: "Aplicativo para converter URLs do YouTube para MP3 com download direto." },
    features: {
      es: [],
      en: [],
      pt: [],
    },
  },
];
