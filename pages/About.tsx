
import React, { useState } from 'react';
import { Download, Briefcase, Cpu, Award, Heart, Zap, Globe, Code2, Layers, FileCode, Wind, Server, Database, Cloud, Box, PenTool, Share2, Move } from 'lucide-react';
import { EXPERIENCES, SKILLS } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

// Helper to map skill names to Lucide icons
const getSkillIcon = (name: string) => {
  switch (name) {
    case 'React': return <Code2 size={24} />;
    case 'Next.js': return <Layers size={24} />;
    case 'TypeScript': return <FileCode size={24} />;
    case 'Tailwind': return <Wind size={24} />;
    case 'Node.js': return <Server size={24} />;
    case 'PostgreSQL': return <Database size={24} />;
    case 'AWS': return <Cloud size={24} />;
    case 'Docker': return <Box size={24} />;
    case 'Figma': return <PenTool size={24} />;
    case 'GraphQL': return <Share2 size={24} />;
    case 'Framer Motion': return <Move size={24} />;
    default: return <Cpu size={24} />;
  }
};

const SkillCard = ({ skill }: { skill: any }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm hover:shadow-lg hover:border-primary/30 transition-all cursor-default group aspect-square"
    >
      <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-white/10 mb-4 flex items-center justify-center group-hover:bg-primary/20 transition-all overflow-hidden relative">
        {/* Initial Letter */}
        <motion.span
          initial={{ y: 0, opacity: 1 }}
          animate={{ y: isHovered ? -30 : 0, opacity: isHovered ? 0 : 1 }}
          className="text-xl font-bold text-slate-400 group-hover:text-primary absolute"
        >
          {skill.name[0]}
        </motion.span>

        {/* Icon Reveal */}
        <motion.span
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: isHovered ? 0 : 30, opacity: isHovered ? 1 : 0 }}
          className="text-primary absolute"
        >
          {getSkillIcon(skill.name)}
        </motion.span>
      </div>
      <span className="font-bold text-lg text-slate-700 dark:text-slate-200 group-hover:text-primary transition-colors">{skill.name}</span>
      <span className="text-xs text-slate-500 mt-2 uppercase tracking-wider">{skill.category}</span>
    </motion.div>
  )
}

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen overflow-hidden">

      {/* Intro */}
      <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <div className="inline-block px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 mb-8 text-sm font-bold uppercase tracking-widest text-slate-500">
            The Developer
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-bold text-slate-900 dark:text-white mb-10 leading-[1.1]">
            Obsessed with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Perfection.</span>
          </h1>
          <div className="prose prose-lg md:prose-xl prose-slate dark:prose-invert max-w-3xl">
            <p className="text-2xl leading-relaxed text-slate-600 dark:text-slate-300 font-light">
              Hello! I'm a Senior Frontend Engineer with over 6 years of experience building scalable web applications.
              My journey started with a curiosity for how things work on the internet, which quickly turned into a career crafting digital products used by thousands.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-6">
            <a
              href="#"
              className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold hover:scale-105 transition-transform shadow-xl"
            >
              <Download size={20} /> Download CV
            </a>
            <div className="flex items-center gap-4 px-6 py-4 bg-gray-100 dark:bg-white/5 rounded-full">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
              <span className="font-medium">Open to work</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Values Grid */}
      <div className="bg-slate-900 dark:bg-white/5 py-32 mb-32 transform -skew-y-2 origin-top-left">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20 transform skew-y-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Heart size={32} />, title: "Passion", desc: "Coding isn't just a job; it's a craft. I pour energy into every line of code to ensure excellence." },
              { icon: <Zap size={32} />, title: "Speed", desc: "Fast websites convert better. I obsess over performance metrics and load times." },
              { icon: <Globe size={32} />, title: "Global", desc: "Building accessible interfaces that work for everyone, everywhere, on any device." }
            ].map((val, i) => (
              <div key={i} className="text-white">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-primary">{val.icon}</div>
                <h3 className="text-3xl font-bold mb-4">{val.title}</h3>
                <p className="text-white/60 text-lg leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Experience Timeline */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                <Briefcase size={28} />
              </div>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Experience</h2>
            </div>

            <div className="relative border-l-2 border-gray-200 dark:border-white/10 pl-10 ml-4 space-y-16">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative"
                >
                  <span className="absolute -left-[49px] top-1 h-6 w-6 rounded-full border-4 border-white dark:border-black bg-primary shadow-lg"></span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                  <div className="text-primary font-bold text-lg mb-1">{exp.company}</div>
                  <div className="text-sm text-slate-500 font-mono mb-6 uppercase tracking-widest">{exp.period}</div>
                  <p className="text-slate-600 dark:text-slate-400 bg-gray-50 dark:bg-white/5 p-8 rounded-3xl border border-gray-100 dark:border-white/5 hover:border-primary/20 transition-colors text-lg leading-relaxed">
                    {exp.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="p-3 bg-accent/10 rounded-xl text-accent">
                <Cpu size={28} />
              </div>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Technical Arsenal</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {SKILLS.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
