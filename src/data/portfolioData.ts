export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  techStack: string[];
  accentColor: string;
  liveUrl: string;
  githubUrl: string;
  previewType: 'saas' | 'ecommerce' | 'portfolio' | 'cloud';
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
  iconType: 'react' | 'server' | 'palette' | 'code';
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
}

export interface TestimonialItem {
  initials: string;
  name: string;
  title: string;
  quote: string;
}

export const PROFILE = {
  name: 'Aishwarya Dhole',
  subtitle: 'B.Tech Computer Engineering Student & Aspiring Developer',
  email: 'contact8@gmail.com',
  githubUsername: 'ashworld0774',
  github: 'https://github.com/ashworld0774',
  linkedin: 'https://www.linkedin.com/in/aishwarya-dhole-42111a362/',
  instagram: 'https://www.instagram.com/its_ash_original/',
  introText:
    'I am a B.Tech Computer Engineering student with an interest in software development and technology. Currently, I am learning Java and working on improving my web development skills. I enjoy learning through practical projects and continuously developing my technical and problem-solving abilities. I believe in upgrading myself step by step, staying consistent with learning, and becoming better with every experience.',
};

export const EDUCATION_LIST = [
  {
    period: '2024 – Present',
    score: 'CGPA: 9.11',
    degree: 'B.Tech – Computer Engineering',
    institution: 'Suryodaya College of Engineering, Nagpur',
    side: 'left' as const,
    icon: '🎓',
  },
  {
    period: '2020 – 2022',
    score: 'Percentage: 74%',
    degree: 'Higher Secondary Education',
    institution: 'Kamla Nehru Mahavidyalaya, Nagpur',
    side: 'right' as const,
    icon: '📘',
  },
  {
    period: '2011 – 2020',
    score: 'Percentage: 94%',
    degree: 'Secondary School Education',
    institution: 'Prerna Convent',
    side: 'left' as const,
    icon: '🏫',
  },
];

export const ACHIEVEMENTS_LIST = [
  {
    period: '2024 – Present',
    score: '9.11 CGPA',
    degree: 'Consistent Academic Excellence',
    institution: 'Maintaining strong academic standing in B.Tech Computer Engineering',
    side: 'left' as const,
    icon: '🏆',
  },
  {
    period: 'Ongoing',
    score: 'Java & Web',
    degree: 'Hands-on Project Builder',
    institution: 'Building practical web applications and strengthening core Java fundamentals',
    side: 'right' as const,
    icon: '⚡',
  },
  {
    period: '2020',
    score: '94% Score',
    degree: 'Secondary School Distinction',
    institution: 'Graduated with 94% in Secondary School Education at Prerna Convent',
    side: 'left' as const,
    icon: '🌟',
  },
];

export const PLAYGROUND_SKILLS = [
  { name: 'React', bg: '#1e293b', text: '#e2e8f0', symbol: 'react' },
  { name: 'Next.js', bg: '#18181b', text: '#fafafa', symbol: 'nextjs' },
  { name: 'JavaScript', bg: '#27272a', text: '#fde047', symbol: 'js' },
  { name: 'TypeScript', bg: '#1e293b', text: '#93c5fd', symbol: 'ts' },
  { name: 'Java', bg: '#27272a', text: '#fb923c', symbol: 'java' },
  { name: 'Express', bg: '#18181b', text: '#d4d4d8', symbol: 'express' },
  { name: 'Docker', bg: '#1e293b', text: '#7dd3fc', symbol: 'docker' },
  { name: 'Vercel', bg: '#18181b', text: '#fafafa', symbol: 'vercel' },
  { name: 'Tailwind', bg: '#1e293b', text: '#67e8f9', symbol: 'tailwind' },
  { name: 'PostgreSQL', bg: '#1e293b', text: '#cbd5e1', symbol: 'postgres' },
  { name: 'Three.js', bg: '#18181b', text: '#6ee7b7', symbol: 'three' },
  { name: 'Redis', bg: '#27272a', text: '#fca5a5', symbol: 'redis' },
  { name: 'MongoDB', bg: '#18181b', text: '#4ade80', symbol: 'mongo' },
  { name: 'Node.js', bg: '#18181b', text: '#86efac', symbol: 'node' },
  { name: 'Git', bg: '#27272a', text: '#f87171', symbol: 'git' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-saas',
    number: '01',
    category: 'Web Application',
    title: 'AI SaaS Platform',
    description:
      'A modern SaaS workspace powered by intelligent workflows with real-time analytics and clean component architecture.',
    features: [
      'AI-powered content generation',
      'Real-time analytics dashboard',
      'Intelligent workflow automation',
      'Interactive data visualizations',
      'Seamless API integrations',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'OpenAI'],
    accentColor: '#10b981',
    liveUrl: 'https://github.com/ashworld0774',
    githubUrl: 'https://github.com/ashworld0774',
    previewType: 'saas',
  },
  {
    id: '3d-ecommerce',
    number: '02',
    category: 'Interactive Storefront',
    title: '3D E-Commerce Store',
    description:
      'Responsive shopping experience with interactive product previews, smooth transitions, and clean checkout flows.',
    features: [
      'Interactive product showcase',
      'Responsive mobile-first layout',
      'Secure payment processing',
      'Real-time inventory tracking',
      'Personalized recommendations',
    ],
    techStack: ['React', 'TypeScript', 'Stripe', 'Node.js'],
    accentColor: '#38bdf8',
    liveUrl: 'https://github.com/ashworld0774',
    githubUrl: 'https://github.com/ashworld0774',
    previewType: 'ecommerce',
  },
  {
    id: 'portfolio-engine',
    number: '03',
    category: 'Creative Tooling',
    title: 'Portfolio Engine',
    description:
      'High-performance portfolio builder with smooth scrolling animations, structured sections, and modular theming.',
    features: [
      'Smooth scroll & reveal choreography',
      'Modular section architecture',
      'Dynamic content management',
      'Minimal dark theme system',
      'SEO optimization built-in',
    ],
    techStack: ['Vite', 'React', 'Framer Motion', 'Tailwind CSS'],
    accentColor: '#e4e4e7',
    liveUrl: 'https://github.com/ashworld0774',
    githubUrl: 'https://github.com/ashworld0774',
    previewType: 'portfolio',
  },
  {
    id: 'cloud-pulse',
    number: '04',
    category: 'Developer Platform',
    title: 'Cloud Pulse Monitor',
    description:
      'Observability dashboard with live telemetry streams, latency tracking, and clean status reporting.',
    features: [
      'Sub-second metric ingestion',
      'Endpoint latency monitoring',
      'Automated anomaly detection',
      'Custom SLA alert pipelines',
      'Role-based team workspaces',
    ],
    techStack: ['React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    accentColor: '#10b981',
    liveUrl: 'https://github.com/ashworld0774',
    githubUrl: 'https://github.com/ashworld0774',
    previewType: 'cloud',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2024 – Present',
    role: 'B.Tech Computer Engineering',
    company: 'Suryodaya College of Engineering, Nagpur',
    description:
      'Building a strong foundation in computer engineering, data structures, and object-oriented programming while learning Java and modern web development.',
    tags: ['Java', 'Web Development', 'Problem Solving', 'Git'],
    iconType: 'code',
  },
  {
    period: '2024 – Present',
    role: 'Frontend & UI Practice',
    company: 'Personal Projects',
    description:
      'Designing and developing responsive interfaces using React, TypeScript, and Tailwind CSS with focus on clean layout hierarchy and performance.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    iconType: 'react',
  },
  {
    period: '2023 – 2024',
    role: 'Web Fundamentals & Tooling',
    company: 'Self-Directed Learning',
    description:
      'Practiced semantic HTML, modern CSS, JavaScript DOM workflows, and version control with Git & GitHub through hands-on mini projects.',
    tags: ['HTML', 'CSS', 'JavaScript', 'GitHub'],
    iconType: 'palette',
  },
  {
    period: 'Ongoing',
    role: 'Core Software Foundations',
    company: 'Continuous Growth',
    description:
      'Focused on upgrading technical skills step by step, staying consistent with daily coding practice, and learning from every project.',
    tags: ['Java', 'OOP', 'Algorithms', 'Clean Code'],
    iconType: 'server',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: 'Java Programming Fundamentals',
    issuer: 'Core Computer Science',
    date: '2024',
    credentialUrl: 'https://github.com/ashworld0774',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'Frontend Engineering',
    date: '2024',
    credentialUrl: 'https://github.com/ashworld0774',
  },
  {
    title: 'Git & GitHub Version Control',
    issuer: 'Developer Workflow',
    date: '2024',
    credentialUrl: 'https://github.com/ashworld0774',
  },
  {
    title: 'Modern JavaScript & React',
    issuer: 'Web Development',
    date: '2024',
    credentialUrl: 'https://github.com/ashworld0774',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'DM',
    name: 'Daniel Martinez',
    title: 'Product Lead @ QuantumX',
    quote:
      'Clean architecture, thoughtful UI hierarchy, and steady attention to detail make every collaboration smooth and reliable.',
  },
  {
    initials: 'EF',
    name: 'Elena Fischer',
    title: 'Creative Director @ FutureWave',
    quote:
      'Every micro-interaction feels intentional and balanced. Minimalism paired with smooth motion makes the experience stand out.',
  },
  {
    initials: 'AJ',
    name: 'Alice Johnson',
    title: 'CTO @ TechNova',
    quote:
      'Consistent learning, clean code habits, and a practical problem-solving mindset are what set great engineers apart.',
  },
  {
    initials: 'ML',
    name: 'Marcus Lee',
    title: 'Founder @ NeonLabs',
    quote:
      'Focused execution without unnecessary clutter — fast, responsive, and built with real users in mind.',
  },
];
