import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Shield, Cpu, Database, Cloud, ChevronRight, Globe } from 'lucide-react';

const depts = [
  { name: 'Computer Science', icon: Code, color: 'from-blue-500 to-cyber-cyan', count: '12 Events' },
  { name: 'Information Tech', icon: Server, color: 'from-purple-500 to-cyber-purple', count: '8 Events' },
  { name: 'Cyber Security', icon: Shield, color: 'from-red-500 to-cyber-pink', count: '5 Events' },
  { name: 'Robotics & AI', icon: Cpu, color: 'from-green-500 to-cyber-green', count: '6 Events' },
  { name: 'Data Science', icon: Database, color: 'from-orange-500 to-yellow-500', count: '4 Events' },
  { name: 'Cloud Computing', icon: Cloud, color: 'from-cyan-500 to-blue-500', count: '7 Events' },
];

const Departments = () => {
  return (
    <section id="departments" className="py-32 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="text-left">
            <div className="hud-section-label">SYS_DEPT_02 // ACADEMIC_MODULES</div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black font-orbitron"
            >
              OUR <span className="text-hud-primary neon-glow-blue">DEPARTMENTS</span>
            </motion.h2>
          </div>
          <div className="hidden md:block text-right font-mono text-[10px] text-hud-primary/40 uppercase tracking-[0.3em]">
             Total_Active_Events: 41 <br/>
             Status: Indexed_and_Ready
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {depts.map((dept, i) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="tech-hud-panel p-8 h-full transition-all duration-500 group-hover:border-hud-primary/40 group-hover:shadow-[0_0_30px_rgba(0,210,255,0.1)]">
                <div className="absolute top-0 right-0 w-12 h-px bg-hud-primary/20 group-hover:bg-hud-primary/60 transition-all" />
                <div className="absolute bottom-0 left-0 w-12 h-px bg-hud-primary/20 group-hover:bg-hud-primary/60 transition-all" />
                
                <div className={`w-16 h-16 rounded-xl mb-8 flex items-center justify-center bg-hud-primary/5 border border-hud-primary/10 group-hover:border-hud-primary/40 group-hover:scale-110 transition-all duration-500`}>
                  <dept.icon size={32} className="text-hud-primary/80 group-hover:text-hud-primary" />
                </div>
                
                <h3 className="text-xl font-black font-orbitron mb-3 text-white group-hover:text-hud-primary transition-colors">{dept.name}</h3>
                <div className="flex items-center gap-3">
                   <div className="px-3 py-1 bg-hud-primary/10 text-[9px] font-mono text-hud-primary uppercase tracking-widest">{dept.count}</div>
                   <div className="text-[9px] font-mono text-gray-600 uppercase tracking-widest">Active_Protocol</div>
                </div>
                
                <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">
                   <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] group-hover:text-hud-primary transition-colors">Launch_Module</span>
                   <div className="text-hud-primary/20 group-hover:text-hud-primary transition-all translate-x-[-10px] group-hover:translate-x-0">
                      <ChevronRight size={18} />
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Departments;
