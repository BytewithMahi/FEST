import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Code, Palette, Gamepad2, Brain, ChevronRight, X } from 'lucide-react';

const categories = ['All', 'Coding', 'Design', 'Gaming', 'Innovation'];

const eventsData = [
  { id: 1, title: 'Code Genesis', category: 'Coding', icon: Code, desc: 'Ultra-fast competitive programming challenge.', details: 'A 24-hour hackathon where only the most efficient code survives. Prizes up to $10,000.' },
  { id: 2, title: 'Cyber UI', category: 'Design', icon: Palette, desc: 'Design the future of human interfaces.', details: 'Participants must create a futuristic UI design for a deep space exploration mission.' },
  { id: 3, title: 'Frag Fest', category: 'Gaming', icon: Gamepad2, desc: 'High-stakes Valorant tournament.', details: '16 teams battle it out in a double-elimination bracket for the title of Frag Kings.' },
  { id: 4, title: 'Neural Nexus', category: 'Innovation', icon: Brain, desc: 'AI-driven problem solving marathon.', details: 'Leverage LLMs and custom datasets to solve real-world urban logistics problems.' },
  { id: 5, title: 'Crypto Heist', category: 'Coding', icon: Code, desc: 'Blockchain security and CTF event.', details: 'Find vulnerabilities in smart contracts and secure the private keys.' },
  { id: 6, title: 'Pixel Perfect', category: 'Design', icon: Palette, desc: 'Motion graphics and 3D art showcase.', details: 'Create a 30-second futuristic intro animation using Blender or After Effects.' },
];

const Events = () => {
  const [filter, setFilter] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = filter === 'All' 
    ? eventsData 
    : eventsData.filter(e => e.category === filter);

  return (
    <section id="events" className="py-32 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="text-left">
            <div className="hud-section-label">SYS_PRT_03 // EVENT_PROTOCOLS</div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black font-orbitron"
            >
              CHALLENGE THE <br/>
              <span className="text-hud-primary neon-glow-blue">MATRIX</span>
            </motion.h2>
          </div>
          
          <div className="flex flex-wrap gap-3 tech-hud-panel p-2 rounded-full border-hud-primary/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-orbitron text-[10px] font-bold tracking-[0.2em] transition-all
                  ${filter === cat 
                    ? 'bg-hud-primary text-black shadow-[0_0_15px_rgba(0,210,255,0.4)]' 
                    : 'text-gray-500 hover:text-white hover:bg-hud-primary/10'}`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Tilt
                  tiltMaxAngleX={10}
                  tiltMaxAngleY={10}
                  perspective={1000}
                  scale={1.02}
                  className="h-full"
                >
                  <div 
                    onClick={() => setSelectedEvent(event)}
                    className="tech-hud-panel p-8 h-full flex flex-col cursor-pointer hover:border-hud-primary/40 group transition-all duration-500"
                  >
                    <div className="hud-bracket-tl w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="hud-bracket-br w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-hud-primary/5 rounded-lg border border-hud-primary/10 group-hover:border-hud-primary/40 transition-all">
                        <event.icon size={24} className="text-hud-primary" />
                      </div>
                      <span className="text-[9px] font-mono text-hud-primary/40 font-bold tracking-[0.2em] uppercase">ID: 00{event.id}</span>
                    </div>
                    
                    <h3 className="text-2xl font-black font-orbitron mb-3 text-white group-hover:text-hud-primary transition-colors">{event.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">{event.desc}</p>
                    
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between group-hover:border-hud-primary/20 transition-colors">
                       <span className="text-[10px] font-mono text-hud-primary/60 tracking-widest uppercase">{event.category}</span>
                       <div className="flex items-center text-hud-primary opacity-20 group-hover:opacity-100 transition-all">
                          <span className="text-[9px] font-bold tracking-[0.2em] mr-2">ACCESS_LOG</span>
                          <ChevronRight size={14} />
                       </div>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="tech-hud-panel max-w-2xl w-full p-8 md:p-12 rounded-2xl relative border-hud-primary/30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="hud-bracket-tl w-16 h-16" />
              <div className="hud-bracket-br w-16 h-16" />
              
              <button 
                onClick={() => setSelectedEvent(null)}
                className="absolute top-6 right-6 text-hud-primary hover:text-white transition-colors p-2"
              >
                <X size={24} />
              </button>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="p-4 bg-hud-primary/5 rounded-xl border border-hud-primary/30 shadow-[0_0_20px_rgba(0,210,255,0.1)]">
                  <selectedEvent.icon size={40} className="text-hud-primary" />
                </div>
                <div>
                   <div className="text-[10px] font-mono text-hud-primary/60 tracking-[0.3em] uppercase mb-1">MODULE_TYPE: {selectedEvent.category}</div>
                  <h3 className="text-3xl md:text-4xl font-black font-orbitron text-white lowercase">[{selectedEvent.title}]</h3>
                </div>
              </div>

              <div className="space-y-4 text-gray-400 text-lg leading-relaxed mb-10 border-l-2 border-hud-primary/10 pl-6">
                {selectedEvent.details}
              </div>

              <div className="flex flex-wrap gap-4 pt-8 border-t border-white/5">
                <button className="hud-button bg-hud-primary text-black hover:bg-white transition-all">INITIALIZE_ENTRY</button>
                <button 
                  className="hud-button border-white/10 text-white/40"
                  onClick={() => setSelectedEvent(null)}
                >
                  GO_BACK
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Events;
