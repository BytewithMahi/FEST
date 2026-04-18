import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import useTerminal from '../../hooks/useTerminal';

const Terminal = ({ onCommand }) => {
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const commands = {
    help: () => {}, // Handled in hook
    events: () => {
      onCommand('events');
      return "Scrolling to Events section...";
    },
    gallery: () => {
      onCommand('gallery');
      return "Scrolling to Gallery...";
    },
    faq: () => {
      onCommand('faq');
      return "Scrolling to FAQ...";
    },
    about: () => {
      onCommand('about');
      return "Scrolling to About section...";
    },
    schedule: () => {
      onCommand('schedule');
      return "Opening schedule...";
    },
    register: () => {
      onCommand('register');
      return "Opening registration...";
    },
    contact: () => {
      onCommand('contact');
      return "Email: info@techetc2k26.com | Location: Tech Arena";
    },
    'sudo win': () => "Access Granted 🎉 Welcome, Admin.",
    'hack fest': () => {
      onCommand('hack');
      return "System glitch detected...";
    },
    whoami: () => "Future Tech Innovator",
    exit: () => {
      onCommand('exit');
      return "Terminating session...";
    }
  };

  const { history, input, setInput, handleCommand, commandHistory, historyIndex, setHistoryIndex } = useTerminal(commands);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto glass rounded-lg border-cyber-cyan/30 overflow-hidden shadow-[0_0_20px_rgba(0,243,255,0.2)]"
    >
      {/* Terminal Header */}
      <div className="bg-white/10 px-4 py-2 flex items-center justify-between border-b border-white/10">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="text-[10px] font-orbitron text-gray-400 tracking-widest uppercase">
          TECHETC_CONSOLE v2.26
        </div>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Terminal Content */}
      <div 
        ref={scrollRef}
        className="h-64 md:h-80 overflow-y-auto p-4 font-mono text-sm md:text-base bg-black/40"
      >
        <div className="text-cyber-green mb-2 opacity-70">
          Last login: {new Date().toLocaleString()} on ttys001
        </div>
        <div className="text-cyber-cyan mb-4">
          Welcome to TECHETC 2K26. Type 'help' to see available commands.
        </div>

        {history.map((line) => (
          <div key={line.id} className={`mb-1 ${
            line.type === 'command' ? 'text-white' : 
            line.type === 'error' ? 'text-red-400' : 
            'text-cyber-cyan opacity-90'
          }`}>
            {line.text}
          </div>
        ))}

        <div className="flex items-center gap-2 mt-2">
          <span className="text-cyber-purple font-bold">{'>'}</span>
          <input
            ref={inputRef}
            type="text"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            className="flex-1 bg-transparent border-none outline-none text-white caret-cyber-cyan"
            spellCheck="false"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Terminal;
