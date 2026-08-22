import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Building2, 
  Cpu, 
  Sparkles, 
  Terminal 
} from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { motion } from 'motion/react';

export const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-28 bg-slate-900/40 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Work & Internships</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="text-indigo-400">Internship Experience</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Real-world industry internships in web application development and artificial intelligence research.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto space-y-12 before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-cyan-500 before:to-emerald-500">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex items-center justify-between md:justify-normal ${
                  isEven ? 'md:flex-row-reverse' : ''
                } group`}
              >
                
                {/* Timeline Center Node */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center text-indigo-400 shadow-lg shadow-indigo-500/20 z-10 group-hover:scale-110 transition-transform">
                  {index === 0 ? <Building2 className="w-4 h-4" /> : <Cpu className="w-4 h-4 text-emerald-400" />}
                </div>

                {/* Experience Card */}
                <div className={`w-full pl-12 sm:pl-0 sm:w-[calc(50%-2.5rem)] ${
                  isEven ? 'sm:text-left' : 'sm:text-left'
                }`}>
                  <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-indigo-600/60 shadow-xl backdrop-blur-md transition-all">
                    
                    {/* Header: Role & Period */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                        index === 0 
                          ? 'bg-indigo-950/80 text-indigo-300 border border-indigo-800/60' 
                          : 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/60'
                      }`}>
                        {exp.type}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {/* Role & Company */}
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-indigo-400 mt-1">
                      {exp.company}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      <span>{exp.location}</span>
                    </div>

                    {/* Description Narrative */}
                    <p className="text-xs text-slate-300 mt-3.5 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Bullet Highlights */}
                    <div className="mt-4 space-y-2">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Key Responsibilities & Deliverables:
                      </h4>
                      {exp.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="mt-5 pt-3 border-t border-slate-800 flex flex-wrap gap-1.5">
                      {exp.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-950 text-slate-300 border border-slate-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
