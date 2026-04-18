import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, ExternalLink } from 'lucide-react';

const team = [
  { name: 'Dr. Cypher', role: 'Event Lead', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', color: 'border-cyber-cyan' },
  { name: 'Neon Byte', role: 'Tech Admin', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aria', color: 'border-cyber-purple' },
  { name: 'Pixel Ghost', role: 'Design Head', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Milo', color: 'border-cyber-pink' },
  { name: 'Vector Ray', role: 'PR Manager', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna', color: 'border-cyber-green' },
];

const Team = () => {
  return (
    <section id="team" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black font-orbitron mb-4"
          >
            THE <span className="text-cyber-pink">COMMAND</span> CENTER
          </motion.h2>
          <div className="w-24 h-1 bg-cyber-pink mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center group"
            >
              <div className="relative mb-6">
                {/* Hexagon Clip Path Wrapper */}
                <div className={`w-48 h-48 relative p-1 bg-gradient-to-tr transition-all duration-500 group-hover:rotate-12 ${member.color}`}>
                  <div className="w-full h-full bg-cyber-dark relative overflow-hidden flex items-center justify-center border border-white/10 group-hover:border/100">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                    />
                    
                    {/* Overlay Socials */}
                    <div className="absolute inset-0 bg-cyber-blue/80 flex items-center justify-center gap-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-cyber-cyan transition-colors">
                        <Github size={20} />
                      </a>
                      <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-cyber-cyan transition-colors">
                        <Linkedin size={20} />
                      </a>
                    </div>
                  </div>
                </div>
                
                {/* Decorative border */}
                <div className="absolute -inset-4 border border-white/5 rounded-full rotate-45 group-hover:rotate-90 transition-transform duration-1000" />
              </div>

              <h3 className="text-xl font-black font-orbitron mb-1">{member.name}</h3>
              <div className="text-cyber-cyan font-orbitron text-[10px] font-bold tracking-[0.2em] uppercase mb-4">{member.role}</div>
              
              <div className="flex gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
                 <button className="text-gray-400 hover:text-cyber-cyan transition-colors"><ExternalLink size={16} /></button>
                 <button className="text-gray-400 hover:text-cyber-cyan transition-colors"><Twitter size={16} /></button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
