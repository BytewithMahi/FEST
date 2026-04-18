import React from 'react';
import { motion } from 'framer-motion';

const milestones = [
  { year: '2016', title: 'The Genesis', desc: 'First edition with 200 participants.' },
  { year: '2018', title: 'Digital Shift', desc: 'Introduced high-stakes coding challenges.' },
  { year: '2020', title: 'Global Reach', desc: 'Virtual edition with international teams.' },
  { year: '2022', title: 'Tech Arena', desc: 'Record breaking attendance and sponsorship.' },
  { year: '2024', title: 'Cyber Era', desc: 'Full transition to futuristic gaming UI.' },
  { year: '2026', title: 'Evolution', desc: 'TECHETC 2K26: The ultimate tech fest.' },
];

const Timeline = () => {
  return (
    <section id="timeline" className="py-24 bg-black/30 relative overflow-hidden">
      <div className="container mx-auto px-4 mb-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-black font-orbitron mb-4"
        >
          OUR <span className="text-cyber-purple">JOURNEY</span>
        </motion.h2>
        <div className="w-24 h-1 bg-cyber-purple mx-auto rounded-full" />
      </div>

      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2" />
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink -translate-y-1/2 origin-left z-10"
        />

        {/* Scrollable Container */}
        <div className="flex overflow-x-auto pb-12 pt-12 px-[10%] no-scrollbar gap-8 md:gap-16">
          {milestones.map((ms, i) => (
            <motion.div
              key={ms.year}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 w-64 md:w-80 relative group"
            >
              {/* Point */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-4 border-cyber-dark bg-cyber-purple z-20 shadow-[0_0_15px_rgba(188,19,254,0.8)] group-hover:scale-125 transition-transform" />
              
              {/* Content (Alternating Top/Bottom) */}
              <div className={`pt-12 md:pt-16 ${i % 2 === 0 ? 'mt-4' : '-mt-72 md:-mt-80 flex flex-col-reverse'}`}>
                <div className={`p-6 glass-card border-opacity-20 group-hover:border/100 transition-all ${i % 2 === 0 ? 'rounded-t-none border-t-0' : 'rounded-b-none border-b-0'}`}>
                  <div className="text-2xl font-black font-orbitron text-cyber-cyan mb-2">{ms.year}</div>
                  <div className="text-lg font-bold font-orbitron text-white mb-2">{ms.title}</div>
                  <p className="text-gray-500 text-sm leading-relaxed">{ms.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Scroll indicator for horizontal */}
      <div className="flex justify-center mt-8 gap-2">
        <div className="w-12 h-1 bg-cyber-cyan rounded-full opacity-50" />
        <div className="w-4 h-1 bg-gray-700 rounded-full" />
        <div className="w-4 h-1 bg-gray-700 rounded-full" />
      </div>
    </section>
  );
};

export default Timeline;
