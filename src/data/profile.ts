import { ProfileData } from "@/types";

export const profileData: ProfileData = {
  name: "Matías Paillalef",
  role: "Full Stack Developer & Creative Designer",
  headline: "Transformo ideas en experiencias digitales.",
  subtitle:
    "Full Stack Developer & Creative Designer. Diseño y desarrollo soluciones digitales donde la tecnología, el rendimiento y la experiencia de usuario se encuentran.",
  bio: [
    "Soy diseñador gráfico de formación y desarrollador web especializado en Frontend y Full Stack con más de 10 años de trayectoria.",
    "Combino la precisión visual y el criterio editorial del diseño con la solidez de la ingeniería de software para construir plataformas web, aplicaciones interactivas y sistemas digitales que destacan por su rendimiento, arquitectura limpia y experiencia de usuario.",
    "A lo largo de mi carrera he colaborado en agencias, startups y proyectos corporativos de alta exigencia, abordando desde arquitecturas Headless y aplicaciones con Next.js hasta desarrollo a medida sobre WordPress, plataformas de comercio electrónico y despliegues en infraestructura cloud.",
  ],
  location: {
    city: "Talca",
    region: "Maule",
    country: "Chile",
    timezone: "America/Santiago", // GMT-3 / CLT
  },
  availability: {
    status: "available", // 'available' | 'limited' | 'busy'
    label: "Disponible para proyectos seleccionados",
    description: "Abierto a nuevos desarrollos freelance, consultorías técnicas o posiciones senior remotas.",
  },
  experienceYears: 10,
  contact: {
    // Reemplaza con tus datos reales de contacto
    email: "matiaspaillalef@gmail.com",
    github: "https://github.com/matiaspaillalef",
    linkedin: "https://linkedin.com/in/matiaspaillalef",
  },
  stats: [
    {
      value: "+10",
      label: "Años de Experiencia",
      detail: "Desarrollo y diseño digital",
    },
    {
      value: "+40",
      label: "Proyectos Entregados",
      detail: "Web apps, sitios corporativos y plataformas",
    },
    {
      value: "100%",
      label: "Enfoque Integral",
      detail: "De la conceptualización UI/UX al despliegue",
    },
    {
      value: "CLT",
      label: "Talca, Chile",
      detail: "Zona horaria UTC-3 / Remoto global",
    },
  ],
};
