
import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';


// ==========================================
// MANUAL PROJECT DATA INPUT
// ==========================================
// Edit this array to change your portfolio projects.
// 1. Paste your image URL in 'imageUrl'
// 2. Paste your link in 'liveUrl'
// 3. Update title, description, and tags.
// ==========================================

const MY_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Fortnite x Power Rangers',
    category: 'Web App',
    description: 'A high-energy gaming landing page featuring immersive 3D character showcases and dynamic background animations.',
    technologies: ['React', 'Three.js', 'GSAP', 'Tailwind'],
    imageUrl: 'https://i.ibb.co/mVHNcVLH/eenshot.jpg', // REPLACE THIS WITH THE FORTNITE IMAGE
    liveUrl: 'https://eclipse-1-25ur.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/FORTINTE_DON.git',
    featured: true,
  },
  {
    id: '2',
    title: 'Sofyan Store',
    category: 'Web App',
    description: 'A modern e-commerce dashboard featuring trending products, cart management, and a clean Arabic UI layout.',
    technologies: ['Next.js', 'Redux', 'Tailwind', 'Stripe'],
    imageUrl: 'https://i.ibb.co/F4ZSsFRM/img-2.jpg', // REPLACE WITH SOFYAN STORE IMAGE
    liveUrl: 'https://new-store-hlew.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/sofyan-amazon.git',
    featured: true,
  },
  {
    id: '3',
    title: 'Luma Interiors',
    category: 'Design',
    description: 'Luxury furniture showcase with elegant typography and smooth parallax scrolling effects for interior design.',
    technologies: ['Vue.js', 'Nuxt', 'SCSS', 'WebGL'],
    imageUrl: 'https://i.ibb.co/5WFV3jbb/Sharereenshot.jpg', // REPLACE WITH LUMA IMAGE
    liveUrl: 'https://vase-shop-1ap5.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/NIKE-DIGITAL-EDITION.git',
    featured: true,
  },
  {
    id: '4',
    title: 'Nebula Market',
    category: 'Web App',
    description: 'A dark-themed digital marketplace with vibrant purple nebula aesthetics and glassmorphism UI elements.',
    technologies: ['React', 'Framer Motion', 'Styled Comp'],
    imageUrl: 'https://i.ibb.co/ns131nR4/Shared-Screnshot.jpg', // REPLACE WITH NEBULA IMAGE
    liveUrl: 'https://e-shopper-virtual-store-fdns.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/e-shopper---Virtual-Store-.git',
    featured: true,
  },
  {
    id: '5',
    title: 'DevXpert Portfolio',
    category: 'Design',
    description: 'A developer personal brand site featuring a 3D green cube hero section and dark mode aesthetic.',
    technologies: ['Next.js', 'Three.js', 'R3F', 'TypeScript'],
    imageUrl: 'https://i.ibb.co/MyJw1r8Q/Shared-Screenshot.jpg', // REPLACE WITH DEVXPERT IMAGE
    liveUrl: 'https://vase-shop-ikx7.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/Vase_shop.git',
    featured: true,
  },
  {
    id: '6',
    title: 'DevAlpha Agency',
    category: 'Web App',
    description: 'Corporate agency website "Code the Tomorrow" with clean white/green gradients and floating particle networks.',
    technologies: ['React', 'Particles.js', 'Tailwind'],
    imageUrl: 'https://i.ibb.co/sd3RnpZz/Shared-Scrshot.jpg', // REPLACE WITH DEVALPHA IMAGE
    liveUrl: 'https://e-commerce-api-uci3.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/e-commerce-2.git',
    featured: true,
  },
  {
    id: '7',
    title: 'SOFYAN Identity',
    category: 'Design',
    description: 'A minimalist bold typography showcase focusing on brand identity and editorial layout design.',
    technologies: ['HTML5', 'CSS3', 'GSAP'],
    imageUrl: 'https://i.ibb.co/Y7t6VMtC/prtfol-img.jpg', // REPLACE WITH SOFYAN TYPO IMAGE
    liveUrl: 'https://portfolio-qdrb.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/Portfolio.git',
    featured: true,
  },
  {
    id: '8',
    title: 'Plant Life',
    category: 'Web App',
    description: 'An eco-friendly e-commerce shop for house plants with clean white space and green accents.',
    technologies: ['Shopify', 'Liquid', 'JavaScript'],
    imageUrl: 'https://i.ibb.co/2YcgpCc6/img-3.jpg', // REPLACE WITH PLANT IMAGE
    liveUrl: 'https://accessories-gallery-wheat.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/Accessories-gallery.git',
    featured: true,
  },
  {
    id: '9',
    title: 'E-Shopper Fashion',
    category: 'Web App',
    description: 'Fashion retail landing page highlighting "Express Yourself" trending items with bold product photography.',
    technologies: ['React', 'Commerce.js', 'Stripe'],
    imageUrl: 'https://i.ibb.co/p61tSZcv/nshot.jpg', // REPLACE WITH E-SHOPPER IMAGE
    liveUrl: 'https://the-second-store.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/The-second-store.git',
    featured: true,
  },
  {
    id: '10',
    title: 'Apple Premium',
    category: 'Mobile',
    description: 'High-fidelity product landing page for Apple wearables, featuring dark mode and neon accent glows.',
    technologies: ['Next.js', 'Framer Motion', 'Tailwind'],
    imageUrl: 'https://i.ibb.co/Tx6yV00D/Sharecreenshot.jpg', // REPLACE WITH APPLE IMAGE
    liveUrl: 'https://dev-alpha-7-rt54.vercel.app/', // CHANGE THIS LINK
    repoUrl: 'https://github.com/sofyan-ahmed511/DevAlpha-7.git',
    featured: true,
  }
];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Web App' | 'Mobile' | 'Design' | 'Tool'>('All');
  
  const filteredProjects = filter === 'All' 
    ? MY_PROJECTS 
    : MY_PROJECTS.filter(p => p.category === filter);

  const categories = ['All', 'Web App', 'Mobile', 'Design', 'Tool'];

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-gray-200 dark:border-white/10 pb-10">
          <div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl md:text-8xl font-display font-bold text-slate-900 dark:text-white mb-6"
              >
                Work
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-slate-600 dark:text-slate-400 max-w-2xl text-xl font-light"
              >
                A curated collection of projects exploring the boundaries of user interface design and engineering performance.
              </motion.p>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border border-transparent ${
                  filter === cat
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'bg-gray-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-white/10 hover:border-gray-200 dark:hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`${(index === 0 || index === 7) ? 'md:col-span-2 md:row-span-2' : 'col-span-1 row-span-1'}`}
              >
                <div className="h-full">
                    {/* The project card uses project.imageUrl and project.liveUrl */}
                    <ProjectCard project={project} index={index} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
