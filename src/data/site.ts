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
    id: 'portfolio', number: '02', name: 'Apex / Portfolio v3', type: 'Brand expression & frontend',
    status: 'Live personal site', image: 'portfolio',
    alt: 'Anurag Tyagi’s emerald and gold portfolio homepage with the Apex AT monogram.',
    description: 'A personal portfolio where architectural thinking meets a focused visual identity. Built around the Apex AT emerald-and-gold language.',
    detail: 'The personal side of the studio: Anurag’s selected work, approach, and service rate card. A static Astro build with self-hosted typography and a responsive design system.',
    stack: ['Astro', 'Tailwind CSS', 'Design system'],
    link: 'https://anuragtyagi-si.github.io/portfolio/', label: 'Visit portfolio',
    secondary: '', secondaryLabel: '',
  },
  {
    id: 'udasina', number: '03', name: 'Udasina Foundation', type: 'Web design & development',
    status: 'In progress — launching soon', image: 'udasina',
    alt: 'Udasina Foundation website preview with Awaken Within. Transform the World. over a laboratory photograph.',
    description: 'A multi-page institutional website connecting research, knowledge, and conscious living. Designed for depth, clarity, and a distinct sense of place.',
    detail: 'A structured website for the Foundation’s research pillars and initiatives, with a publications area being prepared. The website is in progress — launching soon.',
    stack: ['Astro', 'Tailwind CSS', 'TypeScript'],
    link: 'https://anuragtyagi-si.github.io/udasina-foundation-website/', label: 'View work-in-progress',
    secondary: '', secondaryLabel: '',
  },
] as const;
export const services = [
  { number: '01', title: 'Cast against buyers.', short: 'Seed — creators', icon: 'window', copy: 'Cast creators against the people who already buy, not against a moodboard. The brief names the hook, the proof, and the cutdowns media will need.', items: ['Buyer-matched casting', 'Briefs with a job', 'Rights and usage before filming'] },
  { number: '02', title: 'Capture while warm.', short: 'Capture — performance', icon: 'layers', copy: 'Paid media runs creator creative while it is still warm — same claim, same first seconds, spend moving toward what clears.', items: ['One narrative, organic and paid', 'Warm capture windows', 'Weekly budget shifts'] },
  { number: '03', title: 'Prove it with numbers.', short: 'Prove — measurement', icon: 'grid', copy: 'Every loop gets a read: what worked, what it cost, and what to kill. The kill rule is written before anyone is attached to the work.', items: ['Incrementality-first reads', 'Kill rules on day one', 'Clear next-brief inputs'] },
  { number: '04', title: 'Remix the winners.', short: 'Remix — memory', icon: 'sheet', copy: 'Winners are re-briefed, re-cut and re-cast. The loop remembers, so round two never starts from zero.', items: ['Winner re-briefs', 'Cutdowns from proof', 'A memory that compounds'] },
] as const;
