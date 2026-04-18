import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Calendar, Trophy } from 'lucide-react';

const stats = [
  { icon: Target, label: 'Events', value: '25+', color: 'text-cyber-cyan' },
  { icon: Users, label: 'Participants', value: '5000+', color: 'text-cyber-purple' },
  { icon: Calendar, label: 'History', value: '10 Years', color: 'text-cyber-green' },
  { icon: Trophy, label: 'Prize Pool', value: '$50k+', color: 'text-cyber-pink' },
];

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-[1.5] tech-hud-panel p-8 md:p-12"
          >
            <div className="hud-bracket-tl w-12 h-12" />
            <div className="hud-bracket-br w-12 h-12" />
            <div className="hud-section-label">SYS_INF_01 // ABOUT_PROTOCOL</div>
            
            <h2 className="text-4xl md:text-6xl font-black font-orbitron mb-8 leading-tight">
              THE FUTURE OF <br/>
              <span className="text-hud-primary neon-glow-blue">INNOVATION</span>
            </h2>

            <div className="space-y-6 text-gray-400 font-inter text-lg leading-relaxed max-w-2xl">
              <p>
                TECHETC 2K26 is the premier technology festival that brings together 
                visionaries, hackers, and creators from across the globe. We push the 
                boundaries of what's possible, blending high-performance computing with 
                creative digital expression.
              </p>
              <div className="h-px w-20 bg-hud-primary/20" />
              <p>
                Join us for three days of deep-dive workshops, intense coding marathons, 
                and next-gen robotics competitions. Every module is designed to test 
                your logic and ignite your passion.
              </p>
            </div>

            <div className="mt-12 flex gap-4">
               <div className="px-6 py-2 border border-hud-primary/10 bg-hud-primary/5 text-[10px] font-mono text-hud-primary tracking-widest uppercase">
                  STATUS: OPERATIONAL
               </div>
               <div className="px-6 py-2 border border-white/5 text-[10px] font-mono text-white/20 tracking-widest uppercase">
                  NODE: HETC_SYS_01
               </div>
            </div>
          </motion.div>

          {/* Stats & Identifiers */}
          <div className="flex-1 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="tech-hud-panel p-6 group hover:border-hud-primary/40 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-lg bg-hud-primary/5 mb-4 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                    <stat.icon size={24} />
                  </div>
                  <div className="text-3xl font-black font-orbitron mb-1 text-white">{stat.value}</div>
                  <div className="text-[10px] font-mono text-hud-primary/40 uppercase tracking-[0.2em]">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="tech-hud-panel p-6 border-hud-primary/5 bg-hud-primary/[0.02]">
               <div className="text-[9px] font-mono text-hud-primary/30 uppercase tracking-[0.3em] mb-4">SYSTEM_IDENTIFIER</div>
               <div className="font-mono text-[10px] space-y-1 opacity-40">
                  <p>PORT: 2026</p>
                  <p>PROTOCOL: TECHETC_V4</p>
                  <p>ENCRYPTION: AES_256</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyber-cyan opacity-5 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 border border-cyber-cyan/10 rounded-full" />
    </section>
  );
};

export default About;
