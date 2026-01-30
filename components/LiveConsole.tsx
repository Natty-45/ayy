import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LiveConsole = () => {
  const [lines, setLines] = useState<string[]>([]);
  const [loopCount, setLoopCount] = useState(0);

  const commands = [
    { text: "> initializing system_core...", delay: 500 },
    { text: "> verifying dependencies: [react, next, node]... OK", delay: 1500 },
    { text: "> fetching cloud_config...", delay: 2500 },
    { text: "> establishing secure handshake...", delay: 3500 },
    { text: "> compiling assets... 98% complete", delay: 4500 },
    { text: "> deployment ready. waiting for command_", delay: 5500 },
  ];

  useEffect(() => {
    // Reset lines at start of each loop
    setLines([commands[0].text]);
    
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    
    // Schedule each line
    commands.slice(1).forEach((cmd) => {
      const t = setTimeout(() => {
        setLines(prev => {
            const newLines = [...prev, cmd.text];
            if (newLines.length > 7) newLines.shift(); 
            return newLines;
        });
      }, cmd.delay);
      timeouts.push(t);
    });

    // Reset loop
    const resetTimeout = setTimeout(() => {
        setLoopCount(c => c + 1);
    }, 8000);

    return () => {
        timeouts.forEach(clearTimeout);
        clearTimeout(resetTimeout);
    };
  }, [loopCount]);

  return (
    <div className="font-mono text-xs md:text-sm bg-[#0a0a0a] border border-brand-accent/20 p-4 rounded-xl shadow-2xl w-full max-w-lg h-64 md:h-80 flex flex-col relative overflow-hidden group">
        {/* Terminal Header */}
        <div className="absolute top-0 left-0 w-full h-8 bg-white/5 flex items-center px-4 gap-2 border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            <span className="ml-2 text-[10px] text-white/40 tracking-widest uppercase">ayaandev — terminal — zsh</span>
        </div>

        {/* Terminal Content */}
        <div className="mt-8 flex-1 flex flex-col justify-end space-y-2">
            {lines.map((line, i) => (
                <motion.div 
                    key={`${loopCount}-${i}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-brand-accent break-words"
                >
                    <span className="opacity-50 mr-2">{i + 1}</span>
                    {line}
                </motion.div>
            ))}
            <motion.div 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-2 h-4 bg-brand-primary inline-block align-middle ml-1"
            />
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-brand-primary/5 pointer-events-none rounded-xl" />
    </div>
  );
};

export default LiveConsole;