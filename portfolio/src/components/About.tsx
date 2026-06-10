import { motion } from 'motion/react';
import { Terminal, Shield, Cloud, Brain, Zap, ArrowRight, Heart } from 'lucide-react';

export default function About() {
  const corePassions = [
    {
      icon: Brain,
      title: 'Artificial Intelligence',
      desc: 'Exploring prompt engineering, LLM automation, agentic workflows, and customized computer vision suggestions.',
      color: 'text-cyber-blue border-cyber-blue/20 bg-cyber-blue/5',
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      desc: 'Securing structural protocols, inspecting hardware wire interfaces, and learning core threat mitigation.',
      color: 'text-cyber-pink border-cyber-pink/20 bg-cyber-pink/5',
    },
    {
      icon: Cloud,
      title: 'Cloud & IoT',
      desc: 'Developing telemetry sensor bridges, smart field monitors, and cloud microservices.',
      color: 'text-cyber-purple border-cyber-purple/20 bg-cyber-purple/5',
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyber-purple/5 filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 mb-4">
            <span className="w-1.5 h-1.5 bg-cyber-purple rounded-full animate-pulse"></span>
            <span className="text-[10px] font-mono tracking-widest text-cyber-purple uppercase">01 / DISCOVERY MODULE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            ABOUT <span className="text-cyber-purple">ME</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyber-purple to-pink-500 mt-2 rounded"></div>
        </div>

        {/* Double Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual terminal mockup */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyber-blue to-cyber-purple opacity-20 blur-md"></div>
            
            <div className="relative rounded-2xl border border-white/10 bg-[#090909]/95 overflow-hidden shadow-2xl">
              {/* Terminal Title Bar */}
              <div className="px-4 py-3 bg-black/60 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-cyber-pink"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-cyber-blue"></div>
                </div>
                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">
                  CORE_BIOS_INITIALIZED.sh
                </span>
                <div className="w-4"></div>
              </div>

              {/* Terminal Code Content */}
              <div className="p-6 font-mono text-xs sm:text-sm text-gray-300 space-y-4">
                <div className="flex items-start gap-2">
                  <span className="text-cyber-blue">{'>'}</span>
                  <span>neo fetch --developer</span>
                </div>
                
                <div className="pl-4 space-y-2 text-gray-400">
                  <p><span className="text-purple-400">entity_name:</span> "Yeswanth Kanduri"</p>
                  <p><span className="text-purple-400">program:</span> "Computer Science Engineering (CSE)"</p>
                  <p><span className="text-purple-400">class_rank:</span> "MITS Bachelors Student" (2024-2027)</p>
                  <p><span className="text-purple-400">gpa_index:</span> "7.77 / 10.0"</p>
                  <p><span className="text-purple-400">status:</span> "Building futuristic real-world solutions"</p>
                </div>

                <div className="flex items-start gap-2 pt-2 border-t border-white/5">
                  <span className="text-cyber-pink">{'>'}</span>
                  <span>cat motivations_manifesto.txt</span>
                </div>
                
                <p className="pl-4 text-xs italic text-gray-400 leading-relaxed">
                  "I am deeply committed to exploring AI, cloud architectures, cybersecurity, and Quantum Fundamentals. Building impactful designs that bridge software and hardware is my primary protocol."
                </p>

                <div className="flex items-center gap-2 pt-4">
                  <span className="w-2.5 h-4 bg-cyber-blue animate-pulse inline-block"></span>
                  <span className="text-[10px] text-cyber-blue/80 uppercase">CONNECTED REPOSITORY SECURE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Modern descriptive copy & focus badges */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-base sm:text-lg text-gray-300 leading-relaxed">
              <p>
                As a forward-thinking <strong className="text-white">Computer Science Engineering</strong> student at MITS, I dedicate my academic timeline to researching disruptive technologies. I operate at the intersection of AI modeling, smart hardware implementations, and network diagnostics.
              </p>
              <p>
                From designing <strong className="text-cyber-blue">IoT automated soil systems</strong> to training outfit models using Generative AI, my philosophy has always been to build real, scalable systems that can instantly impress top-tier recruiters, venture founders, and tech-leads.
              </p>
            </div>

            {/* Core passions cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {corePassions.map((passion) => {
                const IconComponent = passion.icon;
                return (
                  <div
                    key={passion.title}
                    className={`p-5 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${passion.color}`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <IconComponent className="w-5 h-5" />
                      <Zap className="w-3.5 h-3.5 opacity-60" />
                    </div>
                    <h3 className="font-tech text-white font-bold text-sm tracking-wide uppercase mb-1.5">
                      {passion.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      {passion.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Visual tech badge list */}
            <div className="pt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-gray-400">
              <span className="text-gray-500 uppercase font-bold">Primary Target Fields:</span>
              <span className="bg-white/5 border border-white/5 px-2.5 py-1 rounded">Generative AI</span>
              <span className="bg-white/5 border border-white/5 px-2.5 py-1 rounded">IoT Telemetry</span>
              <span className="bg-white/5 border border-white/5 px-2.5 py-1 rounded">Prompt Engineering</span>
              <span className="bg-white/5 border border-white/5 px-2.5 py-1 rounded">Quality Assurance</span>
              <span className="bg-white/5 border border-white/5 px-2.5 py-1 rounded">Quantum Fundamentals</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
