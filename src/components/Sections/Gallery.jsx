import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const placeholders = [1, 2, 3, 4, 5, 6];

  return (
    <section id="gallery" className="py-32 relative bg-black/40">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="text-left">
            <div className="hud-section-label">SYS_IMG_04 // VISUAL_ARCHIVE</div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black font-orbitron"
            >
              FEST <span className="text-hud-primary neon-glow-blue">GALLERY</span>
            </motion.h2>
          </div>
          <div className="hidden md:block text-right font-mono text-[9px] text-hud-primary/40 uppercase tracking-[0.3em]">
             Status: Archives_Indexed <br/>
             Format: Digital_Capture_v1
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {placeholders.map((idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="aspect-video tech-hud-panel border-hud-primary/10 hover:border-hud-primary/40 group cursor-pointer transition-all duration-500 overflow-hidden"
            >
              <div className="w-full h-full bg-[#02060a] flex items-center justify-center relative">
                 <div className="absolute top-2 left-2 text-[8px] font-mono text-hud-primary/20 p-1 border border-hud-primary/5">
                    CAPTURE_{idx}
                 </div>
                 
                <div className="text-hud-primary/10 group-hover:text-hud-primary/30 transition-all group-hover:scale-110 duration-500">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                
                <div className="absolute inset-x-0 bottom-0 bg-hud-primary/10 backdrop-blur-md h-0 group-hover:h-12 transition-all duration-300 flex items-center px-4 overflow-hidden">
                  <span className="text-hud-primary font-mono text-[10px] tracking-widest uppercase">Metadata_Indexed // Moment_{idx}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center tech-hud-panel p-8 border-dashed border-white/5 bg-transparent">
          <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.4em] animate-pulse">Archival_Upload_In_Progress...</p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
