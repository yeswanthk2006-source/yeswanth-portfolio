import { Award, CheckCircle2, ShieldCheck, Microscope, Sparkles, Binary } from 'lucide-react';
import { Certificate, Achievement } from '../types';

export default function Credentials() {
  const certificatesList: Certificate[] = [
    {
      id: 'c1',
      name: 'Generative AI Internship Certificate',
      issuer: 'Saredufy Web Plus Academy',
      badgeType: 'ai',
    },
    {
      id: 'c2',
      name: 'Cloud Computing Bootcamp Certificate',
      issuer: 'Pragyashal Cloud Solutions',
      badgeType: 'cloud',
    },
    {
      id: 'c3',
      name: 'Quantum Fundamentals Certificate',
      issuer: 'Wiser Platform',
      badgeType: 'quantum',
    }
  ];

  const achievementsList: Achievement[] = [
    {
      id: 'a1',
      title: 'First Prize in Image Prompting',
      subtitle: 'AURA Symposium',
      details: 'Commanded generative latent-space models using innovative, high-fidelity prompt structures. Outperformed competitors in real-time aesthetic image synthesis matching complex topical references.',
    },
    {
      id: 'a2',
      title: 'Srinivasa Ramanujan Math Winner',
      subtitle: 'Mathematics Competition (School Level)',
      details: 'Demonstrated speed and quantitative prowess in algebra, calculus, and mathematical deduction. Secured first place at Bhasyam English Medium School.',
    }
  ];

  return (
    <section id="certificates" className="py-24 relative overflow-hidden bg-black/10">
      <div className="absolute top-12 left-1/3 w-80 h-80 bg-cyber-pink/5 filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Double Column Grid: Certificates on Left, Achievements on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Certificates */}
          <div className="lg:col-span-6 space-y-8">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 mb-4 font-mono">
                <span className="w-1.5 h-1.5 bg-cyber-pink rounded-full animate-pulse"></span>
                <span className="text-[10px] tracking-widest text-cyber-pink uppercase font-bold">05.A / CRYPTO CREDENTIALS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white uppercase">
                EARNED <span className="text-cyber-pink">CERTIFICATES</span>
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-cyber-pink to-purple-500 mt-2 rounded"></div>
            </div>

            <div className="space-y-4">
              {certificatesList.map((cert) => (
                <div
                  key={cert.id}
                  className="cyber-card cyber-card-glow-pink p-5 rounded-xl border transition-all duration-300 hover:scale-[1.01] flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    {/* Badge Icon depending on Type */}
                    <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-cyber-pink group-hover:bg-cyber-pink/15 group-hover:border-cyber-pink transition-all">
                      {cert.badgeType === 'ai' ? (
                        <Sparkles className="w-6 h-6 animate-pulse" />
                      ) : cert.badgeType === 'cloud' ? (
                        <ShieldCheck className="w-6 h-6" />
                      ) : (
                        <Binary className="w-6 h-6" />
                      )}
                    </div>

                    <div>
                      <h4 className="font-tech text-white text-base font-bold uppercase tracking-wider group-hover:text-cyber-pink transition-colors">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-gray-400 font-mono">
                        ISSUED_BY: {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 font-mono text-[9px] text-[#ff0055] bg-[#ff0055]/10 border border-[#ff0055]/30 px-2 py-0.5 rounded-full uppercase tracking-widest">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span>VERIFIED</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Achievements */}
          <div className="lg:col-span-6 space-y-8">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 mb-4 font-mono">
                <span className="w-1.5 h-1.5 bg-cyber-blue rounded-full animate-pulse"></span>
                <span className="text-[10px] tracking-widest text-[#00f0ff] uppercase font-bold">05.B / RECOGNIZED ACCLAIM</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white uppercase">
                CORE <span className="text-cyber-blue">ACHIEVEMENTS</span>
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-cyber-blue to-teal-400 mt-2 rounded"></div>
            </div>

            <div className="space-y-4">
              {achievementsList.map((ach) => (
                <div
                  key={ach.id}
                  className="cyber-card cyber-card-glow-blue p-5 rounded-xl border transition-all duration-300 hover:scale-[1.01] group flex flex-col justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-cyber-blue/10 border border-cyber-blue/20 flex items-center justify-center text-cyber-blue font-bold">
                      <Award className="w-5 h-5 animate-bounce" />
                    </div>

                    <div>
                      <h4 className="font-tech text-white text-base font-bold tracking-wider group-hover:text-cyber-blue transition-colors">
                        {ach.title}
                      </h4>
                      <p className="text-xs text-teal-400 font-mono uppercase font-bold mt-0.5 tracking-widest">
                        {ach.subtitle}
                      </p>
                      
                      <p className="text-xs text-gray-400 leading-relaxed font-sans mt-3">
                        {ach.details}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/5 mt-4 pt-3 flex font-mono text-[9px] text-gray-500 justify-between">
                    <span>INDEX_HONORS_PROTOCOL</span>
                    <span className="text-cyber-blue font-bold">VERIFIED_RECOGNITION</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
