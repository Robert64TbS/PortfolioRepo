// Generado desde el antiguo content-data.js. Fuente única: editar aquí.
import sistemaPNACP from '../assets/images/portafolio/SistemaPNACP.png';
import registroCompras from '../assets/images/portafolio/RegistroCompras.png';
import gestionTransporte from '../assets/images/portafolio/GestionTransporte.png';
import inventario from '../assets/images/portafolio/Inventario.png';
import ecommerce from '../assets/images/portafolio/Ecommerce.png';
import convertidorMp3 from '../assets/images/portafolio/ConvertidorMp3.png';
import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/ui';

export type ProjectCategory = 'web' | 'tools';

export const projectCategories: { id: ProjectCategory; label: Localized }[] = [
  { id: 'web', label: { es: 'Desarrollo Web', en: 'Web Development', pt: 'Desenvolvimento Web' } },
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
    category: "web",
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
    key: "registro-compras",
    category: "web",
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
    category: "web",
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
    category: "web",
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
    key: "ecommerce",
    category: "web",
    image: ecommerce,
    tech: ["React","Laravel","MySQL","JavaScript"],
    title: { es: "Ecommerce", en: "E-commerce", pt: "E-commerce" },
    alt: { es: "sistema de ecommerce", en: "e-commerce system", pt: "sistema de e-commerce" },
    summary: { es: "Ecommerce con gestión de productos y carrito de compra redirigido a whatsapp.", en: "E-commerce with product management and cart redirect to WhatsApp.", pt: "E-commerce com gestão de produtos e carrinho de compras redirecionado para o WhatsApp." },
    features: {
      es: ["Control de acceso administrativo","Gestión de productos y categorías","Carrito de Compras"],
      en: ["Admin access control","Product and category management","Shopping cart"],
      pt: ["Controle de acesso administrativo","Gestão de produtos e categorias","Carrinho de compras"],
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
