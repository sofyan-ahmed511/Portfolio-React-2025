
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  category: 'Web App' | 'Mobile' | 'Design' | 'Tool';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools' | 'Design';
  icon?: string;
}

export const SKILLS: Skill[] = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Tailwind', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Backend' },
  { name: 'AWS', category: 'Tools' },
  { name: 'Docker', category: 'Tools' },
  { name: 'Figma', category: 'Design' },
  { name: 'Three.js', category: 'Frontend' },
  { name: 'GraphQL', category: 'Backend' },
  { name: 'Framer Motion', category: 'Frontend' }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nexus Analytics Dashboard',
    description: 'A high-performance analytics platform handling millions of data points with D3.js visualization and real-time WebSocket updates.',
    technologies: ['React', 'D3.js', 'WebSockets', 'Tailwind'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
    category: 'Web App'
  },
  {
    id: '2',
    title: 'Lumina AI Writer',
    description: 'Next-generation content creation tool powered by Gemini 1.5 Pro, featuring semantic search and tone adaptation.',
    technologies: ['Next.js', 'Gemini API', 'tRPC', 'Prisma'],
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2532&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
    category: 'Web App'
  },
  {
    id: '3',
    title: 'Orbit 3D Configurator',
    description: 'Interactive 3D product configurator for an automotive client using Three.js and React Fiber.',
    technologies: ['React', 'Three.js', 'WebGL', 'Zustand'],
    imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2670&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
    category: 'Design'
  },
  {
    id: '4',
    title: 'Velocita Social',
    description: 'A real-time social network for developers with code sharing capabilities and integrated IDE.',
    technologies: ['React', 'GraphQL', 'Redis', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2670&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: false,
    category: 'Web App'
  },
  {
    id: '5',
    title: 'FinanceFlow App',
    description: 'Personal finance tracker with predictive budgeting algorithms and banking integration.',
    technologies: ['React Native', 'TypeScript', 'Firebase'],
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
    category: 'Mobile'
  },
  {
    id: '6',
    title: 'EcoTrack Platform',
    description: 'IoT dashboard for monitoring energy consumption in smart buildings.',
    technologies: ['Vue.js', 'MQTT', 'Chart.js', 'Express'],
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2670&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: false,
    category: 'Web App'
  },
  {
    id: '7',
    title: 'Neon Design System',
    description: 'A comprehensive UI kit and design system built for scalability across multiple products.',
    technologies: ['Storybook', 'React', 'Sass', 'Figma'],
    imageUrl: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=2670&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
    category: 'Design'
  },
  {
    id: '8',
    title: 'TaskMaster Pro',
    description: 'Project management tool with automated workflows and team collaboration features.',
    technologies: ['Angular', 'RxJS', 'NgRx', 'Bootstrap'],
    imageUrl: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=2676&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: false,
    category: 'Tool'
  },
  {
    id: '9',
    title: 'HealthPulse',
    description: 'Telemedicine iOS application enabling video consultations and prescription management.',
    technologies: ['Swift', 'WebRTC', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2670&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
    category: 'Mobile'
  },
  {
    id: '10',
    title: 'CryptoVault',
    description: 'Secure mobile wallet for cryptocurrency trading with biometric authentication.',
    technologies: ['React Native', 'Blockchain', 'Solidity'],
    imageUrl: 'https://images.unsplash.com/photo-1621416894512-5363b9afcf11?q=80&w=2574&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
    category: 'Mobile'
  },
  {
    id: '11',
    title: 'Urban Guide',
    description: 'Augmented reality city guide helping tourists find historical landmarks.',
    technologies: ['Unity', 'C#', 'ARKit'],
    imageUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2613&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
    category: 'Mobile'
  },
  {
    id: '12',
    title: 'Zen Meditation',
    description: 'Mindfulness app with spatial audio soundscapes and mood tracking.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    imageUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=2670&auto=format&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
    category: 'Mobile'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    role: 'Senior Frontend Engineer',
    company: 'TechGlobal Inc.',
    period: '2021 - Present',
    description: 'Architecting scalable frontend solutions for enterprise clients. Led the migration to Next.js 14, improving site performance by 40% and reducing build times by 60%. Mentoring a team of 5 developers.',
  },
  {
    id: '2',
    role: 'Frontend Developer',
    company: 'Creative Agency XYZ',
    period: '2018 - 2021',
    description: 'Developed award-winning interactive websites for global brands. Specialized in WebGL animations and complex state management using Redux and Context API.',
  },
  {
    id: '3',
    role: 'Junior Web Developer',
    company: 'StartUp Rocket',
    period: '2016 - 2018',
    description: 'Collaborated with designers to implement responsive UI components. Built and maintained the company\'s main e-commerce platform using React and Node.js.',
  }
];
