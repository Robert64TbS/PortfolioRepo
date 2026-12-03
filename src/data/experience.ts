// Fuente única de la experiencia laboral: editar aquí.
import type { Localized } from '../i18n/ui';

/** Etapa dentro de una misma empresa (p. ej. varios periodos en Byma-ve). */
export interface ExperienceStage {
  period: Localized;
  text: Localized;
}

export interface Experience {
  company: string;
  /** Sitio web de la empresa; si existe, el nombre se muestra como enlace. */
  url?: string;
  role: Localized;
  period: Localized;
  text: Localized;
  /** Si existe, se listan las etapas debajo del texto, con su periodo cada una. */
  stages?: ExperienceStage[];
}

export const experience: Experience[] = [
  {
    company: "InsCode",
    url: "https://inscode.pe/",
    role: { es: "Fundador y Desarrollador", en: "Founder and Developer", pt: "Fundador e Desenvolvedor" },
    period: { es: "Nov 2026 — Presente", en: "Nov 2026 — Present", pt: "Nov 2026 — Presente" },
    text: { es: "Fundé InsCode, un emprendimiento de desarrollo web y software a medida: webs corporativas, tiendas online, sistemas de reservas, sistemas internos y asistentes de WhatsApp con IA, hechos con Astro, Next.js, React y TypeScript. Empezamos en noviembre de 2026 con nuestro primer cliente, InkaToys, y desde entonces hemos entregado sitios para clientes en Perú y España.", en: "I founded InsCode, a custom web and software development venture: corporate websites, online stores, booking systems, internal systems and AI-powered WhatsApp assistants, built with Astro, Next.js, React and TypeScript. We started in November 2026 with our first client, InkaToys, and have since delivered websites for clients in Peru and Spain.", pt: "Fundei a InsCode, um empreendimento de desenvolvimento web e software sob medida: sites corporativos, lojas online, sistemas de reservas, sistemas internos e assistentes de WhatsApp com IA, feitos com Astro, Next.js, React e TypeScript. Começamos em novembro de 2026 com nosso primeiro cliente, a InkaToys, e desde então entregamos sites para clientes no Peru e na Espanha." },
  },
  {
    company: "Programa Nacional \"A Comer Pescado\"",
    role: { es: "Programador", en: "Programmer", pt: "Programador" },
    period: { es: "Ago 2025 — Presente", en: "Aug 2025 — Present", pt: "Ago 2025 — Presente" },
    text: { es: "Doy soporte y mantenimiento al Sistema PNACP, hecho en PHP puro y MySQL y usado por más de 20 usuarios en las 26 regiones del Perú. Corregí errores de datos y de flujo al guardar y editar registros. Además desarrollé el Sistema de Eventos PNACP, para la inscripción, el control de asistencia y los sorteos de los eventos, y el nuevo cronograma público de ferias con Astro y una API en PHP.", en: "I support and maintain the PNACP System, built in pure PHP and MySQL and used by more than 20 users across all 26 regions of Peru. I fixed data and workflow errors when saving and editing records. I also built the PNACP Events System, for event registration, attendance control and raffles, and the new public fair schedule with Astro and a PHP API.", pt: "Presto suporte e manutenção ao Sistema PNACP, feito em PHP puro e MySQL e usado por mais de 20 usuários nas 26 regiões do Peru. Corrigi erros de dados e de fluxo ao salvar e editar registros. Também desenvolvi o Sistema de Eventos PNACP, para inscrição, controle de presença e sorteios dos eventos, e o novo cronograma público de feiras com Astro e uma API em PHP." },
  },
  {
    company: "Byma-ve Innovation",
    role: { es: "Programador Backend", en: "Backend Developer", pt: "Desenvolvedor Backend" },
    period: { es: "Feb 2023 — Dic 2025", en: "Feb 2023 — Dec 2025", pt: "Fev 2023 — Dez 2025" },
    text: { es: "Trabajé en el backend de los sistemas de la empresa en tres etapas; las dos últimas, en remoto y en paralelo a otros puestos.", en: "I worked on the backend of the company's systems in three stages; the last two remotely and in parallel with other positions.", pt: "Trabalhei no backend dos sistemas da empresa em três etapas; as duas últimas, de forma remota e em paralelo a outros cargos." },
    stages: [
      {
        period: { es: "Jun 2025 — Dic 2025", en: "Jun 2025 — Dec 2025", pt: "Jun 2025 — Dez 2025" },
        text: { es: "Desarrollé nuevas funcionalidades y di soporte a los sistemas de la empresa, con trabajo por objetivos.", en: "I developed new features and supported the company's systems, working by goals.", pt: "Desenvolvi novas funcionalidades e dei suporte aos sistemas da empresa, com trabalho por objetivos." },
      },
      {
        period: { es: "Dic 2023 — Nov 2024", en: "Dec 2023 — Nov 2024", pt: "Dez 2023 — Nov 2024" },
        text: { es: "Desarrollé el backend de Bytransload 2.0, incluida la base de datos y la carga y gestión automatizada de archivos en Amazon S3.", en: "I built the backend of Bytransload 2.0, including the database and automated file upload and management on Amazon S3.", pt: "Desenvolvi o backend do Bytransload 2.0, incluindo o banco de dados e o envio e gerenciamento automatizado de arquivos no Amazon S3." },
      },
      {
        period: { es: "Feb 2023 — Sep 2023", en: "Feb 2023 — Sep 2023", pt: "Fev 2023 — Set 2023" },
        text: { es: "Lideré el desarrollo backend de Bytransload, sistema de gestión de transporte: diseñé y optimicé la base de datos e integré la API de Google Drive.", en: "I led backend development of Bytransload, a transportation management system: I designed and optimized the database and integrated the Google Drive API.", pt: "Liderei o desenvolvimento backend do Bytransload, sistema de gestão de transporte: projetei e otimizei o banco de dados e integrei a API do Google Drive." },
      },
    ],
  },
  {
    company: "PROEMCO S.A.C.",
    role: { es: "Desarrollador de Software Independiente", en: "Independent Software Developer", pt: "Desenvolvedor de Software Independente" },
    period: { es: "Oct 2024 — Nov 2024", en: "Oct 2024 — Nov 2024", pt: "Out 2024 — Nov 2024" },
    text: { es: "Desarrollé un sistema de compras con control de acceso, gestión de proveedores y productos, reportes en PDF y un dashboard de estadísticas, implementado en el servidor local de la empresa.", en: "I built a purchasing system with access control, supplier and product management, PDF reports and a statistics dashboard, deployed on the company's local server.", pt: "Desenvolvi um sistema de compras com controle de acesso, gestão de fornecedores e produtos, relatórios em PDF e um dashboard de estatísticas, implantado no servidor local da empresa." },
  },
  {
    company: "TRANSCORP INDUSTRIAL S.A.C.",
    role: { es: "Asistente de Sistemas y Monitoreo", en: "Systems and Monitoring Assistant", pt: "Assistente de Sistemas e Monitoramento" },
    period: { es: "Sep 2024 — Nov 2024", en: "Sep 2024 — Nov 2024", pt: "Set 2024 — Nov 2024" },
    text: { es: "Implementé un módulo que valida los archivos TXT del sistema SIRE de la SUNAT y mejoré módulos existentes del ERP POINTER.", en: "I implemented a module that validates TXT files from SUNAT's SIRE system and improved existing modules in the POINTER ERP.", pt: "Implementei um módulo que valida os arquivos TXT do sistema SIRE da SUNAT e melhorei módulos existentes do ERP POINTER." },
  },
  {
    company: "EVOLUCIÓN PERÚ",
    role: { es: "Programador Junior", en: "Junior Programmer", pt: "Programador Júnior" },
    period: { es: "Mar 2024 — Jul 2024", en: "Mar 2024 — Jul 2024", pt: "Mar 2024 — Jul 2024" },
    text: { es: "Desarrollé un sistema de Call Center para Crediscotia, incluida su base de datos.", en: "I built a Call Center system for Crediscotia, including its database.", pt: "Desenvolvi um sistema de Call Center para a Crediscotia, incluindo seu banco de dados." },
  },
];
