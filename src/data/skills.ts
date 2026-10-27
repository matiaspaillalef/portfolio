import { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    description:
      "Desarrollo de interfaces modernas, sistemas de diseño escalables, optimización de Core Web Vitals y arquitecturas componentizadas.",
    skills: [
      { name: "React", featured: true },
      { name: "Next.js", featured: true },
      { name: "TypeScript", featured: true },
      { name: "JavaScript (ES6+)", featured: true },
      { name: "Vue.js", featured: false },
      { name: "Nuxt", featured: false },
      { name: "Tailwind CSS", featured: true },
      { name: "HTML5 Semántico", featured: false },
      { name: "CSS3 / SASS", featured: false },
      { name: "Motion / Animaciones Web", featured: true },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description:
      "Construcción y consumo de servicios web, lógica de negocio robusta, modelado de bases de datos relacionales y autenticación.",
    skills: [
      { name: "PHP", featured: true },
      { name: "Node.js", featured: true },
      { name: "Express", featured: false },
      { name: "Laravel", featured: true },
      { name: "MySQL", featured: true },
      { name: "REST APIs", featured: true },
      { name: "Arquitectura Headless", featured: true },
    ],
  },
  {
    id: "cms-ecommerce",
    title: "CMS & eCommerce",
    description:
      "Desarrollo a medida sobre plataformas líderes, temas personalizados, plugins avanzados y experiencias de compra optimizadas.",
    skills: [
      { name: "WordPress (Custom Themes & Plugins)", featured: true },
      { name: "WooCommerce", featured: true },
      { name: "Shopify (Liquid & Theme Dev)", featured: true },
      { name: "Strapi (Headless CMS)", featured: false },
      { name: "Advanced Custom Fields (ACF Pro)", featured: true },
      { name: "Custom Post Types & Taxonomías", featured: false },
    ],
  },
  {
    id: "infrastructure",
    title: "Infraestructura & DevOps",
    description:
      "Gestión de servidores, integración continua, control de versiones y despliegue seguro en entornos de producción.",
    skills: [
      { name: "AWS (EC2, S3, RDS)", featured: true },
      { name: "Git & Flujos de Trabajo", featured: true },
      { name: "Servidores Linux (Ubuntu / Debian)", featured: false },
      { name: "Apache / Nginx", featured: false },
      { name: "CI / CD Pipelines", featured: false },
      { name: "Despliegues en Vercel & Cloud", featured: true },
    ],
  },
  {
    id: "design",
    title: "Diseño & UI/UX",
    description:
      "Formación en diseño gráfico aplicada al entorno digital: sistemas visuales, wireframing, prototipado interactivo y dirección de arte.",
    skills: [
      { name: "Figma (Design Systems & Auto-layout)", featured: true },
      { name: "Adobe Photoshop", featured: false },
      { name: "Adobe Illustrator", featured: false },
      { name: "Adobe XD", featured: false },
      { name: "Dirección de Arte & Composición", featured: true },
      { name: "Tipografía & Jerarquía Visual", featured: true },
    ],
  },
];
