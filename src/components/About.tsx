import { 
  User, 
  Code2, 
  Sparkles, 
  Database, 
  CheckCircle2, 
  GraduationCap, 
  Briefcase, 
  MapPin, 
  Award,
  Terminal
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { motion } from 'motion/react';

export const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "MERN Stack Specialist",
      description: "Hands-on experience developing modular frontend interfaces in React and robust RESTful APIs in Node.js & Express."
    },
    {
      icon: Sparkles,
      title: "Generative AI Integration",
      description: "Research internship exposure to GPT architectures, prompt engineering pipelines, and connecting LLM capabilities to web apps."
    },
    {
      icon: Database,
      title: "Database Management",
      description: "Proficient in relational (MySQL) and NoSQL (MongoDB) data modeling, schema normalization, and secure CRUD operations."
    },
    {
      icon: Briefcase,
      title: "Dual Industry Internships",
      description: "Proven real-world experience at CodeBind Technologies (Web Dev) and Samcore Solutions (AI), collaborating in agile teams."
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-slate-950/60 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Professional Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="text-indigo-400">Mathan Kumar M</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Computer Science Engineering student combining full-stack web engineering rigor with modern Generative AI research.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Narrative & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl backdrop-blur-sm space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Terminal className="w-5 h-5 text-indigo-400" />
                <span>Executive Summary</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {personalInfo.summary}
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                My journey spans designing normalized relational databases and building high-performance web interfaces at <strong className="text-white">CodeBind Technologies</strong> to researching transformer-based LLM architectures and tokenization at <strong className="text-white">Samcore Solutions</strong>. I thrive on deconstructing complex problems into clean, testable, and scalable software components.
              </p>

              {/* Core Competencies Chips */}
              <div className="pt-4 border-t border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Core Competencies & Expertise:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.coreCompetencies.map((comp, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-medium text-slate-300 hover:text-indigo-300 hover:border-indigo-800 transition-colors"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 4 Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={idx}
                    className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-indigo-700/60 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-indigo-950/80 border border-indigo-800/50 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1.5">{item.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Column: Key Details & Recruiter Facts */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Facts Card */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-5">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <span>Candidate Snapshot</span>
              </h3>

              <div className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-slate-400 font-medium">Candidate Name:</span>
                  <span className="text-white font-semibold">{personalInfo.name}</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-slate-400 font-medium">Education:</span>
                  <span className="text-white font-semibold text-right">B.E. Computer Science (2022–2026)</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-slate-400 font-medium">College:</span>
                  <span className="text-white font-semibold text-right">Muthayammal Engineering College</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-slate-400 font-medium">B.E. CGPA:</span>
                  <span className="text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">7.50 / 10.0</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-slate-400 font-medium">Location:</span>
                  <span className="text-white font-semibold flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-rose-400" />
                    Tamil Nadu, India
                  </span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-slate-400 font-medium">Work Readiness:</span>
                  <span className="text-indigo-300 font-semibold">Immediate / 2026 Graduate</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-medium">Preferred Roles:</span>
                  <span className="text-slate-200 font-semibold text-right">Full-Stack, Frontend, SDE, AI Eng</span>
                </div>
              </div>

              {/* Recruiter Callout Box */}
              <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/40 text-xs text-indigo-200 leading-relaxed">
                <p className="font-semibold text-white mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Why Hire Mathan?
                </p>
                A solid computer science foundation, hands-on production internship experience, disciplined coding ethics, and eagerness to contribute immediately to engineering teams.
              </div>
            </div>

            {/* Academic Track Record Compact Box */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                <span>Academic Consistency</span>
              </h4>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-base font-bold text-white">7.50</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-tight">B.E. CSE</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-base font-bold text-white">7.70</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-tight">Class XII</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-base font-bold text-white">8.50</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-tight">Class X</div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
