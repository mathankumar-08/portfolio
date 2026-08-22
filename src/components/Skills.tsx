import { useState } from 'react';
import { 
  Code2, 
  Layout, 
  Database, 
  Sparkles, 
  Wrench, 
  Users2, 
  Search, 
  CheckCircle, 
  Star,
  Info
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { motion, AnimatePresence } from 'motion/react';

export const Skills = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const tabs = [
    { id: 'all', label: 'All Skills', icon: Star },
    { id: 'languages', label: 'Languages', icon: Code2 },
    { id: 'frontend', label: 'Frontend', icon: Layout },
    { id: 'backend', label: 'Backend & DB', icon: Database },
    { id: 'ai', label: 'AI & GenAI', icon: Sparkles },
    { id: 'tools', label: 'Tools & DevOps', icon: Wrench },
    { id: 'soft', label: 'Soft Skills', icon: Users2 }
  ];

  const getIcon = (categoryKey: string) => {
    switch (categoryKey) {
      case 'languages': return Code2;
      case 'frontend': return Layout;
      case 'backend': return Database;
      case 'ai': return Sparkles;
      case 'tools': return Wrench;
      default: return Users2;
    }
  };

  const filteredCategories = skillCategories.map(cat => {
    if (activeTab !== 'all' && cat.categoryKey !== activeTab) {
      return null;
    }
    const matchingSkills = cat.skills.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tag?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (matchingSkills.length === 0) return null;
    return {
      ...cat,
      skills: matchingSkills
    };
  }).filter(Boolean);

  return (
    <section id="skills" className="py-20 md:py-28 bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-indigo-400">Tech Stack</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Curated proficiency across programming languages, full-stack frameworks, databases, and applied AI tools.
          </p>
        </div>

        {/* Controls: Search & Category Tabs */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-950/80 border border-slate-800 rounded-2xl w-full md:w-auto overflow-x-auto">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`skill-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Filter */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="skills-search-input"
              type="text"
              placeholder="Search skill (e.g. React, SQL, Java)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-slate-400 hover:text-white absolute right-3 top-1/2 -translate-y-1/2"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Skills Grid by Category */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => {
              if (!category) return null;
              const CategoryIcon = getIcon(category.categoryKey);

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl backdrop-blur-sm flex flex-col justify-between"
                >
                  <div>
                    {/* Category Titlebar */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-950/90 border border-indigo-800/60 flex items-center justify-center text-indigo-400 shadow-inner">
                          <CategoryIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white tracking-tight">{category.title}</h3>
                          <p className="text-xs text-slate-400 line-clamp-1">{category.description}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                        {category.skills.length} Skills
                      </span>
                    </div>

                    {/* Skill Cards / Bars */}
                    <div className="space-y-4">
                      {category.skills.map((skill) => {
                        const isExpanded = selectedSkill === skill.name;
                        return (
                          <div 
                            key={skill.name}
                            onClick={() => setSelectedSkill(isExpanded ? null : skill.name)}
                            className={`p-3 rounded-xl border transition-all cursor-pointer ${
                              isExpanded 
                                ? 'bg-slate-950 border-indigo-500/70 shadow-lg' 
                                : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-950'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs mb-2">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-white text-sm">{skill.name}</span>
                                {skill.tag && (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-950/70 text-indigo-300 border border-indigo-800/40">
                                    {skill.tag}
                                  </span>
                                )}
                                {skill.atsKeyword && (
                                  <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800/50 hidden sm:inline" title="Matched ATS Keyword">
                                    ATS
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-slate-400 text-[11px]">{skill.experience}</span>
                                <span className="font-mono font-bold text-indigo-400">{skill.level}%</span>
                              </div>
                            </div>

                            {/* Animated Level Bar */}
                            <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-500"
                                style={{ width: `${skill.level}%` }}
                              />
                            </div>

                            {/* Expandable Details on Click */}
                            {isExpanded && skill.description && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-2.5 pt-2.5 border-t border-slate-800 text-[11px] text-slate-300 flex items-start gap-1.5"
                              >
                                <Info className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                                <span>{skill.description}</span>
                              </motion.div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Click any skill to view context</span>
                    <span className="text-indigo-400">Verified Proficiency</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredCategories.length === 0 && (
          <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-slate-800">
            <p className="text-slate-400 text-sm">No skills matching "{searchQuery}". Try searching for Java, React, Node, or Python.</p>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-3 px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold"
            >
              Reset Search
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
