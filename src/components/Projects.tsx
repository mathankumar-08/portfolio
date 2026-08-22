import { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Sparkles, 
  Layers, 
  ArrowUpRight, 
  CheckCircle2, 
  TrendingUp,
  Bot,
  Users,
  Layout,
  CheckSquare,
  Eye
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects = ({ onSelectProject }: ProjectsProps) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', 'Full-Stack', 'Frontend', 'AI & ML'];

  const filteredProjects = projects.filter(
    (p) => filterCategory === 'All' || p.category === filterCategory
  );

  const getProjectIcon = (name: string) => {
    switch (name) {
      case 'Users': return Users;
      case 'Bot': return Bot;
      case 'CheckSquare': return CheckSquare;
      default: return Layout;
    }
  };

  return (
    <section id="projects" className="py-20 md:py-28 bg-slate-950/80 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key <span className="text-indigo-400">Projects & Architectures</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Real-world applications covering full-stack database portals, GenAI pipelines, and high-performance frontend interfaces.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-slate-900/90 border border-slate-800 rounded-2xl">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`project-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  filterCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const ProjectIcon = getProjectIcon(project.iconName);

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-600/50 shadow-xl backdrop-blur-sm overflow-hidden flex flex-col justify-between group transition-all"
                >
                  <div className="p-6 sm:p-7">
                    
                    {/* Top Row: Category & Action Links */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-lg bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 text-xs font-semibold">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-800/50 text-[10px] font-bold flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-400" /> Featured
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            id={`project-github-${project.id}`}
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
                            title="GitHub Repository"
                            aria-label="View project on GitHub"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveDemoUrl && (
                          <a
                            id={`project-demo-${project.id}`}
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
                            title="Live Demo"
                            aria-label="Open Live Demo"
                          >
                            <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Title & Tagline */}
                    <div className="flex items-start gap-3.5 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                        <ProjectIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-indigo-300/90 font-medium mt-0.5">{project.tagline}</p>
                      </div>
                    </div>

                    {/* Problem / Solution Summary */}
                    <div className="mt-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2.5 text-xs">
                      <div>
                        <span className="text-rose-400 font-bold uppercase tracking-wider text-[10px]">Problem Addressed:</span>
                        <p className="text-slate-300 mt-0.5 leading-relaxed">{project.problem}</p>
                      </div>
                      <div className="pt-2 border-t border-slate-800">
                        <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px]">Solution Built:</span>
                        <p className="text-slate-300 mt-0.5 leading-relaxed">{project.solution}</p>
                      </div>
                    </div>

                    {/* Key Metric Highlight */}
                    {project.metrics && (
                      <div className="mt-3.5 flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-xs text-emerald-300">
                        <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="font-semibold">{project.metrics}</span>
                      </div>
                    )}

                    {/* Key Technical Highlights */}
                    <div className="mt-4 space-y-1.5">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Engineering Highlights:
                      </h4>
                      {project.achievements.slice(0, 3).map((ach, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{ach}</span>
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* Footer: Tech Stack & Case Study Modal Button */}
                  <div className="p-5 sm:px-7 bg-slate-950/60 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-900 text-slate-300 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Deep Dive Button */}
                    <button
                      id={`btn-view-case-study-${project.id}`}
                      onClick={() => onSelectProject(project)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 transition-all flex items-center gap-1.5 shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Case Study</span>
                    </button>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
