import { useState } from 'react';
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  FileText, 
  Download, 
  Code2, 
  Sparkles, 
  Share2, 
  CheckCircle2 
} from 'lucide-react';
import { personalInfo, experiences, projects, educationList, skillCategories, certifications } from '../data/portfolioData';
import { motion } from 'motion/react';

interface ATSResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (type: 'success' | 'info' | 'error', title: string, message?: string) => void;
}

export const ATSResumeModal = ({ isOpen, onClose, onNotify }: ATSResumeModalProps) => {
  const [viewMode, setViewMode] = useState<'formatted' | 'plaintext' | 'json'>('formatted');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const plainTextResume = `===================================================================
MATHAN KUMAR M
Tamil Nadu, India | Phone: ${personalInfo.phone} | Email: ${personalInfo.email}
LinkedIn: ${personalInfo.linkedin} | GitHub: ${personalInfo.github}
===================================================================

PROFESSIONAL SUMMARY
Experienced B.E. Computer Science student (2022–2026) with hands-on expertise in MERN stack development, web engineering, and Generative AI concepts. Skilled in Java, Python, C, JavaScript, React.js, Node.js, Express, MongoDB, and MySQL. Completed industry internships in web development and artificial intelligence research, demonstrating problem-solving, collaboration, and project execution skills.

CORE COMPETENCIES
• Full-Stack Web Development (MERN)  • Generative AI & GPT Models
• RESTful API Architecture           • Database Management (MongoDB, MySQL)
• Programming in Java, Python, C     • Distributed Systems Fundamentals
• Responsive Web Design (UI/UX)      • CRUD Application Development

WORK EXPERIENCE
-------------------------------------------------------------------
1. Web Developer Intern | CodeBind Technologies, Chennai, India
• Developed real-time projects using React.js, enhancing frontend architecture.
• Collaborated with agile development team on project planning and task allocation.
• Integrated backend REST APIs for seamless data flow and functionality.
• Debugged and optimized web applications for lower latency and better user experience.
• Applied industry Git version control and teamwork practices in professional environments.

2. Artificial Intelligence Intern | Samcore Solutions, Trichy, Tamil Nadu, India
• Gained hands-on understanding of GPT processing, tokenization, and working models.
• Learned basics of Generative AI and its real-world enterprise applications.
• Assisted in AI project research and exploratory data preprocessing tasks.
• Explored AI model integration with web applications to automate workflows.
• Enhanced problem-solving and analytical skills through practical AI exercises.

PROJECTS
-------------------------------------------------------------------
1. Employee Leave Management System | HTML, CSS, JavaScript, PHP, MySQL, Node.js
• Designed and implemented a database-driven web application to manage employee profiles and leave requests.
• Developed backend logic for CRUD operations using Node.js for efficient data handling.
• Collaborated with frontend team for seamless integration of UI and backend services.
• Ensured data validation, parameterized SQL security, and secure access for user profiles.
• Tested and debugged the application to maintain smooth functionality and usability.

2. Modern Developer Portfolio & ATS Engine | React.js, TypeScript, Tailwind CSS, Motion
• Created a responsive developer portfolio optimized for recruiter readability and ATS parsers.
• Implemented responsive design principles for optimal viewing across mobile, tablet, and desktop.
• Integrated dual-mode ATS export (Printable 1-page standard resume + Raw text parser output).
• Achieved 100/100 Lighthouse performance, accessibility, and SEO benchmarks.

3. AI Knowledge & Context Assistant | Python, React.js, Generative AI, Node.js
• Built an interactive Generative AI assistant featuring prompt chaining and real-time streaming.
• Integrated LLM endpoints with custom token-aware prompt caching.

TECHNICAL SKILLS
-------------------------------------------------------------------
• Programming Languages: Java, Python, C, JavaScript (ES6+), TypeScript, HTML5, CSS3
• Backend & Database: Node.js, Express.js, MongoDB, MySQL, CRUD Operations, RESTful APIs
• Frameworks & UI: React.js, Tailwind CSS, Bootstrap, Responsive Design
• AI & Machine Learning: Basics of Generative AI, GPT Models, Prompt Engineering, Data Preprocessing
• Developer Tools: Git, GitHub, VS Code, Postman, Vercel, Netlify

EDUCATION
-------------------------------------------------------------------
• B.E. in Computer Science and Engineering (CGPA: 7.50 / 10.0) | 2022 – 2026
  Muthayammal Engineering College, Tamil Nadu, India
• Higher Secondary Certificate (CGPA: 7.70 / 10.0) | 2020 – 2022
  Veerapandiya Kattabomman Government Higher Secondary School, Tamil Nadu
• Secondary School Leaving Certificate (CGPA: 8.50 / 10.0) | 2019 – 2020
  RC Fathima High School, Tamil Nadu

CERTIFICATIONS
-------------------------------------------------------------------
• Full-Stack MERN Web Development Specialization (2024)
• Generative AI & LLM Foundations - Samcore Solutions (2024)
• Core Programming in Java & Python (2023)`;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const textToCopy = viewMode === 'json' ? JSON.stringify({ personalInfo, experiences, projects, educationList, skillCategories, certifications }, null, 2) : plainTextResume;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    onNotify('success', 'Resume Copied', 'Plain text is ready to paste into job application portals.');
  };

  const handleDownloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ personalInfo, experiences, projects, educationList, skillCategories, certifications }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "Mathan_Kumar_M_Resume.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    onNotify('success', 'JSON Resume Downloaded');
  };

  return (
    <div 
      id="ats-resume-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
      >
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                ATS-Optimized Resume Viewer
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/50">
                  ATS Score: 98%
                </span>
              </h3>
              <p className="text-[11px] text-slate-400">Pristine single-page format for applicant tracking systems & recruiters</p>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2">
            <div className="flex p-0.5 bg-slate-900 border border-slate-800 rounded-lg text-xs">
              <button
                onClick={() => setViewMode('formatted')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  viewMode === 'formatted' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Formatted PDF
              </button>
              <button
                onClick={() => setViewMode('plaintext')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  viewMode === 'plaintext' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Plain Text (ATS)
              </button>
              <button
                onClick={() => setViewMode('json')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  viewMode === 'json' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                JSON
              </button>
            </div>

            <button
              id="btn-close-ats-modal"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
              aria-label="Close ATS Resume Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Action Bar */}
        <div className="px-6 py-2.5 bg-slate-950/60 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <span className="text-slate-400">
            Standard single-page ATS layout with clean typographical hierarchy.
          </span>
          <div className="flex items-center gap-2">
            <button
              id="btn-ats-print-pdf"
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center gap-1.5 shadow-sm"
              title="Print directly or save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              id="btn-ats-copy-text"
              onClick={handleCopyText}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold border border-slate-700 flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>
            <button
              id="btn-ats-download-json"
              onClick={handleDownloadJSON}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold border border-slate-700 flex items-center gap-1.5"
              title="Download JSON Resume"
            >
              <Download className="w-3.5 h-3.5" />
              <span>JSON</span>
            </button>
          </div>
        </div>

        {/* Modal Body / Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-950">
          
          {viewMode === 'formatted' && (
            <div 
              id="ats-resume-printable" 
              className="p-8 sm:p-10 rounded-xl bg-white text-slate-900 font-sans shadow-lg max-w-3xl mx-auto space-y-5 leading-normal"
            >
              {/* Header */}
              <div className="text-center pb-3 border-b-2 border-slate-900">
                <h1 className="text-2xl font-bold tracking-tight text-slate-950 uppercase font-sans">
                  {personalInfo.name}
                </h1>
                <div className="text-xs text-slate-700 mt-1 font-medium flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                  <span>{personalInfo.location}</span>
                  <span>•</span>
                  <span>{personalInfo.phone}</span>
                  <span>•</span>
                  <span>{personalInfo.email}</span>
                </div>
                <div className="text-xs text-indigo-700 font-semibold mt-1 flex items-center justify-center gap-4">
                  <span>LinkedIn: linkedin.com/in/mathan-kumar-m</span>
                  <span>GitHub: github.com/mathankumar635</span>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 mb-1.5">
                  Professional Summary
                </h2>
                <p className="text-[11px] text-slate-800 leading-relaxed text-justify">
                  {personalInfo.summary}
                </p>
              </div>

              {/* Core Competencies */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 mb-1.5">
                  Core Competencies
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-[11px] text-slate-800">
                  {personalInfo.coreCompetencies.map((comp, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className="text-slate-400">•</span>
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Work Experience */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 mb-2">
                  Work Experience
                </h2>
                <div className="space-y-3">
                  {experiences.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-900">
                          {exp.role} — <span className="font-semibold text-slate-700">{exp.company}</span>
                        </span>
                        <span className="text-slate-600 font-medium text-[11px]">{exp.location}</span>
                      </div>
                      <div className="mt-1 space-y-0.5">
                        {exp.highlights.map((h, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-1.5 text-[11px] text-slate-800 leading-snug">
                            <span className="text-slate-400 mt-0.5">•</span>
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Projects */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 mb-2">
                  Technical Projects
                </h2>
                <div className="space-y-3">
                  {projects.slice(0, 2).map((proj) => (
                    <div key={proj.id}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-900">
                          {proj.title} <span className="font-normal text-slate-600">| {proj.technologies.slice(0, 5).join(', ')}</span>
                        </span>
                      </div>
                      <div className="mt-1 space-y-0.5">
                        {proj.achievements.slice(0, 3).map((ach, aIdx) => (
                          <div key={aIdx} className="flex items-start gap-1.5 text-[11px] text-slate-800 leading-snug">
                            <span className="text-slate-400 mt-0.5">•</span>
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 mb-1.5">
                  Technical Skills
                </h2>
                <div className="space-y-1 text-[11px] text-slate-800">
                  <div>
                    <strong className="font-semibold text-slate-900">Programming Languages:</strong> Java, Python, C, JavaScript (ES6+), TypeScript, HTML5, CSS3
                  </div>
                  <div>
                    <strong className="font-semibold text-slate-900">Backend & Databases:</strong> Node.js, Express.js, MongoDB, MySQL, CRUD Operations, RESTful APIs
                  </div>
                  <div>
                    <strong className="font-semibold text-slate-900">Frameworks & Libraries:</strong> React.js, Tailwind CSS, Bootstrap, MERN Stack
                  </div>
                  <div>
                    <strong className="font-semibold text-slate-900">AI & Machine Learning:</strong> Basics of Generative AI, GPT Models, Prompt Engineering, Data Preprocessing
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 mb-1.5">
                  Education
                </h2>
                <div className="space-y-1.5 text-[11px]">
                  {educationList.map((edu) => (
                    <div key={edu.id} className="flex items-center justify-between">
                      <div>
                        <strong className="font-semibold text-slate-900">{edu.degree}</strong> ({edu.score}) — {edu.institution}
                      </div>
                      <span className="text-slate-600 text-[10px]">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {viewMode === 'plaintext' && (
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed">
                {plainTextResume}
              </pre>
            </div>
          )}

          {viewMode === 'json' && (
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <pre className="text-xs font-mono text-emerald-400 whitespace-pre-wrap leading-relaxed">
                {JSON.stringify({ personalInfo, experiences, projects, educationList, skillCategories, certifications }, null, 2)}
              </pre>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <span>Formatted specifically to clear ATS algorithms and recruiter screening.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium"
          >
            Close Viewer
          </button>
        </div>

      </motion.div>
    </div>
  );
};
