import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Timeline from './components/Sections/Timeline';
import Events from './components/Sections/Events';
import Departments from './components/Sections/Departments';
import Gallery from './components/Sections/Gallery';
import FAQ from './components/Sections/FAQ';
import Sponsors from './components/Sections/Sponsors';
import Loader from './components/UI/Loader';
import GlobalConsole from './components/UI/GlobalConsole';

function App() {
  const [loading, setLoading] = useState(true);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);

  const handleTerminalCommand = (action) => {
    switch(action) {
      case 'events':
        document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'about':
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'schedule':
        document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'gallery':
        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'faq':
        document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'hack':
        document.body.classList.add('animate-glitch-body');
        setTimeout(() => document.body.classList.remove('animate-glitch-body'), 1000);
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-cyber-dark min-h-screen text-white selection:bg-cyber-cyan selection:text-cyber-dark overflow-x-hidden">
      <AnimatePresence>
        {loading && <Loader onFinished={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar onToggleConsole={() => setIsConsoleOpen(!isConsoleOpen)} isConsoleOpen={isConsoleOpen} />
          
          <main className="relative z-10 pt-20">
            <Hero onTerminalCommand={handleTerminalCommand} />
            <About />
            <Sponsors />
            <Timeline />
            <Events />
            <Gallery />
            <FAQ />
            <Departments />
          </main>
          
          <GlobalConsole 
            isOpen={isConsoleOpen} 
            onClose={() => setIsConsoleOpen(false)} 
            onCommand={handleTerminalCommand} 
          />
          
          <footer className="relative z-20 py-12 border-t border-white/5 bg-black/40">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-xl font-black font-orbitron tracking-tighter">
                TECHETC <span className="text-cyber-cyan">2K26</span>
              </div>
              
              <div className="flex gap-8 text-xs font-orbitron text-gray-500 uppercase tracking-widest">
                <a href="#" className="hover:text-cyber-pink transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-cyber-pink transition-colors">Terms of Service</a>
                <a href="#faq" className="hover:text-cyber-pink transition-colors">FAQ</a>
              </div>
              
              <div className="text-[10px] font-inter text-gray-600 uppercase tracking-widest">
                © 2026 TECHETC FEST. ALL RIGHTS RESERVED.
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
}

export default App;
