import { useState } from 'react';
import { 
  X, 
  Terminal, 
  Globe, 
  Cloud, 
  Github, 
  Copy, 
  Check, 
  FolderTree, 
  Sparkles, 
  Layers, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';

interface DeploymentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (type: 'success' | 'info' | 'error', title: string, message?: string) => void;
}

export const DeploymentGuideModal = ({ isOpen, onClose, onNotify }: DeploymentGuideModalProps) => {
  const [activeTab, setActiveTab] = useState<'vercel' | 'netlify' | 'github' | 'local' | 'structure'>('vercel');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
    onNotify('success', 'Commands Copied to Clipboard');
  };

  const projectTree = `mathan-portfolio/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Sticky responsive navigation & active scroll spy
│   │   ├── Hero.tsx               # High-impact introduction & dynamic role rotator
│   │   ├── About.tsx              # Professional narrative, core competencies & highlights
│   │   ├── Skills.tsx             # Categorized tech proficiency bars & ATS keywords
│   │   ├── Projects.tsx           # Showcase for full-stack & AI projects
│   │   ├── Experience.tsx         # Industry internships timeline (CodeBind & Samcore)
│   │   ├── Education.tsx          # B.E. Computer Science, HSC & SSLC academic milestones
│   │   ├── Certifications.tsx     # Specialized credentials & competencies
│   │   ├── Contact.tsx            # Interactive message dispatch & 1-click email/phone copy
│   │   ├── ATSResumeModal.tsx     # 1-click printable ATS resume viewer & raw text copy
│   │   ├── ProjectModal.tsx       # Architectural deep dive & case study modal
│   │   ├── RecruiterBar.tsx       # Floating recruiter quick actions dock
│   │   └── Toast.tsx              # Toast feedback notification system
│   ├── data/
│   │   └── portfolioData.ts       # Structured ATS-optimized data models
│   ├── types.ts                   # TypeScript interfaces & type definitions
│   ├── index.css                  # Tailwind CSS styling & print media rules
│   ├── App.tsx                    # Master single-page application orchestrator
│   └── main.tsx                   # React root entry point
├── index.html                     # SEO metadata, OpenGraph tags & Google Fonts
├── package.json                   # Dependencies and build scripts
├── tsconfig.json                  # TypeScript compiler settings
└── vite.config.ts                 # Vite bundler & Tailwind configuration`;

  return (
    <div 
      id="deployment-guide-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-950/90 border border-indigo-800/60 flex items-center justify-center text-indigo-400">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Full Source Code, Setup & 1-Click Deployment Guide</h3>
              <p className="text-[11px] text-slate-400">Complete setup instructions for Vercel, Netlify, GitHub Pages, and local environment</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 py-2.5 bg-slate-950/70 border-b border-slate-800/80 flex flex-wrap items-center gap-2 shrink-0">
          {[
            { id: 'vercel', label: 'Vercel Deployment', icon: Globe },
            { id: 'netlify', label: 'Netlify Hosting', icon: Cloud },
            { id: 'github', label: 'GitHub Pages', icon: Github },
            { id: 'local', label: 'Local Development', icon: Terminal },
            { id: 'structure', label: 'File Architecture', icon: FolderTree }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-slate-950 space-y-6">
          
          {activeTab === 'vercel' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Globe className="w-4 h-4 text-cyan-400" />
                  Deploying to Vercel (Recommended for React & Vite)
                </h4>
                <button
                  onClick={() => handleCopyCode(
                    `# 1. Install Vercel CLI globally (optional) or deploy from GitHub\nnpm i -g vercel\n\n# 2. Log in and deploy from project directory\nvercel\n\n# 3. For Production release:\nvercel --prod`,
                    'vercel-cli'
                  )}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 flex items-center gap-1"
                >
                  {copiedSection === 'vercel-cli' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>Copy Commands</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300 space-y-2">
                <p className="text-slate-400"># Option A: Automatic Git Integration</p>
                <p>1. Push your code to your GitHub repository: <span className="text-indigo-400">github.com/mathankumar635/portfolio</span></p>
                <p>2. Go to <span className="text-cyan-400">vercel.com</span> &gt; Click "Add New Project" &gt; Import your repo.</p>
                <p>3. Framework Preset: <strong>Vite</strong></p>
                <p>4. Build Command: <code className="text-emerald-400">npm run build</code> | Output Directory: <code className="text-emerald-400">dist</code></p>
                <p>5. Click <strong>Deploy</strong>. Vercel provisions global edge SSL in &lt; 60 seconds.</p>
              </div>

              <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/40 text-xs text-slate-300">
                <strong className="text-white">Pro-tip for Single Page App routing:</strong> No extra configuration is needed as Vite bundles static assets directly into <code className="text-indigo-300 font-mono">dist/</code>.
              </div>
            </div>
          )}

          {activeTab === 'netlify' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-emerald-400" />
                  Deploying to Netlify
                </h4>
                <button
                  onClick={() => handleCopyCode(
                    `# Build command: npm run build\n# Publish directory: dist\n\n# Netlify Redirects (_redirects in public folder):\n/*    /index.html   200`,
                    'netlify-code'
                  )}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 flex items-center gap-1"
                >
                  {copiedSection === 'netlify-code' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>Copy Configuration</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300 space-y-2">
                <p className="text-slate-400"># Netlify App Setup</p>
                <p>1. Sign in to <span className="text-emerald-400">netlify.com</span> &gt; Click "Import from Git".</p>
                <p>2. Select repository and choose branch: <code className="text-indigo-300">main</code>.</p>
                <p>3. Build settings:</p>
                <p className="pl-4">• Build Command: <code className="text-emerald-400">npm run build</code></p>
                <p className="pl-4">• Publish directory: <code className="text-emerald-400">dist</code></p>
                <p>4. Deploy site!</p>
              </div>
            </div>
          )}

          {activeTab === 'github' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Github className="w-4 h-4 text-purple-400" />
                  Deploying to GitHub Pages
                </h4>
                <button
                  onClick={() => handleCopyCode(
                    `# Install gh-pages helper:\nnpm install --save-dev gh-pages\n\n# Add to package.json scripts:\n# "deploy": "gh-pages -d dist"\n\n# Build and deploy:\nnpm run build\nnpx gh-pages -d dist`,
                    'gh-pages-code'
                  )}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 flex items-center gap-1"
                >
                  {copiedSection === 'gh-pages-code' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>Copy GH Commands</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300 space-y-2">
                <p className="text-slate-400"># Steps for GitHub Pages</p>
                <p>1. In <code className="text-indigo-300">vite.config.ts</code>, ensure <code className="text-amber-300">base: './'</code> is set for relative asset paths.</p>
                <p>2. Run <code className="text-emerald-400">npm run build</code>.</p>
                <p>3. Deploy the <code className="text-emerald-400">dist/</code> directory to the <code className="text-indigo-300">gh-pages</code> branch via GitHub Actions or the CLI.</p>
              </div>
            </div>
          )}

          {activeTab === 'local' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-amber-400" />
                  Local Development & Build Instructions
                </h4>
                <button
                  onClick={() => handleCopyCode(
                    `# 1. Clone repository\ngit clone https://github.com/mathankumar635/portfolio.git\ncd portfolio\n\n# 2. Install dependencies\nnpm install\n\n# 3. Start local development server\nnpm run dev\n\n# 4. Compile production build\nnpm run build\n\n# 5. Preview production build locally\nnpm run preview`,
                    'local-code'
                  )}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 flex items-center gap-1"
                >
                  {copiedSection === 'local-code' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>Copy Dev Commands</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300 space-y-2">
                <p className="text-slate-400"># Commands:</p>
                <p className="text-emerald-400">git clone https://github.com/mathankumar635/portfolio.git</p>
                <p className="text-emerald-400">npm install</p>
                <p className="text-emerald-400">npm run dev</p>
                <p className="text-slate-400 mt-2"># Server runs on: http://localhost:3000</p>
              </div>
            </div>
          )}

          {activeTab === 'structure' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <FolderTree className="w-4 h-4 text-indigo-400" />
                  Modular Project Directory Architecture
                </h4>
                <button
                  onClick={() => handleCopyCode(projectTree, 'tree-code')}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 flex items-center gap-1"
                >
                  {copiedSection === 'tree-code' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>Copy Tree</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
                {projectTree}
              </pre>
            </div>
          )}

          {/* Enhancement Suggestions for Recruiters */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Recommended Future Enhancements & Extensions:</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80">
                <strong className="text-white block mb-1">1. Custom Domain & Analytics</strong>
                Link custom domain (e.g. <code className="text-indigo-300">mathankumar.dev</code>) and integrate privacy-first analytics (Cloudflare / Plausible).
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80">
                <strong className="text-white block mb-1">2. Live Interactive Playgrounds</strong>
                Embed interactive code sandboxes demonstrating real-time React component states or live API mocks.
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80">
                <strong className="text-white block mb-1">3. Blog / Technical Articles</strong>
                Add an MDX / Markdown technical blog sharing insights on Generative AI pipelines and MERN optimization.
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80">
                <strong className="text-white block mb-1">4. CI/CD GitHub Actions Workflow</strong>
                Set up automated linting and unit test execution on every pull request to ensure 100% test coverage.
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <span>Ready for instant deployment on any modern cloud hosting provider.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium"
          >
            Close Guide
          </button>
        </div>
      </motion.div>
    </div>
  );
};
