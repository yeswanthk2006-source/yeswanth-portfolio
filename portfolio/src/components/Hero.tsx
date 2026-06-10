import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal, FileText, ArrowUpRight, Github, Linkedin, Smartphone, Mail, Award, CheckCircle } from 'lucide-react';

interface HeroProps {
  onNavClick: (sectionId: string) => void;
}

export default function Hero({ onNavClick }: HeroProps) {
  const [typedText, setTypedText] = useState('');
  const [showCopyAlert, setShowCopyAlert] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  
  const subroles = [
    'AI Enthusiast',
    'Full Stack Learner',
    'Cybersecurity & Generative AI Explorer',
    'Computer Science Student'
  ];
  
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Custom typing effect implementation safely bound to React cycle
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = subroles[roleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 45);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 75);
    }

    if (!isDeleting && charIndex === currentFullText.length) {
      timer = setTimeout(() => setIsDeleting(true), 2400); // Wait on completed word
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % subroles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  // Handle Clipboard Copy of Resume
  const handleCopyResumeText = () => {
    const rawText = `
YESWANTH KANDURI
Phone: +91 7386953362
Email: yeswanthk2006@gmail.com
Address: 2-2091, Chenna Reddy Colony, Pileru 517214, Andhra Pradesh, India

EDUCATION
- B.Tech in Computer Science Engineering (Madanapalle Institute of Technology & Science) | 2024 - 2027 (GPA: 7.77)
- Diploma in ECE (Govt Polytechnic, Kalikiri) | 2021 - 2023 (GPA: 83%)
- Matriculation (Bhasyam English Medium High School, Tirupati) | 2020 - 2021 (GPA: 100%)

PROJECTS
1. IoT Based Smart Irrigation System
   A smart irrigation system using soil moisture and temperature sensors to automate watering and monitor field conditions in real-time.
2. AI Fashion Stylist
   An AI website that suggests personalized outfits based on preferences, color choices, occasion, and season.

INTERNSHIPS
- QA Inspector Internship (Trasccon Interconnection Systems, Bengaluru) - 6 Months Offline
  Specialized in wire harnesses, cable assemblies, and electro-mechanical cabinet integrations.
- Generative AI Internship (Saredufy Web Plus Academy) - 6 Weeks Online
  Learned machine learning, natural language processing, and responsible AI.

CERTIFICATES
- Generative AI Internship Certificate (Saredufy Web Plus Academy)
- Cloud Computing Bootcamp Certificate (Pragyashal Cloud Solutions)
- Quantum Fundamentals Certificate (by Wiser)

ACHIEVEMENTS
- First Prize in Image Prompting (AURA Symposium)
- Srinivasa Ramanujan Mathematics Competition winner (School Level)
`;

    navigator.clipboard.writeText(rawText.trim());
    setShowCopyAlert(true);
    setTimeout(() => setShowCopyAlert(false), 2000);
  };

  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Visual cyber grids layer */}
      <div className="absolute inset-x-0 top-0 h-full cyber-grid z-0 opacity-45 pointer-events-none"></div>

      {/* Cybernetic horizontal overlay strip */}
      <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-blue/30 to-transparent"></div>
      <div className="absolute top-2/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-purple/20 to-transparent"></div>

      {/* Futuristic Background Blur lights */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-cyber-blue/5 filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyber-purple/5 filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">
        {/* Holographic Uptime Shield badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 bg-black/60 border border-cyber-blue/30 px-4 py-1.5 rounded-full mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyber-blue animate-spin" />
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-300">
            SYSTEM VERSION: YK-3000 PROTOTYPE
          </span>
        </motion.div>

        {/* Big Animated Center Container */}
        <div className="text-center max-w-4xl">
          {/* Subtle tag */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-mono tracking-[0.4em] text-cyber-purple uppercase mb-4"
          >
            WELCOME TO THE COGNITIVE REPOSITORY OF
          </motion.p>

          {/* Glowing Majestic Name */}
          <motion.h1
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl sm:text-6xl md:text-8xl font-display font-black tracking-tight text-white mb-6"
          >
            YESWANTH <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-teal-300 to-cyber-purple drop-shadow-[0_0_20px_rgba(0,240,255,0.2)]">KANDURI</span>
          </motion.h1>

          {/* Typing Effect Subtitle Container */}
          <div className="h-14 sm:h-10 mb-10 overflow-hidden flex items-center justify-center">
            <span className="text-base sm:text-2xl font-tech text-gray-300 tracking-wider font-light">
              <span className="text-cyber-blue">{'['}</span>{' '}
              {typedText}
              <span className="animate-pulse font-bold text-cyber-blue"> |</span>
              {' '}<span className="text-cyber-blue">{']'}</span>
            </span>
          </div>

          {/* Centralized metrics box - HUD visual */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 mb-12 bg-black/40 border border-white/10 rounded-xl max-w-2xl mx-auto backdrop-blur-sm"
          >
            <div className="text-center">
              <span className="block text-[10px] font-mono text-gray-500 uppercase">CSE Student</span>
              <span className="font-tech text-sm font-medium text-white">MITS (2024-27)</span>
            </div>
            <div className="text-center border-l border-white/5">
              <span className="block text-[10px] font-mono text-gray-500 uppercase">Engineering B.Tech</span>
              <span className="font-tech text-sm font-medium text-cyber-blue">GPA: 7.77</span>
            </div>
            <div className="text-center border-l border-white/5">
              <span className="block text-[10px] font-mono text-gray-500 uppercase">Saredufy AI</span>
              <span className="font-tech text-sm font-medium text-cyber-purple">GenAI Certified</span>
            </div>
            <div className="text-center border-l border-white/5">
              <span className="block text-[10px] font-mono text-gray-500 uppercase">Image Prompting</span>
              <span className="font-tech text-sm font-medium text-amber-400">1st Prize Winner</span>
            </div>
          </motion.div>

          {/* Call-to-Action Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 py-8"
          >
            {/* View Projects CTA */}
            <button
              onClick={() => onNavClick('projects')}
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-gradient-to-r from-cyber-blue to-cyan-500 text-black font-tech font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-all hover:scale-105 cursor-pointer shadow-[0_4px_20px_rgba(0,240,255,0.3)] hover:shadow-[0_4px_30px_rgba(0,240,255,0.65)]"
            >
              <Terminal className="w-4 h-4" />
              View Projects
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </button>

            {/* Resume Model Trigger */}
            <button
              onClick={() => setShowResumeModal(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-white/5 hover:bg-white/10 text-white font-tech font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 border border-white/15 hover:border-cyber-blue transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4 text-cyber-blue animate-pulse" />
              Interactive Resume
            </button>

            {/* Contact CTA */}
            <button
              onClick={() => onNavClick('contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-black/40 hover:bg-black/80 text-gray-300 hover:text-white font-tech font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 border border-white/10 hover:border-cyber-purple transition-all cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Float cybernetic coordinate links */}
        <div className="absolute bottom-4 left-4 hidden md:flex items-center gap-4 text-[10px] font-mono text-gray-400">
          <span>LAT_DECV: 13.62 // LNG_DECV: 78.50</span>
          <span>●</span>
          <span>CHOPPER RE_INDEXED</span>
        </div>
      </div>

      {/* Cybernetic Resume Digital Matrix Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl bg-[#0e0e1a] border border-cyber-blue/30 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.15)] max-h-[85vh] flex flex-col"
            >
              {/* Header decor */}
              <div className="px-6 py-4 bg-black/60 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-cyber-pink"></div>
                  <span className="font-display text-xs tracking-widest text-white uppercase font-bold">
                    RESUME_MATRIX.SRC
                  </span>
                </div>
                <button
                  onClick={() => setShowResumeModal(false)}
                  className="p-1 text-gray-400 hover:text-white border border-white/10 bg-white/5 rounded text-xs px-2.5 hover:border-cyber-pink"
                >
                  CLOSE
                </button>
              </div>

              {/* Resume Body */}
              <div className="p-6 overflow-y-auto text-left space-y-6 text-sm font-sans text-gray-300">
                <div className="border-b border-white/5 pb-4">
                  <h2 className="text-2xl font-bold text-white tracking-wide">Yeswanth Kanduri</h2>
                  <p className="text-cyber-blue font-mono text-xs uppercase mt-1">Computer Science Engineering Student</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-gray-400 font-mono">
                    <span className="flex items-center gap-1"><Smartphone className="w-3 h-3" /> +91 7386953362</span>
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> yeswanthk2006@gmail.com</span>
                    <span>📍 Pileru, Andhra Pradesh, India</span>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h3 className="text-xs font-mono tracking-widest text-cyber-purple uppercase mb-2">1. ACADEMIC DATABASES</h3>
                  <div className="space-y-4">
                    <div className="bg-white/5 p-3 rounded border border-white/5">
                      <div className="flex justify-between font-tech text-white">
                        <span>B.Tech in Computer Science Engineering</span>
                        <span className="text-cyber-blue">2024 - 2027</span>
                      </div>
                      <p className="text-xs text-gray-400">Madanapalle Institute of Technology & Science (MITS)</p>
                      <p className="text-xs font-mono mt-1 text-teal-400">GPA: 7.77 / 10</p>
                    </div>

                    <div className="bg-white/5 p-3 rounded border border-white/5">
                      <div className="flex justify-between font-tech text-white">
                        <span>Diploma in Electronics & Communication Eng</span>
                        <span className="text-cyber-blue">2021 - 2023</span>
                      </div>
                      <p className="text-xs text-gray-400">Govt Polytechnic, Kalikiri</p>
                      <p className="text-xs font-mono mt-1 text-teal-400">GPA: 83%</p>
                    </div>
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <h3 className="text-xs font-mono tracking-widest text-cyber-purple uppercase mb-2">2. PROFESSIONAL OPERATIONS</h3>
                  <div className="space-y-4">
                    <div className="bg-white/5 p-3 rounded border border-white/5">
                      <div className="flex justify-between font-tech text-white">
                        <span>QA Inspector Internship</span>
                        <span className="text-cyber-blue text-xs font-mono">6 Months Offline</span>
                      </div>
                      <p className="text-xs text-gray-400">Trasccon Interconnection Systems, Bengaluru</p>
                      <ul className="list-disc pl-4 text-xs mt-2 text-gray-400 space-y-1">
                        <li>Quality assurance inspector in specialized wire harnesses, key cable assemblies, and electro-mechanical cabinet integrations.</li>
                      </ul>
                    </div>

                    <div className="bg-white/5 p-3 rounded border border-white/5">
                      <div className="flex justify-between font-tech text-white">
                        <span>Generative AI Internship</span>
                        <span className="text-cyber-blue text-xs font-mono">6 Weeks Online</span>
                      </div>
                      <p className="text-xs text-gray-400">Saredufy Web Plus Academy</p>
                      <ul className="list-disc pl-4 text-xs mt-2 text-gray-400 space-y-1">
                        <li>Learned concepts of machine learning, NLP processing, stable prompting, and responsible ethical AI.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h3 className="text-xs font-mono tracking-widest text-cyber-purple uppercase mb-2">3. COMPILED SYSTEMS</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-white/5 p-3 rounded border border-white/5">
                      <p className="font-tech text-white text-xs uppercase font-bold text-cyber-blue">IoT Smart Irrigation System</p>
                      <p className="text-xs text-gray-400 mt-1">
                        Automated smart watering utilizing thermal & humidity sensors to report farm telemetry.
                      </p>
                    </div>
                    <div className="bg-white/5 p-3 rounded border border-white/5">
                      <p className="font-tech text-white text-xs uppercase font-bold text-cyber-purple">AI Fashion Stylist</p>
                      <p className="text-xs text-gray-400 mt-1">
                        AI-led recommendation suggestions adapting clothes parameters to user color styles and occasions.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <h3 className="text-xs font-mono tracking-widest text-cyber-purple uppercase mb-2">4. ACCOLADES CORE</h3>
                  <div className="space-y-2 text-xs">
                    <p className="flex items-center gap-2"><Award className="w-4 h-4 text-amber-400" /> First Prize in Image Prompting (AURA Symposium)</p>
                    <p className="flex items-center gap-2"><Award className="w-4 h-4 text-amber-400" /> Winner in Srinivasa Ramanujan Mathematics Competition</p>
                  </div>
                </div>
              </div>

              {/* Footer action */}
              <div className="px-6 py-4 bg-black/60 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
                <span className="text-xs font-mono text-gray-400">OUTPUT_FORMAT: COMPILED_TEXT_MATRIX</span>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={handleCopyResumeText}
                    className="flex-1 sm:flex-none bg-cyber-blue text-black font-tech font-bold uppercase text-[11px] px-4 py-2.5 rounded hover:bg-cyber-blue/80 transition-colors cursor-pointer flex items-center justify-center gap-1"
                  >
                    {showCopyAlert ? <CheckCircle className="w-3.5 h-3.5" /> : null}
                    {showCopyAlert ? 'COPIED TO MEMORY' : 'COPY RAW TEXT'}
                  </button>
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="flex-1 sm:flex-none border border-white/20 bg-white/5 hover:bg-white/10 text-white font-tech font-bold uppercase text-[11px] px-4 py-2.5 rounded transition-all cursor-pointer"
                  >
                    PRINT / EXPORT PDF
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
