import { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  FileText, 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle, 
  Sparkles, 
  Terminal, 
  Code2, 
  Layers, 
  Cpu, 
  Copy, 
  Check 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenResumeModal: () => void;
  onCopyText: (text: string, label: string) => void;
}

export const Hero = ({ onOpenResumeModal, onCopyText }: HeroProps) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    onCopyText(personalInfo.email, 'Email Address');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section 
      id="hero" 
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle Background Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/70 border border-indigo-800/60 text-indigo-300 text-xs font-semibold mb-6 shadow-inner backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Open for Full-Time SDE & Internship Roles (2026 Batch)</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15]"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-200">{personalInfo.name}</span>
            </motion.h1>

            {/* Dynamic Role Rotator */}
            <div className="h-9 sm:h-10 mt-3 flex items-center">
              <span className="text-lg sm:text-2xl font-bold text-slate-300">
                A Passionate{' '}
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="text-indigo-400 underline decoration-indigo-500/50 underline-offset-4"
                >
                  {personalInfo.roles[roleIndex]}
                </motion.span>
              </span>
            </div>

            {/* Tagline / Elevator Pitch */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 mt-5 max-w-2xl leading-relaxed"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Location & Quick Contact Pills */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3 mt-6 text-xs text-slate-300"
            >
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>2 Completed Internships (Web & AI)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>MERN Stack + Java + Python</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5 mt-8 w-full sm:w-auto"
            >
              <a
                id="btn-hero-explore-projects"
                href="#projects"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                id="btn-hero-view-ats-resume"
                onClick={onOpenResumeModal}
                className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>View ATS Resume / CV</span>
              </button>

              <a
                id="btn-hero-contact-me"
                href="#contact"
                className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-sm text-slate-300 hover:text-white bg-slate-950/60 hover:bg-slate-900 border border-slate-800 transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>Hire / Contact</span>
              </a>
            </motion.div>

            {/* Social Links Bar */}
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-800/80 w-full">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Connect:</span>
              
              <a
                id="hero-social-github"
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                title="GitHub Profile"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                id="hero-social-linkedin"
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <button
                id="hero-social-copy-email"
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs transition-colors"
                title="Click to copy email address"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
                <span className="font-mono">{personalInfo.email}</span>
              </button>

              <a
                id="hero-social-phone"
                href={`tel:${personalInfo.phoneRaw}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs transition-colors hidden sm:flex"
                title="Call directly"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>{personalInfo.phone}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Developer Terminal / Profile Highlight */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full max-w-md rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl"
            >
              {/* Terminal Titlebar */}
              <div className="px-4 py-3 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="text-xs text-slate-400 font-mono ml-2">mathan@fullstack-dev: ~</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-indigo-400 font-mono">
                  <Terminal className="w-3 h-3" />
                  <span>zsh</span>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-xs space-y-4 text-slate-300">
                <div>
                  <span className="text-emerald-400">mathan@dev</span>:<span className="text-cyan-400">~</span>$ cat profile.json
                </div>
                
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800/80 space-y-2 text-[11px] leading-relaxed">
                  <div>
                    <span className="text-slate-500">"candidate":</span> <span className="text-indigo-300">"{personalInfo.name}"</span>,
                  </div>
                  <div>
                    <span className="text-slate-500">"degree":</span> <span className="text-indigo-300">"B.E. Computer Science (2022-2026)"</span>,
                  </div>
                  <div>
                    <span className="text-slate-500">"institution":</span> <span className="text-amber-300">"Muthayammal Engg College"</span>,
                  </div>
                  <div>
                    <span className="text-slate-500">"academics":</span> <span className="text-emerald-300">"CGPA: 7.50 / 10.0"</span>,
                  </div>
                  <div>
                    <span className="text-slate-500">"specializations":</span> [
                    <div className="pl-4 text-cyan-300">
                      "MERN Stack (React, Node, Express, Mongo)",<br/>
                      "Generative AI & GPT Models",<br/>
                      "MySQL / Relational CRUD Architecture",<br/>
                      "Java & Python Algorithms"
                    </div>
                    ],
                  </div>
                  <div>
                    <span className="text-slate-500">"internships":</span> [
                    <div className="pl-4 text-emerald-300">
                      "CodeBind Technologies (Web Dev)",<br/>
                      "Samcore Solutions (AI & LLMs)"
                    </div>
                    ],
                  </div>
                  <div>
                    <span className="text-slate-500">"recruiterStatus":</span> <span className="text-emerald-400 font-bold">"AVAILABLE_FOR_IMMEDIATE_HIRE"</span>
                  </div>
                </div>

                {/* Live Terminal Command output */}
                <div className="pt-2">
                  <div className="text-slate-400 flex items-center justify-between">
                    <span>Active Skills Load:</span>
                    <span className="text-emerald-400 font-bold">100% Ready</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full w-full"></div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400 border-t border-slate-800">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-400" /> ATS Scored: 98/100
                  </span>
                  <span className="text-cyan-400">Tamil Nadu, India</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Metrics Bento Row */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-md mt-4">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
                <div className="text-2xl font-extrabold text-white">2+</div>
                <div className="text-xs text-slate-400 font-medium mt-0.5">Corporate Internships</div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
                <div className="text-2xl font-extrabold text-indigo-400">7.50</div>
                <div className="text-xs text-slate-400 font-medium mt-0.5">B.E. Computer Science CGPA</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
