import { useState, useEffect } from 'react';
import Header from './components/Header';
import BackgroundParticles from './components/BackgroundParticles';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Bot from './components/Bot';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Navigate to sections smoothly when clicked in the nav
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Calculate header offset beautifully
      const headerOffset = 72;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Section scroll tracker for active link glow
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'certificates', 'contact'];
      const scrollPos = window.scrollY + 120; // offset parameter

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen text-[#e0e0e0] bg-[#050505] font-sans overflow-x-hidden scanline-bg">
      {/* Immersive Particle Canvas Space */}
      <BackgroundParticles />

      {/* Futuristic Fixed Header */}
      <Header onNavClick={handleNavClick} activeSection={activeSection} />

      {/* Main Content Layout */}
      <main className="relative z-10">
        
        {/* Hero Landing */}
        <Hero onNavClick={handleNavClick} />

        {/* Separation Decor strip */}
        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent"></div>

        {/* About Module */}
        <About />

        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-purple-500/10 to-transparent"></div>

        {/* Skills Interface */}
        <Skills />

        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-pink-500/10 to-transparent"></div>

        {/* Projects Compilation Showcase */}
        <Projects />

        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent"></div>

        {/* Interactive Internships & Education Timeline */}
        <Timeline />

        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-purple-500/15 to-transparent"></div>

        {/* Verified Credentials & Honors */}
        <Credentials />

        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#ff0055]/15 to-transparent"></div>

        {/* Secure Transceiver Communication Gateway */}
        <Contact />

      </main>

      {/* Floating AI Virtual Agent */}
      <Bot />

      {/* Global Uptime Footer */}
      <Footer />
    </div>
  );
}
