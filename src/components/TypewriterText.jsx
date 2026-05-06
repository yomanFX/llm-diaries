import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

export default function TypewriterText({ text, delay = 0, speed = 30, className = "" }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isDone, setIsDone] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let timeout;
      let currentIndex = 0;

      const startTyping = () => {
        if (currentIndex < text.length) {
          setDisplayedText((prev) => prev + text[currentIndex]);
          currentIndex++;
          timeout = setTimeout(startTyping, speed + Math.random() * 20);
        } else {
          setIsDone(true);
        }
      };

      const initialDelay = setTimeout(startTyping, delay);
      return () => {
        clearTimeout(initialDelay);
        clearTimeout(timeout);
      };
    }
  }, [isInView, text, speed, delay]);

  return (
    <div ref={ref} className={`font-mono ${className}`}>
      {displayedText}
      {!isDone && isInView && (
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block w-[0.6em] h-[1em] bg-accent align-middle ml-1"
        />
      )}
    </div>
  );
}
