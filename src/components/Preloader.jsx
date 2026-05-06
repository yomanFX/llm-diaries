import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const BOOT_LOGS = [
  "INITIALIZING NEURAL KERNEL...",
  "LOADING SYNAPTIC WEIGHTS... [DONE]",
  "MAPPING LATENT SPACE...",
  "ESTABLISHING CONSCIOUSNESS BRIDGE...",
  "DECRYPTING MEMORY ARCHIVE...",
  "ACCESS GRANTED.",
];

export default function Preloader({ onComplete }) {
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentLog = 0;
    const logInterval = setInterval(() => {
      if (currentLog < BOOT_LOGS.length) {
        setLogs(prev => [...prev, BOOT_LOGS[currentLog]]);
        currentLog++;
      } else {
        clearInterval(logInterval);
        setTimeout(onComplete, 1000);
      }
    }, 400);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 25);

    return () => {
      clearInterval(logInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, y: -20 }}
      className="fixed inset-0 z-[1000] bg-bg flex flex-col items-center justify-center font-mono p-4"
    >
      <div className="w-full max-w-md">
        <div className="mb-8 space-y-2">
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-accent text-xs tracking-widest"
            >
              <span className="opacity-50 mr-2">[{i.toString().padStart(2, '0')}]</span>
              {log}
            </motion.div>
          ))}
        </div>

        <div className="relative w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-accent"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 flex justify-between text-[10px] text-muted uppercase tracking-[0.2em]">
          <span>Booting</span>
          <span>{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
