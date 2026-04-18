import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal as TerminalIcon, Maximize2, Minimize2 } from 'lucide-react';
import Terminal from '../Terminal/Terminal';

const GlobalConsole = ({ isOpen, onClose, onCommand }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Console Window */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 h-[60vh] md:h-[50vh] z-[70] flex flex-col"
          >
            <div className="container mx-auto h-full px-4 md:px-6">
              <div className="tech-hud-panel h-full flex flex-col rounded-t-2xl border-b-0 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
                {/* Header */}
                <div className="bg-hud-primary/10 px-6 py-3 border-b border-hud-primary/20 flex justify-between items-center group">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-hud-primary animate-pulse shadow-[0_0_8px_#00d2ff]" />
                    <span className="text-[11px] font-mono text-hud-primary font-bold tracking-[0.2em] uppercase">Global_Security_Console_v4.2.0</span>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="hidden md:flex gap-4 text-[9px] font-mono text-white/30 uppercase tracking-widest">
                      <span>STATUS: OPTIMAL</span>
                      <span>NODE: HETC_SYS_AUTH</span>
                    </div>
                    
                    <div className="flex items-center gap-2 border-l border-white/10 pl-6">
                      <button 
                        onClick={onClose}
                        className="p-1 hover:bg-hud-primary/10 text-hud-primary/60 hover:text-hud-primary transition-all rounded"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Terminal Body */}
                <div className="flex-1 p-4 md:p-8 bg-black/40 overflow-hidden relative">
                  {/* Subtle Scanline Overlay */}
                  <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] opacity-20" />
                  
                  <div className="relative z-10 h-full overflow-y-auto custom-scrollbar">
                    <Terminal onCommand={(cmd) => {
                      onCommand(cmd);
                      // Auto-close on successful navigation commands
                      if (['events', 'about', 'schedule', 'gallery', 'faq'].includes(cmd)) {
                        onClose();
                      }
                    }} />
                  </div>
                </div>

                {/* Footer Readout */}
                <div className="bg-black/60 px-6 py-2 border-t border-white/5 flex justify-between items-center">
                  <div className="text-[8px] font-mono text-white/20 uppercase tracking-[0.2em]">
                    System_Ready // Waiting_For_Input...
                  </div>
                  <div className="text-[8px] font-mono text-hud-primary/40 uppercase">
                    © TECHETC_FEST_OS_INTEL
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default GlobalConsole;
