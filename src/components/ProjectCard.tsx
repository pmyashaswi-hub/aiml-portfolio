'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaChevronDown, FaChevronUp } from 'react-icons/fa';

export interface ProjectData {
  id: string;
  title: string;
  category: 'ml' | 'dl' | 'data' | 'fullstack' | 'mini-ai';
  summary: string;
  problem: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  learnings: string;
}

interface ProjectCardProps {
  project: ProjectData;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      layout="position"
      className="glass-effect rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group relative"
    >
      {/* Decorative gradient banner */}
      <div className="h-2 w-full bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-emerald opacity-80" />

      <div className="p-6 flex-grow flex flex-col">
        {/* Category tag */}
        <span className="text-xs font-semibold tracking-wider uppercase text-accent-cyan mb-2 inline-block">
          {project.category === 'ml' && 'Machine Learning'}
          {project.category === 'dl' && 'Deep Learning'}
          {project.category === 'data' && 'Data Analysis'}
          {project.category === 'fullstack' && 'Full Stack'}
          {project.category === 'mini-ai' && 'Mini AI App'}
        </span>

        {/* Title */}
        <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2 group-hover:text-accent-cyan transition-colors">
          {project.title}
        </h3>

        {/* Short Summary */}
        <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed">
          {project.summary}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400 border border-slate-200/30 dark:border-slate-800/30"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons / Actions */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200/10 dark:border-slate-800/10">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-accent-cyan dark:hover:text-accent-cyan transition-colors cursor-pointer"
          >
            {isExpanded ? (
              <>
                Hide Details <FaChevronUp className="w-3 h-3" />
              </>
            ) : (
              <>
                View Case Study <FaChevronDown className="w-3 h-3" />
              </>
            )}
          </button>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-400 hover:text-accent-cyan dark:hover:text-accent-cyan transition-colors p-1"
                title="View Code on GitHub"
              >
                <FaGithub className="w-4.5 h-4.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-400 hover:text-accent-cyan dark:hover:text-accent-cyan transition-colors p-1"
                title="View Live Demo"
              >
                <FaExternalLinkAlt className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Expandable Case Study Details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden mt-4 pt-4 border-t border-slate-200/10 dark:border-slate-800/10"
            >
              <div className="space-y-4 text-sm leading-relaxed">
                {/* Problem */}
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white text-xs tracking-wider uppercase mb-1">
                    Problem Statement
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-xs">
                    {project.problem}
                  </p>
                </div>

                {/* Features */}
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white text-xs tracking-wider uppercase mb-15">
                    Key Features
                  </h4>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300 text-xs">
                    {project.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>

                {/* Learnings */}
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white text-xs tracking-wider uppercase mb-1">
                    Key Learnings & Growth
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-xs italic bg-slate-100/50 dark:bg-slate-800/20 p-2.5 rounded-lg border border-slate-200/10 dark:border-slate-800/10">
                    {project.learnings}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
