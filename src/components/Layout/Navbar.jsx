import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu, Terminal as TerminalIcon, Shield } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Events', href: '#events' },
  { name: 'Schedule', href: '#timeline' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Departments', href: '#departments' },
];

const Navbar = ({ onToggleConsole, isConsoleOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['about', 'timeline', 'events', 'departments', 'team'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 200) {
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
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-2 px-4' : 'py-6 px-10'}`}>
      <div className={`container mx-auto tech-hud-panel border-x-0 rounded-none md:rounded-full px-6 py-3 flex justify-between items-center transition-all duration-500 ${scrolled ? 'bg-black/80 border-hud-primary/40 shadow-lg' : 'bg-black/20 border-transparent'}`}>
        <div className="absolute top-0 left-10 w-20 h-px bg-hud-primary/30" />
        <div className="absolute bottom-0 right-10 w-20 h-px bg-hud-primary/30" />
        
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 group z-10"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center border border-hud-primary/40 bg-hud-primary/5 group-hover:border-hud-primary transition-all duration-300">
               <Shield size={22} className="text-hud-primary animate-pulse" />
            </div>
            <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-hud-primary opacity-0 group-hover:opacity-100 transition-all" />
            <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-hud-primary opacity-0 group-hover:opacity-100 transition-all" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black font-orbitron tracking-tight leading-none">
              TECHETC <span className="text-hud-primary">2K26</span>
            </span>
            <span className="text-[8px] font-mono text-hud-primary/40 uppercase tracking-widest mt-1">OFFICIAL_DIGITAL_PORTAL</span>
          </div>
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`px-4 py-2 font-orbitron text-[10px] font-bold tracking-[0.2em] uppercase transition-all relative group
                ${activeSection === link.href.slice(1) ? 'text-hud-primary' : 'text-gray-500 hover:text-white'}`}
            >
              {link.name}
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-hud-primary transition-all duration-300 
                ${activeSection === link.href.slice(1) ? 'w-1/2 opacity-100' : 'w-0 opacity-0 group-hover:w-1/4 group-hover:opacity-50'}`} 
              />
            </motion.a>
          ))}
          
          <div className="w-px h-6 bg-white/10 mx-4" />

          {/* Console Toggle Button */}
          <button 
            onClick={onToggleConsole}
            className={`flex items-center gap-2 px-4 py-2 border rounded-full transition-all duration-300 font-mono text-[10px] font-bold tracking-widest
              ${isConsoleOpen 
                ? 'bg-hud-primary text-black border-hud-primary shadow-[0_0_20px_rgba(0,210,255,0.4)]' 
                : 'bg-hud-primary/5 text-hud-primary border-hud-primary/30 hover:bg-hud-primary/10 hover:border-hud-primary'}`}
          >
            <TerminalIcon size={14} className={isConsoleOpen ? 'animate-bounce' : ''} />
            CONSOLE
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden flex items-center gap-4">
          <button 
            onClick={onToggleConsole}
            className="p-2 text-hud-primary/60 hover:text-hud-primary transition-colors"
          >
            <TerminalIcon size={24} />
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="lg:hidden mt-4 tech-hud-panel border-hud-primary/20 rounded-2xl"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-4 items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-2 font-orbitron text-xs font-bold tracking-widest uppercase text-gray-400 hover:text-hud-primary transition-all border-b border-white/5 last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <button 
                className="hud-button w-full mt-4"
                onClick={() => setIsOpen(false)}
              >
                CLOSE_MENU
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
