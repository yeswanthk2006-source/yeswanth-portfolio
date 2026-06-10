import { Github, Linkedin, Mail, Cpu } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#090909]/95 py-12 px-4 sm:px-6 lg:lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left side branding */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-white font-display font-black tracking-widest text-base">
            <Cpu className="w-4 h-4 text-cyber-blue" />
            <span>YESWANTH KANDURI</span>
          </div>
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1.5 leading-relaxed">
            BUILD FROM THE FUTURE. CONFIGURED SECURE IN CENTRAL CORES.
          </p>
        </div>

        {/* Copy center */}
        <div className="text-center text-xs text-gray-500 font-mono">
          <p>© {currentYear} Yeswanth Kanduri. All rights reserved.</p>
          <p className="text-[10px] text-gray-600 uppercase mt-0.5">LAT_PORTAL: V3000 // COMPILER: ES2022</p>
        </div>

        {/* Social hooks */}
        <div className="flex gap-4">
          <a
            href="https://github.com/yeswanthk2006"
            target="_blank"
            referrerPolicy="no-referrer"
            className="p-2 border border-white/10 rounded-lg hover:border-cyber-blue text-gray-400 hover:text-white bg-white/5 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            referrerPolicy="no-referrer"
            className="p-2 border border-white/10 rounded-lg hover:border-cyber-blue text-gray-400 hover:text-white bg-white/5 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:yeswanthk2006@gmail.com"
            className="p-2 border border-white/10 rounded-lg hover:border-cyber-blue text-gray-400 hover:text-white bg-white/5 transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}
