import { Award, CheckCircle2, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';
import { certifications } from '../data/portfolioData';
import { motion } from 'motion/react';

export const Certifications = () => {
  return (
    <section id="certifications" className="py-16 md:py-24 bg-slate-900/30 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials & Specialized Training</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications & <span className="text-indigo-400">Accomplishments</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Verified qualifications and domain training in modern web stacks, artificial intelligence, and algorithmic problem solving.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-600/50 shadow-xl backdrop-blur-sm flex flex-col justify-between transition-all"
            >
              <div>
                {/* Icon & Date */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-indigo-950/80 border border-indigo-800/60 flex items-center justify-center text-indigo-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-400 px-2.5 py-1 rounded bg-slate-950 border border-slate-800">
                    {cert.date}
                  </span>
                </div>

                {/* Title & Issuer */}
                <h3 className="text-base font-bold text-white tracking-tight leading-snug">
                  {cert.title}
                </h3>
                <div className="text-xs font-medium text-indigo-400 mt-1">
                  {cert.issuer}
                </div>

                {/* Highlight */}
                {cert.highlight && (
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    {cert.highlight}
                  </p>
                )}

                {/* Skills Covered */}
                <div className="mt-4 pt-3 border-t border-slate-800">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Verified Competencies:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsCovered.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-950 text-indigo-300 border border-slate-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Credential</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
