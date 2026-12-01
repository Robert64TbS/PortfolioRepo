import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/ui';

import avatar from '../assets/images/avatar.png';
import iconDev from '../assets/images/icon-dev.svg';
import iconDb from '../assets/images/icon-design.svg';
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
    'Soy desarrollador de software enfocado en backend con PHP, Laravel y MySQL, con experiencia profesional desde 2023. Actualmente doy soporte y mantenimiento al sistema del Programa Nacional “A Comer Pescado”, utilizado en las 26 regiones del Perú.',
    'He desarrollado sistemas de gestión de transporte, compras e inventario, integrando servicios como Amazon S3 y la API de Google Drive. Me enfoco en entregar a tiempo, escribir código mantenible y adaptarme rápido a cada proyecto.',
  ],
  en: [
    'I am a backend-focused software developer working with PHP, Laravel and MySQL, with professional experience since 2023. I currently support and maintain the system of the “A Comer Pescado” National Program, used across all 26 regions of Peru.',
    'I have built transportation, purchasing and inventory management systems, integrating services such as Amazon S3 and the Google Drive API. I focus on delivering on time, writing maintainable code and adapting quickly to each project.',
  ],
  pt: [
    'Sou desenvolvedor de software focado em backend com PHP, Laravel e MySQL, com experiência profissional desde 2023. Atualmente dou suporte e manutenção ao sistema do Programa Nacional “A Comer Pescado”, utilizado nas 26 regiões do Peru.',
    'Desenvolvi sistemas de gestão de transporte, compras e estoque, integrando serviços como Amazon S3 e a API do Google Drive. Meu foco é entregar no prazo, escrever código de fácil manutenção e me adaptar rapidamente a cada projeto.',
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
    title: { es: 'Desarrollo web', en: 'Web development', pt: 'Desenvolvimento web' },
    text: {
      es: 'Uso tecnologías y servicios modernos para crear sitios web y aplicaciones web.',
      en: 'I use modern technologies and services to build websites and web applications.',
      pt: 'Uso tecnologias e serviços modernos para criar sites e aplicações web.',
    },
  },
  {
    icon: iconDb,
    title: { es: 'Bases de datos', en: 'Databases', pt: 'Bancos de dados' },
    text: {
      es: 'Diseño y gestión de bases de datos eficientes y seguras para cualquier aplicación.',
      en: 'I design and manage efficient and secure databases for any application.',
      pt: 'Projeto e gerencio bancos de dados eficientes e seguros para qualquer aplicação.',
    },
  },
  {
    icon: iconApi,
    title: { es: 'APIs e integraciones', en: 'APIs & integrations', pt: 'APIs e integrações' },
    text: {
      es: 'Conecto aplicaciones web con servicios externos como Amazon S3, la API de Google Drive y archivos del SIRE de SUNAT.',
      en: 'I connect web applications with external services such as Amazon S3, the Google Drive API and SUNAT SIRE files.',
      pt: 'Conecto aplicações web a serviços externos como Amazon S3, a API do Google Drive e arquivos do SIRE da SUNAT.',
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
  { name: 'Git', logo: logoGit },
  { name: 'AWS', logo: logoAws },
  { name: 'HTML5', logo: logoHtml },
  { name: 'CSS3', logo: logoCss },
  { name: 'Java', logo: logoJava },
  { name: 'Python', logo: logoPython },
];
