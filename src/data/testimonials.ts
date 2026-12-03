// Generado desde el antiguo content-data.js. Fuente única: editar aquí.
import avatarHombre from '../assets/images/avatar-hombre.jpg';
import avatarMujer from '../assets/images/avatar-mujer.jpg';
import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/ui';

export interface Testimonial {
  name: string;
  avatar: ImageMetadata;
  role: Localized;
  text: Localized;
}

export const testimonials: Testimonial[] = [
  {
    name: "Cristian Vega",
    avatar: avatarHombre,
    role: { es: "Gerente General, Byma-ve Innovation", en: "General Manager, Byma-ve Innovation", pt: "Gerente Geral, Byma-ve Innovation" },
    text: { es: "Roberth fue contratado para desarrollar un sistema de gestión de transporte el cual incluía la creación de una base de datos y la implementación de servicios para guardar archivos, en el cual se desempeñó y adaptó al proyecto con gran facilidad.", en: "Roberth was hired to develop a transportation management system that included database creation and file storage services. He did the work and adapted to the project with great ease.", pt: "Roberth foi contratado para desenvolver um sistema de gestão de transporte que incluía a criação de banco de dados e a implementação de serviços para armazenar arquivos. Ele realizou o trabalho e se adaptou ao projeto com grande facilidade." },
  },
  {
    name: "Carola Gamio",
    avatar: avatarMujer,
    role: { es: "Gerente General, PROEMCO S.A.C.", en: "General Manager, PROEMCO S.A.C.", pt: "Gerente Geral, PROEMCO S.A.C." },
    text: { es: "Roberth nos ayudó a crear un sistema de registro de compras, con la generación de reportes en PDF, control de acceso, gestión de proveedores y productos, y un dashboard de estadísticas. Su trabajo fue excepcional y cumplió con todas nuestras expectativas.", en: "Roberth helped us build a purchase registration system with PDF report generation, access control, supplier and product management, and a statistics dashboard. His work was exceptional and met all our expectations.", pt: "Roberth nos ajudou a criar um sistema de registro de compras com geração de relatórios em PDF, controle de acesso, gestão de fornecedores e produtos, e um dashboard de estatísticas. Seu trabalho foi excepcional e atendeu a todas as nossas expectativas." },
  },
];
