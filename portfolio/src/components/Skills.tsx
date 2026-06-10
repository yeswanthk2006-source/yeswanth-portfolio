import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Code2, ShieldAlert, Cpu, Cloud, Globe2, BrainCircuit, Terminal } from 'lucide-react';
import { Skill } from '../types';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'all' | 'languages' | 'matrices'>('all');

  const skillsList: Skill[] = [
    // Languages
    { name: 'Python', level: 90, status: 'Master', category: 'core', color: 'from-cyan-400 to-blue-500' },
    { name: 'Java', level: 85, status: 'Advanced', category: 'core', color: 'from-amber-400 to-orange-500' },
    { name: 'JavaScript', level: 80, status: 'Advanced', category: 'core', color: 'from-yellow-400 to-amber-500' },
    { name: 'HTML & CSS', level: 95, status: 'Master', category: 'core', color: 'from-orange-400 to-red-500' },
    
    // Tech matrices
    { name: 'AI & Prompt Engineering', level: 90, status: 'Master', category: 'framework', color: 'from-purple-400 to-pink-500' },
    { name: 'Machine Learning Basics', level: 75, status: 'Exploring', category: 'framework', color: 'from-violet-400 to-fuchsia-500' },
    { name: 'Cloud Computing', level: 80, status: 'Advanced', category: 'framework', color: 'from-sky-400 to-indigo-500' },
    { name: 'Internet of Things (IoT)', level: 85, status: 'Advanced', category: 'framework', color: 'from-teal-400 to-emerald-500' },
    { name: 'Cybersecurity Basics', level: 75, status: 'Exploring', category: 'framework', color: 'from-emerald-400 to-teal-500' }
  ];

  const filteredSkills = skillsList.filter((skill) => {
    if (activeTab === 'languages') return skill.category === 'core';
    if (activeTab === 'matrices') return skill.category === 'framework';
    return true;
  });

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black/30">
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-cyber-blue/5 filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 mb-4 font-mono">
            <span className="w-1.5 h-1.5 bg-cyber-blue rounded-full animate-pulse"></span>
            <span className="text-[10px] tracking-widest text-[#00f0ff] uppercase">02 / COMPETENCY INTERFACE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            SKILLS <span className="text-cyber-blue">MATRIX</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyber-blue to-blue-500 mt-2 rounded"></div>
        </div>

        {/* Filters Tabs Option */}
        <div className="flex justify-center md:justify-start gap-4 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2 rounded text-xs font-mono uppercase tracking-widest transition-all cursor-pointer border ${
              activeTab === 'all'
                ? 'bg-cyber-blue text-black font-bold border-cyber-blue glow-blue'
                : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:border-white/20'
            }`}
          >
            ALL CAPABILITIES
          </button>
          <button
            onClick={() => setActiveTab('languages')}
            className={`px-5 py-2 rounded text-xs font-mono uppercase tracking-widest transition-all cursor-pointer border ${
              activeTab === 'languages'
                ? 'bg-cyber-blue text-black font-bold border-cyber-blue glow-blue'
                : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:border-white/20'
            }`}
          >
            LANGUAGES
          </button>
          <button
            onClick={() => setActiveTab('matrices')}
            className={`px-5 py-2 rounded text-xs font-mono uppercase tracking-widest transition-all cursor-pointer border ${
              activeTab === 'matrices'
                ? 'bg-cyber-blue text-black font-bold border-cyber-blue glow-blue'
                : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:border-white/20'
            }`}
          >
            FORWARDFACING TECH
          </button>
        </div>

        {/* Skill Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="cyber-card p-6 rounded-xl hover:border-cyber-blue/50 transition-all duration-300 group hover:shadow-[0_0_20px_rgba(0,240,255,0.1)] flex flex-col justify-between"
            >
              <div>
                {/* Upper metrics row */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2.5">
                    {skill.category === 'core' ? (
                      <Code2 className="w-4 h-4 text-cyber-blue" />
                    ) : (
                      <BrainCircuit className="w-4 h-4 text-cyber-purple animate-pulse" />
                    )}
                    <h3 className="font-tech text-white font-bold tracking-wide text-base">{skill.name}</h3>
                  </div>

                  {/* Badge status */}
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border border-white/10 ${
                    skill.status === 'Master' ? 'text-cyan-400 bg-cyan-950/20' :
                    skill.status === 'Advanced' ? 'text-purple-400 bg-purple-950/20' :
                    'text-gray-400 bg-gray-950/20'
                  }`}>
                    {skill.status}
                  </span>
                </div>

                {/* Meter visual bar */}
                <div className="space-y-2 mt-4">
                  <div className="flex justify-between text-xs font-mono text-gray-500">
                    <span>BANDWIDTH UPLOAD_SPEED</span>
                    <span>{skill.level}%</span>
                  </div>
                  
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: idx * 0.05 }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    />
                  </div>
                </div>
              </div>

              {/* Sub descriptor logs */}
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-500">
                <span>SECTOR_0{idx}: {skill.category === 'core' ? 'CORE_COMPILE_OK' : 'AGENTIC_RUNNING'}</span>
                <span>STATE_STABLE</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
