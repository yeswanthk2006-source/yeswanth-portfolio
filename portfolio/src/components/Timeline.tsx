import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Briefcase, Calendar, MapPin, Award, ArrowRight, Zap, Target } from 'lucide-react';
import { Education, Experience } from '../types';

export default function Timeline() {
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work');

  const experiences: Experience[] = [
    {
      id: 'e1',
      role: 'QA Inspector Internship',
      company: 'Trasccon Interconnection Systems',
      location: 'Bengaluru, India',
      duration: '6 Months Offline Internship',
      type: 'offline',
      details: [
        'Worked as a core Quality Assurance Inspector for high-end wire harness manufacturing pipelines.',
        'Audited engineering draft matches for complex cable assemblies and electro-mechanical cabinet integration setups.',
        'Verified safety tolerances and structural hardware integrations in compliance with precision safety standards.'
      ],
      tech: ['Hardware Schematics', 'Quality Audit Protocols', 'Cabinet Integration', 'Precision Verification']
    },
    {
      id: 'e2',
      role: 'Generative AI Internship',
      company: 'Saredufy Web Plus Academy',
      location: 'Remote Operation',
      duration: '6 Weeks Online Internship',
      type: 'online',
      details: [
        'Completed full-spectrum Generative AI conceptual training focused on machine learning fundamentals.',
        'Explored prompt designs, NLP models, Stable Diffusion patterns, and LLM text generation.',
        'Engineered ethical AI constraints and explored responsible usage strategies across active business sectors.'
      ],
      tech: ['Generative AI models', 'Natural Language Processing (NLP)', 'Machine Learning', 'Responsible AI Practices']
    }
  ];

  const educations: Education[] = [
    {
      id: 'ed1',
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'Madanapalle Institute of Technology & Science (MITS)',
      location: 'Madanapalle, Andhra Pradesh',
      duration: '2024 - 2027',
      gpa: '7.77 / 10',
      achievements: [
        'Won First Prize in Image Prompting – AURA Symposium',
        'Specializing in cloud infrastructures, advanced programming paradigms, and IoT development tracks'
      ]
    },
    {
      id: 'ed2',
      degree: 'Diploma in Electronics & Communication Engineering',
      institution: 'Govt Polytechnic Kalikiri',
      location: 'Kalikiri, Andhra Pradesh',
      duration: '2021 - 2023',
      gpa: '83% score metrics',
      achievements: [
        'Acquired comprehensive baselines in digital circuit architectures, microprocessor protocols, and hardware systems'
      ]
    },
    {
      id: 'ed3',
      degree: 'Schooling (MatriculationSecondary)',
      institution: 'Bhasyam English Medium High School',
      location: 'Tirupati, Andhra Pradesh',
      duration: '2020 - 2021',
      gpa: '100% outstanding GPA metrics',
      achievements: [
        'First Prize Winner in Srinivasa Ramanujan Mathematics Competition'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black/40">
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-cyber-blue/5 filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Heading */}
        <div className="mb-16 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 mb-4 font-mono">
              <span className="w-1.5 h-1.5 bg-cyber-purple rounded-full animate-pulse"></span>
              <span className="text-[10px] tracking-widest text-[#bd00ff] uppercase">04 / CHRONOLOGICAL INDEX</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
              JOURNEY & <span className="text-cyber-purple">TIMELINE</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-cyber-purple to-cyan-500 mt-2 rounded"></div>
          </div>

          {/* Toggle Switches inside a premium HUD layout */}
          <div className="bg-[#0c0c0c] border border-white/10 rounded-xl p-1 flex">
            <button
              onClick={() => setActiveTab('work')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'work'
                  ? 'bg-gradient-to-r from-cyber-purple to-pink-500 text-white font-bold glow-purple'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              INTERNSHIPS & EXP
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'education'
                  ? 'bg-gradient-to-r from-cyber-blue to-cyan-500 text-black font-bold glow-blue'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              ACADEMIC DATABASE
            </button>
          </div>
        </div>

        {/* Dynamic List pane with transitions */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'work' ? (
            <motion.div
              key="work-timeline"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8 relative before:absolute before:left-4 before:md:left-8 before:top-4 before:bottom-4 before:w-[1px] before:bg-white/10"
            >
              {experiences.map((exp, idx) => (
                <div key={exp.id} className="relative pl-10 md:pl-20 group">
                  {/* Timeline bullet coordinate dot */}
                  <div className="absolute left-2.5 md:left-6 top-1.5 w-4 h-4 rounded-full bg-cyber-purple border-4 border-[#050505] group-hover:scale-125 transition-transform glow-purple z-10"></div>

                  {/* Body Card */}
                  <div className="cyber-card p-6 rounded-xl border border-white/5 group-hover:border-cyber-purple/35 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                      <div>
                        <h3 className="font-tech text-white text-lg font-bold group-hover:text-cyber-purple transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-gray-300 font-medium">
                          {exp.company}
                        </p>
                      </div>

                      {/* Period Badge */}
                      <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-md px-3 py-1 font-mono text-xs text-gray-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    {/* Geography coordinate metadata info */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono mb-4">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{exp.location}</span>
                      <span className="text-gray-700">|</span>
                      <span className="text-cyber-purple uppercase font-bold text-[9px]">{exp.type} VERIFIED</span>
                    </div>

                    {/* Paragraph points */}
                    <ul className="space-y-2 mb-6">
                      {exp.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex gap-2 text-sm text-gray-300 font-sans leading-relaxed">
                          <span className="text-cyber-purple mt-1.5 select-none text-xs">▪</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech details */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                      {exp.tech.map((t) => (
                        <span key={t} className="bg-cyber-purple/10 border border-cyber-purple/10 px-2.5 py-0.5 rounded text-[10px] font-mono text-purple-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="education-timeline"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8 relative before:absolute before:left-4 before:md:left-8 before:top-4 before:bottom-4 before:w-[1px] before:bg-white/10"
            >
              {educations.map((edu, idx) => (
                <div key={edu.id} className="relative pl-10 md:pl-20 group">
                  {/* Timeline bullet coordinate dot */}
                  <div className="absolute left-2.5 md:left-6 top-1.5 w-4 h-4 rounded-full bg-cyber-blue border-4 border-[#050505] group-hover:scale-125 transition-transform glow-blue z-10"></div>

                  {/* Body Card */}
                  <div className="cyber-card p-6 rounded-xl border border-white/5 group-hover:border-cyber-blue/35 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                      <div>
                        <h3 className="font-tech text-white text-lg font-bold group-hover:text-cyber-blue transition-colors">
                          {edu.degree}
                        </h3>
                        <p className="text-sm text-gray-300 font-medium">
                          {edu.institution}
                        </p>
                      </div>

                      {/* Period Badge */}
                      <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-md px-3 py-1 font-mono text-xs text-gray-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{edu.duration}</span>
                      </div>
                    </div>

                    {/* GPA and Location info */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 font-mono mb-4">
                      <div className="flex items-center gap-1 text-teal-400">
                        <Zap className="w-3.5 h-3.5 shrink-0" />
                        <span className="font-bold">GPA INDEX: {edu.gpa}</span>
                      </div>
                      {edu.location && (
                        <>
                          <span className="text-gray-700">|</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 shrink-0" />{edu.location}</span>
                        </>
                      )}
                    </div>

                    {/* Accomplishments section */}
                    {edu.achievements && edu.achievements.length > 0 && (
                      <div className="space-y-2 mt-4 bg-teal-950/10 border border-teal-500/15 p-3 rounded-lg">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-teal-400 flex items-center gap-1">
                          <Target className="w-3 h-3" /> ACCOLADES CAPTURED
                        </span>
                        {edu.achievements.map((ach, aIdx) => (
                          <p key={aIdx} className="text-xs text-gray-300 flex items-start gap-1.5 font-sans">
                            <span className="text-teal-400">✓</span>
                            <span>{ach}</span>
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
}
