import { useState, useEffect } from 'react';
import { 
  FileText, 
  Mail, 
  Phone, 
  ArrowUp, 
  Copy, 
  Check, 
  Sparkles, 
  ChevronUp, 
  ChevronDown 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { motion, AnimatePresence } from 'motion/react';

interface RecruiterBarProps {
  onOpenResumeModal: () => void;
  onCopyText: (text: string, label: string) => void;
}

export const RecruiterBar = ({ onOpenResumeModal, onCopyText }: RecruiterBarProps) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(Math.max((window.scrollY / totalHeight) * 100, 0), 100);
        setScrollProgress(progress);
      }
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    onCopyText(personalInfo.email, 'Email Address');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div 
      id="recruiter-floating-dock"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 max-w-[94vw] sm:max-w-max"
    >
      <div className="flex items-center p-1.5 rounded-2xl bg-slate-900/90 dark:bg-slate-900/95 border border-slate-800 shadow-2xl backdrop-blur-xl text-slate-100">
        
        {/* Recruiter Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-indigo-300 border-r border-slate-800 mr-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Recruiter Quick Dock</span>
        </div>

        {/* ATS Resume CTA */}
        <button
          id="dock-btn-ats-resume"
          onClick={onOpenResumeModal}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all shadow-sm"
          title="Open ATS Resume & 1-Click Print"
        >
          <FileText className="w-3.5 h-3.5 text-emerald-400" />
          <span>ATS Resume</span>
        </button>

        {/* Quick Email */}
        <button
          id="dock-btn-copy-email"
          onClick={handleCopyEmail}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-950/60 hover:bg-slate-950 border border-slate-800 transition-all"
          title="Click to copy email"
        >
          {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Mail className="w-3.5 h-3.5 text-indigo-400" />}
          <span className="hidden sm:inline">Copy Email</span>
        </button>

        {/* Direct Call / Tel */}
        <a
          id="dock-btn-call"
          href={`tel:${personalInfo.phoneRaw}`}
          className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-950/60 hover:bg-slate-950 border border-slate-800 transition-all"
          title="Direct phone call"
        >
          <Phone className="w-3.5 h-3.5 text-emerald-400" />
          <span>Call</span>
        </a>

        {/* Hire Me CTA */}
        <a
          id="dock-btn-hire"
          href="#contact"
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Hire Mathan</span>
        </a>

        {/* Scroll To Top Button with Circular Progress */}
        {showScrollTop && (
          <button
            id="dock-btn-scroll-top"
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-all ml-1 relative group"
            title="Scroll to Top"
            aria-label="Scroll to top of page"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        )}

      </div>
    </div>
  );
};
