# Portafolio Profesional — Matías Paillalef
### Full Stack Developer & Creative Designer

> Sitio web profesional de alto impacto visual diseñado con estética editorial, minimalista y tecnológica inspirada en estándares **Awwwards**. Construido desde cero sobre **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS 4** y **Motion**.

---

## 🚀 Características Principales

- **Dirección de Arte Editorial & Tecnológica:** Fondo oscuro premium (`#0B0B0D`), tipografía Geist Sans & Geist Mono de alto contraste, acentos en azul eléctrico (`#3B82F6`) y espacio negativo deliberado.
- **Arquitectura Server-First (Next.js 16 App Router):** Server Components por defecto para máxima velocidad, streaming y Core Web Vitals de primer nivel. Client Components aislados únicamente para animaciones e interacciones clave.
- **Galería Editorial de Proyectos:** Composición asimétrica, filtros por categorías en tiempo real y vista en mockups de navegadores modernos con degradados radiales dinámicos por proyecto.
- **Casos de Estudio Dinámicos (`/projects/[slug]`):** Páginas individuales con descripción, contexto y desafíos, soluciones técnicas implementadas, participación/rol, galería de capturas y navegación entre proyectos adyacentes.
- **Gestión 100% Tipada y Modular:** Todos los datos (perfil, proyectos, habilidades y trayectoria) residen en archivos TypeScript tipados en `src/data/`, sin necesidad de alterar código de componentes.
- **Capturas Reales y Placeholders Arquitectónicos:** Incorpora capturas reales confirmadas (ej. Delify en `https://delify.cl`) y un sistema de placeholders tipográficos y arquitectónicos sin inventar falsos proyectos.
- **SEO Técnico & Accesibilidad:** Generación automática de `sitemap.xml`, `robots.txt`, etiquetas Open Graph y Twitter Cards dinámicas, HTML5 semántico y respeto por `prefers-reduced-motion`.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router + Turbopack) |
| **Librería UI** | React 19 + TypeScript |
| **Estilos** | Tailwind CSS v4 + Variables CSS personalizadas |
| **Animaciones** | Motion (`motion/react`) |
| **Iconografía** | Lucide React + Componentes SVG propios para redes sociales |
| **Tipografía** | Geist Sans & Geist Mono (`next/font/google`) |
| **Optimización de Medios** | Next.js Image Optimization |

---

## 📂 Estructura del Proyecto

```text
portfolio/
├── public/
│   └── projects/                # Capturas reales y mockups organizados por slug
│       ├── delify/              # Capturas verificadas (cover.jpg, preview-1.jpg, preview-2.jpg)
│       ├── coopenae/
│       ├── agrisoft/
│       └── ...
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Layout raíz con Navbar, Footer y SEO
│   │   ├── page.tsx             # Home: Hero, Proyectos, Sobre Mí, Tecnologías, Contacto
│   │   ├── not-found.tsx        # Página 404 personalizada
│   │   ├── robots.ts            # Robots.txt dinámico
│   │   ├── sitemap.ts           # Sitemap.xml dinámico con todas las rutas
│   │   ├── globals.css          # Sistema de diseño, temas y utilidades Tailwind CSS 4
│   │   └── projects/[slug]/
│   │       └── page.tsx         # Caso de estudio dinámico de cada proyecto
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx       # Navegación sticky con indicador en vivo y drawer móvil
│   │   │   └── Footer.tsx       # Pie de página editorial con enlace a redes y vuelta arriba
│   │   ├── sections/
│   │   │   ├── Hero.tsx         # Hero principal con reloj local de Chile (CLT) y CTAs
│   │   │   ├── FeaturedProjects.tsx # Galería editorial con filtrado interactivo
│   │   │   ├── AboutMe.tsx      # Narrativa profesional, pilares y línea de tiempo
│   │   │   ├── TechStack.tsx    # Tecnologías agrupadas por categoría
│   │   │   └── Contact.tsx      # Cierre visual con copia de correo y formulario
│   │   └── ui/
│   │       ├── Icons.tsx        # Iconos SVG puros para GitHub y LinkedIn
│   │       ├── ProjectVisual.tsx # Renderizador de capturas reales o visuales arquitectónicos
│   │       └── ScrollToTop.tsx  # Botón de retorno suave
│   ├── data/
│   │   ├── profile.ts           # Datos personales, disponibilidad, bio y contacto
│   │   ├── projects.ts          # Inventario completo y tipado de proyectos
│   │   ├── skills.ts            # Agrupaciones de habilidades técnicas
│   │   └── experience.ts        # Línea de tiempo profesional editable
│   └── types/
│       └── index.ts             # Tipos e interfaces de TypeScript
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 💻 Inicio Rápido en Desarrollo

### 1. Requisitos
- Node.js 20+
- npm 10+

### 2. Instalación de dependencias
```bash
npm install
```

### 3. Ejecutar servidor local
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🎨 Cómo Personalizar Contenidos

### Modificar Proyectos
Edita el archivo:
```typescript
// src/data/projects.ts
```
Cada proyecto cuenta con una estructura tipada que incluye:
- `slug`: Identificador único de URL (ej. `coopenae`).
- `title`, `client`, `year`, `category`.
- `tagline`, `description`.
- `role`, `responsibilities` (array).
- `technologies` (array).
- `liveUrl` (opcional, solo URLs públicas verificadas).
- `challenge`, `solution`, `technicalHighlights`.
- `metrics` (opcional, solo datos verificados).
- `accentColor` (código HEX para el aura luminosa de la tarjeta).

### Incorporar Capturas de Proyectos
Para agregar capturas reales a cualquier proyecto:
1. Guarda la imagen en la carpeta correspondiente:
   `public/projects/[slug]/cover.jpg`
   `public/projects/[slug]/preview-1.jpg`
   `public/projects/[slug]/preview-2.jpg`
2. En `src/data/projects.ts`, asegúrate de que el campo `coverImage` apunte a tu imagen (ej. `"/projects/[slug]/cover.jpg"`).

### Modificar Perfil, Contacto y Disponibilidad
Edita:
```typescript
// src/data/profile.ts
```
- Cambia tu correo electrónico (`contact.email`), perfiles de GitHub y LinkedIn.
- Modifica el estado de disponibilidad (`status: 'available' | 'limited' | 'busy'`).

### Modificar Tecnologías y Línea de Tiempo
- Tecnologías: `src/data/skills.ts`
- Trayectoria y experiencia: `src/data/experience.ts`

---

## 🏗️ Validación y Despliegue en Producción

### Validar Linting de TypeScript / ESLint
```bash
npm run lint
```

### Generar Build de Producción
```bash
npm run build
```

### Probar Build Localmente
```bash
npm run start
```

### Despliegue en Vercel
Este proyecto está 100% optimizado para despliegue sin configuración adicional en **Vercel**:
1. Conecta tu repositorio de GitHub / GitLab.
2. Vercel detectará automáticamente Next.js 16 con App Router.
3. El build se ejecutará y generará todas las rutas estáticas prerenderizadas.
