import { 
  GraduationCap, 
  MapPin, 
  Calendar, 
  BookOpen, 
  Award, 
  CheckCircle2, 
  ScrollText 
} from 'lucide-react';
import { educationList } from '../data/portfolioData';
import { motion } from 'motion/react';

export const Education = () => {
  return (
    <section id="education" className="py-20 md:py-28 bg-slate-950/80 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & <span className="text-indigo-400">Qualifications</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Consistent academic excellence in Computer Science Engineering and foundational sciences.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {educationList.map((edu, idx) => {
            const isCollege = idx === 0;

            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                className={`p-6 sm:p-7 rounded-2xl bg-slate-900/80 border flex flex-col justify-between transition-all ${
                  isCollege 
                    ? 'border-indigo-600/60 shadow-xl shadow-indigo-950/30' 
                    : 'border-slate-800 hover:border-slate-700 shadow-lg'
                }`}
              >
                <div>
                  
                  {/* Top Badge: Score & Period */}
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
                    <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{edu.period}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 flex items-center gap-1">
                      <Award className="w-3 h-3 text-emerald-400" />
                      {edu.score}
                    </span>
                  </div>

                  {/* Degree / Certificate Title */}
                  <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                    {edu.degree}
                  </h3>

                  {/* Institution & Location */}
                  <div className="text-sm font-semibold text-indigo-400 mt-2 leading-snug">
                    {edu.institution}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    <span>{edu.location}</span>
                  </div>

                  {/* Details / Bullets */}
                  {edu.details && (
                    <div className="mt-4 space-y-2">
                      {edu.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{detail}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Key Courses */}
                  {edu.keyCourses && (
                    <div className="mt-5 pt-3 border-t border-slate-800">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                        <BookOpen className="w-3 h-3 text-indigo-400" />
                        <span>Core Coursework:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.keyCourses.map((course, cIdx) => (
                          <span
                            key={cIdx}
                            className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-950 text-slate-300 border border-slate-800"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* Score Progress Bar */}
                <div className="mt-6 pt-3 border-t border-slate-800/80">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                    <span>Performance Metric</span>
                    <span className="font-mono font-bold text-white">{edu.scoreValue} / {edu.maxScore}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full"
                      style={{ width: `${(edu.scoreValue / edu.maxScore) * 100}%` }}
                    />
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
