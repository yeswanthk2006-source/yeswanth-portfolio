import { useState, useEffect } from 'react';
import { Menu, X, Cpu, ShieldAlert, Clock } from 'lucide-react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavClick, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState('');

  // Update futuristic real-time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getUTCHours()).padStart(2, '0');
      const minutes = String(now.getUTCMinutes()).padStart(2, '0');
      const seconds = String(now.getUTCSeconds()).padStart(2, '0');
      setTime(`${hours}:${minutes}:${seconds} UTC`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certificates', label: 'Credentials' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[#06060c]/85 border-b border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavClick('hero')}>
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-cyber-blue/10 border border-cyber-blue/30 overflow-hidden">
            <Cpu className="w-5 h-5 text-cyber-blue animate-pulse" />
            <div className="absolute inset-0 bg-cyber-blue/5 rounded-lg filter blur-md"></div>
          </div>
          <div>
            <span className="font-display font-black tracking-widest text-lg text-white">
              YESWANTH<span className="text-cyber-blue">.K</span>
            </span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-[9px] font-mono tracking-wider text-emerald-400 uppercase">SYSTEM ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavClick(item.id)}
              className={`relative py-1 text-sm font-tech tracking-wider uppercase transition-colors duration-300 ${
                activeSection === item.id 
                  ? 'text-cyber-blue font-semibold' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyber-blue to-cyber-purple glow-blue"></span>
              )}
            </button>
          ))}
        </nav>

        {/* Dynamic UTC Tech metrics display conforming to Elegant Dark HUD standards */}
        <div className="hidden xl:flex items-center gap-4 bg-white/5 border border-white/10 rounded-lg px-4 py-1.5 text-[10px] font-mono">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_#22d3ee]"></div>
            <span className="text-cyan-400 uppercase font-black tracking-wider">System Status: Optimal</span>
          </div>
          <span className="text-white/20">|</span>
          <div className="text-white/50 tracking-wider">YK-OS // PERSONAL_PORTFOLIO_V2.0.35</div>
          <span className="text-white/20">|</span>
          <div className="flex items-center gap-1">
            <span className="text-gray-400">LAT:</span>
            <span className="text-cyber-purple font-bold">13.62° N</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-gray-400">LON:</span>
            <span className="text-cyber-blue font-bold">79.41° E</span>
          </div>
          <span className="text-white/20">|</span>
          <div className="flex items-center gap-1 text-cyber-pink">
            <Clock className="w-3 h-3" />
            <span>{time}</span>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-3">
          {/* Smaller UTC clock for mobile */}
          <div className="bg-white/5 border border-white/10 rounded px-2 py-1 text-[10px] font-mono text-cyber-purple">
            {time.split(' ')[0]}
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-400 hover:text-white transition-colors border border-white/10 rounded bg-white/5"
          >
            {isOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0a0a14] border-b border-white/10 py-4 px-6 animate-fade-in">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavClick(item.id);
                  setIsOpen(false);
                }}
                className={`py-2 text-left text-sm font-tech tracking-wider uppercase border-b border-white/5 transition-colors ${
                  activeSection === item.id ? 'text-cyber-blue font-bold pl-2 border-l-2 border-l-cyber-blue' : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
