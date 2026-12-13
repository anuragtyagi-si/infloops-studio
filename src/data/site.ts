export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`;
export const email = 'si.anuragtyagi@gmail.com';
export const projects = [
  {
    id: 'infloop', number: '01', name: 'infloop', type: 'Product design & full-stack development',
    status: 'Live product demo', image: 'infloop',
    alt: 'Real infloop demo homepage showing Influence. In full loop. and the interactive campaign circuit.',
    description: 'An influencer campaign platform. A considered interface, an interactive 3D world, and a connected demo API — one system, one loop.',
    detail: 'A product concept taken beyond the landing page. A React frontend connects to a Node.js API and PostgreSQL, bringing the interface and application architecture together.',
    stack: ['React', 'Three.js', 'Node.js', 'PostgreSQL'],
    link: 'https://anuragtyagi-si.github.io/infloop/', label: 'Explore live demo',
    secondary: 'https://infloop-api.onrender.com/health', secondaryLabel: 'Demo API health',
  },
  {
    id: 'udasina', number: '02', name: 'Udasina Foundation', type: 'Web design & development',
    status: 'In progress — launching soon', image: 'udasina',
    alt: 'Udasina Foundation website preview with Awaken Within. Transform the World. over a laboratory photograph.',
    description: 'A multi-page institutional website connecting research, knowledge, and conscious living. Designed for depth, clarity, and a distinct sense of place.',
    detail: 'A structured website for the Foundation’s research pillars and initiatives, with a publications area being prepared. The website is in progress — launching soon.',
    stack: ['Astro', 'Tailwind CSS', 'TypeScript'],
    link: 'https://anuragtyagi-si.github.io/udasina-foundation-website/', label: 'View work-in-progress',
    secondary: '', secondaryLabel: '',
  },
  {
    id: 'portfolio', number: '03', name: 'Apex / Portfolio v3', type: 'Brand expression & frontend',
    status: 'Live personal site', image: 'portfolio',
    alt: 'Anurag Tyagi’s emerald and gold portfolio homepage with the Apex AT monogram.',
    description: 'A personal portfolio where architectural thinking meets a focused visual identity. Built around the Apex AT emerald-and-gold language.',
    detail: 'The personal side of the studio: Anurag’s selected work, approach, and service rate card. A static Astro build with self-hosted typography and a responsive design system.',
    stack: ['Astro', 'Tailwind CSS', 'Design system'],
    link: 'https://anuragtyagi-si.github.io/portfolio/', label: 'Visit portfolio',
    secondary: '', secondaryLabel: '',
  },
] as const;
export const services = [
  { number: '01', title: 'Websites with a point of view.', short: 'Web design & development', icon: 'window', copy: 'A distinct digital home, built around your message. From a focused landing page to a multi-page brand website.', items: ['Visual direction & responsive design', 'Accessible, performance-minded frontend', 'SEO foundations & launch handover'] },
  { number: '02', title: 'From idea to working product.', short: 'Full-stack applications', icon: 'layers', copy: 'Make the interface and the system behind it work as one. A practical path from a product brief to a usable application.', items: ['Product flows & application architecture', 'Frontend, APIs & database integration', 'Authentication & core workflows'] },
  { number: '03', title: 'Complexity, made legible.', short: 'Dashboards & SaaS interfaces', icon: 'grid', copy: 'Clear interfaces for data-heavy work. Bring your product’s moving parts into a system people can understand and use.', items: ['Information architecture & user flows', 'Responsive dashboards & data views', 'Reusable interface components'] },
  { number: '04', title: 'Less repetition. More headspace.', short: 'Excel automation', icon: 'sheet', copy: 'Turn recurring spreadsheet work into a clearer, repeatable workflow. Start with the task that keeps taking your time.', items: ['Spreadsheet workflow review', 'Data cleanup & recurring reports', 'Custom automation, scoped to your files'] },
] as const;
