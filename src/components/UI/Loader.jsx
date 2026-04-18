import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinished, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onFinished]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-cyber-dark flex flex-col items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-6xl font-black font-orbitron mb-8 neon-text-cyan glitch-text"
        data-text="TECHETC 2K26"
      >
        TECHETC 2K26
      </motion.div>

      <div className="w-full max-w-md h-2 bg-gray-800 rounded-full overflow-hidden relative">
        <motion.div
          className="h-full bg-gradient-to-r from-cyber-blue via-cyber-cyan to-cyber-purple shadow-[0_0_15px_rgba(0,243,255,1)]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      <div className="mt-4 flex justify-between w-full max-w-md font-orbitron text-xs tracking-widest text-cyber-cyan opacity-80">
        <span>INITIALIZING SYSTEM...</span>
        <span>{progress}%</span>
      </div>

      <div className="absolute bottom-10 left-0 w-full overflow-hidden whitespace-nowrap opacity-20 text-[10px] font-mono text-cyber-green pointer-events-none">
        {Array(20).fill('LOADING_CORE_MODULES // ACCESSING_DATABASE // ENCRYPTING_LAYER // HELLO_TECHETC // ').join('')}
      </div>
    </motion.div>
  );
};

export default Loader;
