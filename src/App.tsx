import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { RecruiterBar } from './components/RecruiterBar';
import { ATSResumeModal } from './components/ATSResumeModal';
import { ProjectModal } from './components/ProjectModal';
import { DeploymentGuideModal } from './components/DeploymentGuideModal';
import { ToastContainer, ToastMessage } from './components/Toast';
import { ThemeMode, Project } from './types';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isDeploymentGuideOpen, setIsDeploymentGuideOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio_theme') as ThemeMode | null;
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('portfolio_theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    addToast('info', `Switched to ${nextTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
  };

  const addToast = (type: 'success' | 'info' | 'error', title: string, message?: string) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    const newToast: ToastMessage = { id, type, title, message };
    setToasts((prev) => [...prev.slice(-3), newToast]);

    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    addToast('success', `${label} Copied!`, text);
  };

  return (
    <div 
      id="portfolio-root" 
      className={`min-h-screen transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-slate-950 text-slate-100' 
          : 'bg-slate-900 text-slate-100'
      }`}
    >
      {/* Sticky Navigation */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
        onOpenDeploymentGuide={() => setIsDeploymentGuideOpen(true)}
      />

      <main id="portfolio-main-content">
        {/* Hero Section */}
        <Hero
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
          onCopyText={handleCopyText}
        />

        {/* About Section */}
        <About />

        {/* Skills & Tech Stack */}
        <Skills />

        {/* Projects & Case Studies */}
        <Projects
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* Work & Internships */}
        <Experience />

        {/* Education & Academics */}
        <Education />

        {/* Certifications */}
        <Certifications />

        {/* Contact Form & Channels */}
        <Contact onNotify={addToast} />
      </main>

      {/* Footer */}
      <Footer
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
        onOpenDeploymentGuide={() => setIsDeploymentGuideOpen(true)}
      />

      {/* Floating Recruiter Dock */}
      <RecruiterBar
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
        onCopyText={handleCopyText}
      />

      {/* ATS Resume Modal */}
      <ATSResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        onNotify={addToast}
      />

      {/* Project Case Study Deep Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Deployment & Setup Guide Modal */}
      <DeploymentGuideModal
        isOpen={isDeploymentGuideOpen}
        onClose={() => setIsDeploymentGuideOpen(false)}
        onNotify={addToast}
      />

      {/* Toast Notifications Container */}
      <ToastContainer
        toasts={toasts}
        onDismiss={dismissToast}
      />
    </div>
  );
}
