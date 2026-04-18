import { useState, useCallback, useEffect } from 'react';

const useTerminal = (commands) => {
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const addLine = useCallback((text, type = 'output', delay = 0) => {
    if (delay > 0) {
      setTimeout(() => {
        setHistory((prev) => [...prev, { text, type, id: Date.now() + Math.random() }]);
      }, delay);
    } else {
      setHistory((prev) => [...prev, { text, type, id: Date.now() + Math.random() }]);
    }
  }, []);

  const clear = useCallback(() => {
    setHistory([]);
  }, []);

  const handleCommand = useCallback((cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    if (!trimmedCmd) return;

    // Add to command history
    setCommandHistory((prev) => [trimmedCmd, ...prev]);
    setHistoryIndex(-1);

    // Echo command
    addLine(`> ${cmd}`, 'command');

    // Handle known commands
    if (commands[trimmedCmd]) {
      commands[trimmedCmd]();
    } else if (trimmedCmd === 'clear') {
      clear();
    } else if (trimmedCmd === 'help') {
      const helpText = Object.keys(commands).join(', ') + ', clear, help';
      addLine(`Available commands: ${helpText}`, 'output', 200);
    } else {
      addLine(`Command not found: ${trimmedCmd}. Type 'help' for assistance.`, 'error', 200);
    }
    
    setInput('');
  }, [addLine, clear, commands]);

  return {
    history,
    input,
    setInput,
    handleCommand,
    commandHistory,
    historyIndex,
    setHistoryIndex
  };
};

export default useTerminal;
