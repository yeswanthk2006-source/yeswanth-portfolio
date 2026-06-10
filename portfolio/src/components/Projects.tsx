import { motion } from 'motion/react';
import { ExternalLink, Github, Cpu, Shirt, Thermometer, CloudRain, ShieldCheck, Database, Layout } from 'lucide-react';
import { Project } from '../types';

export default function Projects() {
  const projectsList: Project[] = [
    {
      id: 'p1',
      title: 'AI Fashion Stylist',
      category: 'Artificial Intelligence & Generative Designs',
      description: 'An AI-powered fashion recommendation engine that suggests personalized, aesthetic outfits based on user-defined preferences, color choices, occasion context, and seasonal metadata.',
      technologies: ['Generative AI', 'Python', 'ML Algorithms', 'React Interface', 'E-Commerce Logic'],
      githubUrl: 'https://github.com/yeswanthk2006',
      liveUrl: '#',
      glowColor: 'cyber-card-glow-purple',
    },
    {
      id: 'p2',
      title: 'IoT Smart Irrigation System',
      category: 'Smart Hardware & Cloud Systems',
      description: 'An automated smart irrigation system utilizing real-time soil moisture and ambient temperature sensor telemetry. Solves hydration waste by automating water distribution securely based on field moisture patterns.',
      technologies: ['IoT Hardware Sensors', 'Python Controllers', 'Cloud Telemetry', 'Alert Gateways', 'Real-time Datasets'],
      githubUrl: 'https://github.com/yeswanthk2006',
      liveUrl: '#',
      glowColor: 'cyber-card-glow-blue',
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-cyber-pink/5 filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Heading */}
        <div className="mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 mb-4 font-mono">
            <span className="w-1.5 h-1.5 bg-cyber-pink rounded-full animate-pulse"></span>
            <span className="text-[10px] tracking-widest text-cyber-pink uppercase">03 / COMPILED SYSTEMS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            FEATURED <span className="text-cyber-pink">PROJECTS</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyber-pink to-purple-500 mt-2 rounded"></div>
        </div>

        {/* Projects Layout containing 2 premium cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projectsList.map((project, idx) => {
            const isFirst = idx === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`cyber-card ${project.glowColor} p-6 sm:p-8 rounded-2xl flex flex-col justify-between group transition-all duration-500 relative overflow-hidden border`}
              >
                {/* Decorative scanning line animation on hover */}
                <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-white/50 to-transparent transform -translate-y-full group-hover:translate-y-[400px] transition-all duration-[2000ms] pointer-events-none"></div>

                <div>
                  {/* Category info */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                      PROJECT_DB_0{idx + 1} // {project.category}
                    </span>
                    {isFirst ? (
                      <Shirt className="w-5 h-5 text-cyber-purple" />
                    ) : (
                      <Cpu className="w-5 h-5 text-cyber-blue" />
                    )}
                  </div>

                  {/* Project Title */}
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-sm text-gray-300 leading-relaxed font-sans mb-8">
                    {project.description}
                  </p>

                  {/* Mock diagnostic logs/HUD specific to each project for high-end AI/Cyberpunk look */}
                  <div className="p-4 bg-black/45 rounded-lg border border-white/5 font-mono text-xs text-gray-400 space-y-2 mb-8">
                    <div className="flex justify-between text-[10px] text-gray-500 border-b border-white/5 pb-1">
                      <span>DATAFRAME_STATS</span>
                      <span>STATUS: PASSING</span>
                    </div>
                    {isFirst ? (
                      <>
                        <div className="flex justify-between">
                          <span>MODEL_ACCURACY:</span>
                          <span className="text-emerald-400">92.4%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>OCCASION_MATRIX_RESOLUTION:</span>
                          <span className="text-cyber-blue">COMPLETED</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex justify-between">
                          <span>TELEMETRY_LATENCY:</span>
                          <span className="text-cyber-blue">~12ms (LTE-M)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>VALVE_AUTOMATION_PROTOCOL:</span>
                          <span className="text-emerald-400">OK [SOLENOID-8]</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-white/5 border border-white/10 px-2.5 py-1 rounded text-xs font-mono text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-gray-500">
                    REQS: GIT_PULL_ACCESSIBLE
                  </span>

                  <div className="flex gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 hover:border-cyber-pink transition-all flex items-center gap-1.5 text-xs font-mono uppercase"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Code
                    </a>
                    <button
                      onClick={() => {
                        const targetNoticeId = `notice-${project.id}`;
                        const element = document.getElementById(targetNoticeId);
                        if (element) {
                          element.classList.remove('hidden');
                          setTimeout(() => {
                            element.classList.add('hidden');
                          }, 4500);
                        }
                      }}
                      className="p-2 bg-cyber-pink/10 hover:bg-cyber-pink text-gray-200 hover:text-black rounded-lg border border-cyber-pink/20 transition-all flex items-center gap-1.5 text-xs font-mono uppercase cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Demo link
                    </button>
                  </div>
                </div>

                {/* Inline feedback banner replace window.alert */}
                <div 
                  id={`notice-${project.id}`} 
                  className="hidden absolute bottom-2 left-6 right-6 bg-[#0c0c0e] border border-cyber-pink/30 text-cyber-pink px-4 py-3 rounded-lg text-xs font-mono animate-fade-in flex items-center gap-2 z-20 shadow-[0_0_15px_rgba(255,0,85,0.25)]"
                >
                  <span className="w-1.5 h-1.5 bg-cyber-pink rounded-full animate-ping shrink-0" />
                  <span>SYSTEM PROTOCOL ACTIVE: Live demo of {project.title} is currently restricted by target sandbox sandbox limits.</span>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
