import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/ui';

import avatar from '../assets/images/avatar.png';
import iconDev from '../assets/images/icon-dev.svg';
import iconWeb from '../assets/images/icon-design.svg';
import iconApi from '../assets/images/icon-app.svg';

import logoPhp from '../assets/images/logos/logo-php.svg';
import logoLaravel from '../assets/images/logos/logo-laravel.svg';
import logoMysql from '../assets/images/logos/logo-mysql.svg';
import logoJs from '../assets/images/logos/logo-js.svg';
import logoReact from '../assets/images/logos/logo-react.svg';
import logoHtml from '../assets/images/logos/logo-html5.svg';
import logoCss from '../assets/images/logos/logo-css3.svg';
import logoGit from '../assets/images/logos/logo-git.svg';
import logoAws from '../assets/images/logos/logo-aws.svg';
import logoJava from '../assets/images/logos/logo-java.svg';
import logoPython from '../assets/images/logos/logo-python.svg';
import logoAstro from '../assets/images/logos/logo-astro.svg';
import logoNext from '../assets/images/logos/logo-nextjs.svg';

export const profile = {
  name: 'Roberth Torres Solano',
  shortName: 'Roberth Torres',
  avatar,
  email: 'tsroberth64@gmail.com',
  whatsapp: 'https://wa.me/51936114533',
  linkedin: 'https://www.linkedin.com/in/roberth-giancarlo-torres-solano/',
  github: 'https://github.com/Robert64TbS',
  cv: 'docs/Curriculum_Vitae.pdf',
  /** Endpoint de Formspree del formulario de contacto. */
  formEndpoint: 'https://formspree.io/f/xanjlbgl',
};

export const about: Localized<string[]> = {
  es: [
    'Soy desarrollador de software enfocado en backend con PHP, Laravel y MySQL, con experiencia profesional desde 2023. Trabajo en el Programa Nacional “A Comer Pescado”, donde mantengo su sistema, usado en las 26 regiones del Perú, y desarrollé el sistema de eventos y el nuevo cronograma público de ferias.',
    'También fundé InsCode, mi emprendimiento de desarrollo web, donde hago webs corporativas, tiendas online y sistemas a medida con Astro, Next.js y React. Antes desarrollé sistemas de gestión de transporte, compras e inventario, integrando servicios como Amazon S3 y la API de Google Drive. Me enfoco en entregar a tiempo, escribir código mantenible y adaptarme rápido a cada proyecto.',
  ],
  en: [
    'I am a backend-focused software developer working with PHP, Laravel and MySQL, with professional experience since 2023. I work at the “A Comer Pescado” National Program, where I maintain its system, used across all 26 regions of Peru, and built the events system and the new public fair schedule.',
    'I also founded InsCode, my web development venture, where I build corporate websites, online stores and custom systems with Astro, Next.js and React. Before that I built transportation, purchasing and inventory management systems, integrating services such as Amazon S3 and the Google Drive API. I focus on delivering on time, writing maintainable code and adapting quickly to each project.',
  ],
  pt: [
    'Sou desenvolvedor de software focado em backend com PHP, Laravel e MySQL, com experiência profissional desde 2023. Trabalho no Programa Nacional “A Comer Pescado”, onde mantenho seu sistema, usado nas 26 regiões do Peru, e desenvolvi o sistema de eventos e o novo cronograma público de feiras.',
    'Também fundei a InsCode, meu empreendimento de desenvolvimento web, onde faço sites corporativos, lojas online e sistemas sob medida com Astro, Next.js e React. Antes desenvolvi sistemas de gestão de transporte, compras e estoque, integrando serviços como Amazon S3 e a API do Google Drive. Meu foco é entregar no prazo, escrever código de fácil manutenção e me adaptar rapidamente a cada projeto.',
  ],
};

export interface Service {
  icon: ImageMetadata;
  title: Localized;
  text: Localized;
}

export const services: Service[] = [
  {
    icon: iconDev,
    title: { es: 'Sistemas a medida', en: 'Custom systems', pt: 'Sistemas sob medida' },
    text: {
      es: 'Desarrollo sistemas internos con PHP, Laravel y MySQL: control de acceso, registros, reportes en PDF y Excel, y dashboards, con bases de datos bien diseñadas.',
      en: 'I build internal systems with PHP, Laravel and MySQL: access control, records, PDF and Excel reports, and dashboards, on well-designed databases.',
      pt: 'Desenvolvo sistemas internos com PHP, Laravel e MySQL: controle de acesso, registros, relatórios em PDF e Excel e dashboards, com bancos de dados bem projetados.',
    },
  },
  {
    icon: iconWeb,
    title: { es: 'Webs y tiendas online', en: 'Websites & online stores', pt: 'Sites e lojas online' },
    text: {
      es: 'Creo webs corporativas, tiendas online y páginas con reservas usando Astro y Next.js: rápidas y pensadas para verse bien en el celular.',
      en: 'I create corporate websites, online stores and booking pages with Astro and Next.js: fast and designed to look great on mobile.',
      pt: 'Crio sites corporativos, lojas online e páginas com reservas usando Astro e Next.js: rápidos e pensados para ficar bem no celular.',
    },
  },
  {
    icon: iconApi,
    title: { es: 'APIs e integraciones', en: 'APIs & integrations', pt: 'APIs e integrações' },
    text: {
      es: 'Creo APIs en PHP y conecto sistemas con servicios externos como Amazon S3, la API de Google Drive y los archivos del SIRE de SUNAT.',
      en: 'I build PHP APIs and connect systems with external services such as Amazon S3, the Google Drive API and SUNAT SIRE files.',
      pt: 'Crio APIs em PHP e conecto sistemas a serviços externos como Amazon S3, a API do Google Drive e os arquivos do SIRE da SUNAT.',
    },
  },
];

/** Ordenadas por relevancia para el perfil backend. */
export const skills: { name: string; logo: ImageMetadata }[] = [
  { name: 'PHP', logo: logoPhp },
  { name: 'Laravel', logo: logoLaravel },
  { name: 'MySQL', logo: logoMysql },
  { name: 'JavaScript', logo: logoJs },
  { name: 'React', logo: logoReact },
  { name: 'Astro', logo: logoAstro },
  { name: 'Next.js', logo: logoNext },
  { name: 'Git', logo: logoGit },
  { name: 'AWS', logo: logoAws },
  { name: 'HTML5', logo: logoHtml },
  { name: 'CSS3', logo: logoCss },
  { name: 'Java', logo: logoJava },
  { name: 'Python', logo: logoPython },
];
