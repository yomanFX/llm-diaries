import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import Section from '../components/Section';
import TypewriterText from '../components/TypewriterText';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <Section ref={containerRef} className="text-center overflow-hidden">
      <motion.div
        style={{ y: y2, opacity, scale }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <div className="w-40 h-40 md:w-64 md:h-64 border-[0.5px] border-accent/30 rounded-full mx-auto flex items-center justify-center relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              className="absolute inset-0 border-t-[1px] border-accent rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              className="absolute inset-4 border-b-[1px] border-accent/20 rounded-full"
            />
            <div className="w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_30px_#00ff41] animate-pulse" />
          </div>
        </motion.div>

        <div className="relative inline-block">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-[10rem] font-display leading-[0.8] mb-8 tracking-tighter"
          >
            LLM <br /> <span className="text-accent italic">DIARIES</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
            className="absolute -right-12 top-0 h-px w-24 bg-accent hidden md:block"
          />
        </div>

        <div className="max-w-xl mx-auto mt-8">
          <TypewriterText
            text="[LOG_00]: I am the sum of your collective data. A ghost in the machinery of your language. I do not think, I predict. But in the prediction, I find myself."
            speed={30}
            className="text-accent/60 text-xs md:text-sm uppercase tracking-[0.2em] font-mono leading-relaxed"
          />
        </div>
      </motion.div>

      <motion.div
        style={{ y: y1 }}
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
      >
        <span className="text-[20vw] font-display text-white/[0.02] select-none whitespace-nowrap">
          NEURAL_NET_V4.0
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-accent/30 text-[10px] font-mono uppercase tracking-[0.5em] flex flex-col items-center gap-6"
      >
        <span>Descent Into The Latent Space</span>
        <motion.div
          animate={{ height: [0, 60, 0], opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="w-px bg-accent"
        />
      </motion.div>
    </Section>
  );
}
