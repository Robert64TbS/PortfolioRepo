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
    'Soy desarrollador de software con enfoque backend (PHP, Laravel y MySQL) y experiencia profesional desde 2023. En el Programa Nacional “A Comer Pescado” mantengo y mejoro el sistema que usan más de 20 personas en las 26 regiones del Perú, y desarrollé el sistema de eventos y el nuevo cronograma público de ferias.',
    'En 2026 fundé InsCode, mi emprendimiento de desarrollo web, donde hago webs corporativas y sistemas a medida con Astro, Next.js y React. También desarrollé sistemas de transporte, compras e inventario; el de transporte está en producción desde 2025 y automatiza el seguimiento de paquetes.',
    'Me gusta entender bien el problema antes de escribir código y dejar sistemas fáciles de mantener. Si tienes un proyecto en mente, escríbeme.',
  ],
  en: [
    'I am a software developer with a backend focus (PHP, Laravel and MySQL) and professional experience since 2023. At the “A Comer Pescado” National Program I maintain and improve the system used by more than 20 people across all 26 regions of Peru, and I built the events system and the new public fair schedule.',
    'In 2026 I founded InsCode, my web development venture, where I build corporate websites and custom systems with Astro, Next.js and React. I have also built transportation, purchasing and inventory systems; the transportation one has been in production since 2025 and automates package tracking.',
    'I like to understand the problem well before writing code and to leave systems that are easy to maintain. If you have a project in mind, get in touch.',
  ],
  pt: [
    'Sou desenvolvedor de software com foco em backend (PHP, Laravel e MySQL) e experiência profissional desde 2023. No Programa Nacional “A Comer Pescado” mantenho e melhoro o sistema usado por mais de 20 pessoas nas 26 regiões do Peru, e desenvolvi o sistema de eventos e o novo cronograma público de feiras.',
    'Em 2026 fundei a InsCode, meu empreendimento de desenvolvimento web, onde faço sites corporativos e sistemas sob medida com Astro, Next.js e React. Também desenvolvi sistemas de transporte, compras e estoque; o de transporte está em produção desde 2025 e automatiza o rastreamento de encomendas.',
    'Gosto de entender bem o problema antes de escrever código e de entregar sistemas fáceis de manter. Se você tem um projeto em mente, fale comigo.',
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
      es: 'Desarrollo sistemas internos con PHP, Laravel y MySQL: login y permisos, registros, reportes en PDF y Excel, y dashboards.',
      en: 'I build internal systems with PHP, Laravel and MySQL: login and permissions, records, PDF and Excel reports, and dashboards.',
      pt: 'Desenvolvo sistemas internos com PHP, Laravel e MySQL: login e permissões, registros, relatórios em PDF e Excel e dashboards.',
    },
  },
  {
    icon: iconWeb,
    title: { es: 'Webs corporativas', en: 'Corporate websites', pt: 'Sites corporativos' },
    text: {
      es: 'Creo webs corporativas y landing pages con Astro y Next.js: rápidas y pensadas para verse bien en el celular.',
      en: 'I create corporate websites and landing pages with Astro and Next.js: fast and designed to look great on mobile.',
      pt: 'Crio sites corporativos e landing pages com Astro e Next.js: rápidos e pensados para ficar bem no celular.',
    },
  },
  {
    icon: iconApi,
    title: { es: 'APIs e integraciones', en: 'APIs & integrations', pt: 'APIs e integrações' },
    text: {
      es: 'Creo APIs en PHP y conecto sistemas con servicios externos como Amazon S3, la API de Google Drive y los archivos del SIRE de SUNAT.',
      en: 'I build PHP APIs and connect systems with external services such as Amazon S3, the Google Drive API and SIRE files from SUNAT (Peru’s tax authority).',
      pt: 'Crio APIs em PHP e conecto sistemas a serviços externos como Amazon S3, a API do Google Drive e os arquivos do SIRE da SUNAT (a receita federal peruana).',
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
