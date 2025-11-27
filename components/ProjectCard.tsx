
import React from 'react';
import { Github, Globe, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white dark:bg-white/5 rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 flex flex-col h-full"
    >
      {/* Image Container - Clickable Link */}
      <a
        href={project.liveUrl || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className="relative overflow-hidden h-56 block cursor-pointer"
        title="View Live Site"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <span className="px-3 py-1 bg-primary/90 backdrop-blur-md text-white text-xs font-bold rounded-full shadow-lg">
            {project.category}
          </span>
        </div>

        {/* Overlay Icon on Hover */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40">
            <ArrowUpRight className="text-white" size={32} />
          </div>
        </div>
      </a>

      <div className="p-6 flex flex-col flex-grow relative">
        <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
          <a href={project.liveUrl || '#'} target="_blank" rel="noopener noreferrer">
            {project.title}
          </a>
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed flex-grow line-clamp-3">
          {project.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-gray-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-gray-200 dark:border-white/5"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-gray-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-gray-200 dark:border-white/5">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-white/5 mt-auto">
          <div className="flex gap-4">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-transparent hover:bg-gray-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                title="View Code"
              >
                <Github size={22} />
              </a>
            )}
          </div>

          {/* Live Domain Button */}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white/10 hover:bg-primary dark:hover:bg-white text-white dark:text-white dark:hover:text-slate-900 rounded-full text-xs font-bold transition-all duration-300"
            >
              <Globe size={14} />
              <span>Live Domain</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
