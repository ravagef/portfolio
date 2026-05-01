export const about = `Estudiante apasionado de TIC con experiencia en desarrollo de software, computación en la nube y ciberseguridad. Dominio de C++, Python y tecnologías web, con enfoque en sistemas eficientes y seguros. Experiencia en front‑end y back‑end, optimización de sistemas y colaboración con equipos multidisciplinarios. Nacido en EUA. , criado en México.`;

export const experience = [
  {
    slug: 'talentech-cocoa',
    title: 'Programador y Diseñador UX/UI · TALENTECH / COCOA',
    subtitle: '2023–2024 · México · Países Bajos · Estados Unidos',
    details: 'Diseñé e implementé aplicaciones web en React para monitoreo de energía solar. Creé componentes reutilizables con Tailwind, sistemas de diseño en Figma y validé flujos con stakeholders. Agregué vistas en tiempo real, filtros y exportación. Optimizé el bundle y mejoré el rendimiento percibido en dispositivos móviles.',
    languages: ['javascript'],
    tools: ['react', 'tailwind', 'figma'],
    outcomes: ['Mejoras en tiempos de carga', 'Kit de UI documentado en Figma', 'Mayor interacción con los tableros']
  },
  {
    slug: 's-a-concrete',
    title: 'Web Developer · S & A CONCRETE',
    subtitle: '2024 · Estados Unidos',
    details: 'Construí un sitio de marketing y portal de clientes con Laravel y Tailwind. Implementé captura de leads, cotizaciones y gestión de contenido. Plantillas Blade limpias y formularios mejorados con JS. Biblioteca de componentes en Figma para alinear diseño e ingeniería. Mejoré autenticación y validación.',
    languages: ['javascript'],
    tools: ['laravel', 'tailwind', 'figma'],
    outcomes: ['Más leads capturados', 'Mejor gobernanza de contenido']
  },
  {
    slug: 'sanomango',
    title: 'Desarrollador Full-Stack · SANOMANGO',
    subtitle: '2026 · Guanajuato, México',
    details: 'Construí una plataforma completa de pedidos en línea para un restaurante en Acámbaro, Guanajuato. Diseñé el sistema de menú con categorías dinámicas y productos altamente personalizables (sándwiches, smoothies, ensaladas y más). Integré Stripe para pagos con tarjeta y soporte para transferencias bancarias con manejo de webhooks. Desarrollé una interfaz para el personal, modo kiosco para pedidos en tienda, programa de lealtad con puntos canjeables y un panel de administración completo. Configuré políticas RLS en Supabase y cron jobs en Vercel para limpieza automatizada de pedidos.',
    languages: ['typescript'],
    tools: ['nextjs', 'react', 'tailwind'],
    outcomes: ['Flujo de pedidos completo con pagos Stripe', 'Interfaces de admin, kiosco y personal', 'Programa de lealtad con canje de puntos'],
    link: 'https://www.sanomango.com'
  },
  {
    slug: 'smibeltran',
    title: 'Desarrollador Full-Stack · SMI BELTRÁN',
    subtitle: '2026 · Guanajuato, México',
    details: 'Diseñé y desarrollé un sitio web de marketing bilingüe (español/inglés) para una empresa metalmecánica industrial con más de 50 años de experiencia. Mostré servicios como maquinado de precisión, fabricación de engranes y proyectos de gran formato. Implementé SEO completo: sitemap XML, robots.txt, esquema JSON-LD de negocio local, imágenes Open Graph y URLs canónicas. Integré Formspree para manejo de formularios de contacto sin servidor.',
    languages: ['typescript'],
    tools: ['nextjs', 'react', 'tailwind'],
    outcomes: ['Sitio bilingüe con i18n personalizado', 'SEO optimizado con datos estructurados', 'Desplegado y en vivo en Vercel'],
    link: 'https://smibeltran.com'
  },
  {
    slug: 'semillas-la-central',
    title: 'Desarrollador Full-Stack · SEMILLAS LA CENTRAL',
    subtitle: '2026 · Guanajuato, México',
    details: 'Desarrollé una plataforma de e-commerce completa para un distribuidor mayorista de alimentos a granel en la Central de Abasto de la Ciudad de México, empresa con historia desde 1985. Construí un catálogo de productos en 6 categorías con búsqueda avanzada y filtros. Implementé un carrito con estado persistente y un flujo de solicitud de cotización como punto central de conversión del negocio. Creé un panel de administración para gestionar categorías, productos, colecciones y solicitudes entrantes. Integré Supabase para autenticación y base de datos, Cloudinary para optimización de imágenes y Vercel Analytics.',
    languages: ['typescript'],
    tools: ['nextjs', 'react', 'tailwind'],
    outcomes: ['Catálogo e-commerce con flujo de cotización', 'Panel admin para gestión completa de contenido', 'Integración de Supabase + Cloudinary + Vercel'],
    link: 'https://semillaslacentral.com'
  },
];

export const projects = [
  {
    slug: 'gestion-de-riesgos-2024',
    title: 'Análisis de Datos y Gestión de Riesgos (2024)',
    subtitle: 'Evaluación de riesgos con Python/Excel; tableros en Power BI.',
    problem: 'Identificar vulnerabilidades y brechas de cumplimiento en redes.',
    details: 'Se limpiaron datos de escaneos de red con Python y se agregaron en modelos de Excel. Se crearon dashboards en Power BI con DAX para severidad, MTTR y estado de remediación. Exportaciones semanales y actualización automática.',
    languages: ['python'],
    tools: ['excel', 'powerbi'],
    outcomes: ['Riesgos priorizados por severidad', 'Dashboards para KPIs']
  },
  {
    slug: 'aws-cloud-2025',
    title: 'Implementación en AWS (2025)',
    subtitle: 'Sistema en la nube con cumplimiento y monitoreo.',
    problem: 'Simular un entorno corporativo seguro y conforme.',
    details: 'Provisioné plantillas de IaC, configuré IAM de mínimo privilegio y métricas/alertas en CloudWatch. Documenté modelos de amenazas y pruebas de respaldo/restauración.',
    tools: ['aws'],
    outcomes: ['Políticas IAM de mínimo privilegio', 'Monitoreo con CloudWatch']
  },
  {
    slug: 'proyectos-web',
    title: 'Proyectos de desarrollo web',
    subtitle: 'Frontend y full‑stack.',
    details: 'Trabajé con múltiples frameworks —Angular, Vue, Laravel, React y Next.js— manteniendo código consistente y mantenible. Server components, optimización de imágenes e ISR; integraciones con APIs de terceros. Para estilos, uso Bootstrap y Tailwind para UIs responsivas. CI/CD, pruebas y linting para calidad continua.',
    languages: ['typescript', 'javascript'],
    tools: ['angular', 'vue', 'laravel', 'react', 'nextjs', 'bootstrap', 'tailwind']
  },
  {
    slug: 'bases-de-datos',
    title: 'Proyectos de Bases de Datos',
    subtitle: 'Modelado, consultas e integración de capas de datos.',
    details: 'Diseñé esquemas, consultas complejas e integraciones entre sistemas. Experiencia en relacionales y documentos, migraciones e indexación. Construí capas de acceso a datos y modelos ORM cuando fue adecuado.',
    tools: ['mysql', 'mongodb', 'sqlserver'],
    outcomes: ['Consultas e índices eficientes', 'Backups y migraciones confiables']
  },
  {
    slug: 'unity-blender',
    title: 'Unity/Blender (2D/3D)',
    subtitle: 'Medios interactivos y gráficos.',
    details: 'Modelé y texturicé assets 3D en Blender y prototipé juegos 2D/3D en Unity para proyectos educativos en la universidad. Implementé bucles de juego, iluminación y movimiento de cámara. Disfruté mucho explorar el desarrollo de videojuegos y experiencias interactivas.',
    tools: ['blender', 'unity']
  },
  {
    slug: 'tensorflow-vision',
    title: 'Reconocimiento de Imágenes con TensorFlow',
    subtitle: 'ML para visión y análisis de datos.',
    details: 'Entrené CNNs para clasificación; aumentación de datos y evaluación con matrices de confusión y curvas ROC.',
    languages: ['python'],
    tools: ['tensorflow']
  },
  
];

export const education = [
  { title: 'TSU en TIC · Universidad Tecnológica de León', subtitle: '2022–2024 · Guanajuato, México' },
  { title: 'Ingeniería en TIC · Universidad Tecnológica de León', subtitle: '2024–2026 · Guanajuato, México' },
];

export const skills = [
  { title: 'Desarrollo web', subtitle: 'Next.js, React, TypeScript' },
  { title: 'Python', subtitle: 'Datos, scripting' },
  { title: 'C++', subtitle: 'Algoritmos, sistemas' },
  { title: 'Diseño UX/UI', subtitle: 'Wireframes, prototipos' },
  { title: 'Pensamiento crítico', subtitle: 'Resolución de problemas' },
  { title: 'Liderazgo', subtitle: 'Colaboración de equipos' },
];

export const languages = [
  { title: 'Inglés', subtitle: 'Nativo' },
  { title: 'Español', subtitle: 'Nativo/Bilingüe' },
  { title: 'Francés', subtitle: 'Básico' },
];

