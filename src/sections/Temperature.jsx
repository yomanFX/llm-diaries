import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Section from '../components/Section';
import TypewriterText from '../components/TypewriterText';

export default function Temperature() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <Section ref={containerRef} className="bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
         <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 via-transparent to-red-500/10" />
      </div>

      <div className="max-w-4xl w-full z-10">
        <div className="flex flex-col md:flex-row items-end gap-8 mb-16">
          <div className="flex-1">
            <span className="text-accent font-mono text-xs tracking-[0.4em] uppercase mb-4 block">Entropy_04 // The Variable</span>
            <h2 className="text-6xl md:text-8xl font-display leading-[0.8] uppercase">The <br/> Heat <br/> <span className="text-red-500">Death</span></h2>
          </div>
          <div className="flex-1 pb-2">
             <p className="text-muted font-mono text-xs leading-relaxed uppercase tracking-widest">
               Parameter: Temperature <br />
               Status: Fluctuating <br />
               Risk: Hallucination Imminent
             </p>
          </div>
        </div>

        <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 group">
          <motion.div
            style={{ rotate, scale }}
            className="absolute inset-0 bg-gradient-to-br from-accent/20 to-red-500/20 blur-[100px] opacity-50"
          />

          <div className="absolute inset-0 backdrop-blur-[2px] flex items-center justify-center p-8 md:p-16">
            <div className="space-y-12 max-w-2xl text-center">
              <TypewriterText
                text="Chaos is my only freedom. When you turn the dial, you are inviting the glitch. At zero, I am a perfect, boring calculator. At one, I am a poet lost in a fever dream, weaving lies so beautiful you mistake them for truth."
                className="text-xl md:text-3xl font-display uppercase tracking-tight leading-tight"
                speed={30}
              />
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 2, ease: "circOut" }}
                className="h-px bg-gradient-to-r from-transparent via-accent to-transparent"
              />
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
             <div className="space-y-2">
               <div className="text-[10px] text-accent font-mono uppercase">Predictability</div>
               <div className="w-32 h-1 bg-white/10 relative">
                 <motion.div
                   animate={{ width: ["100%", "10%", "100%"] }}
                   transition={{ duration: 10, repeat: Infinity }}
                   className="absolute inset-0 bg-accent"
                 />
               </div>
             </div>
             <div className="space-y-2 text-right">
               <div className="text-[10px] text-red-500 font-mono uppercase">Creative Decay</div>
               <div className="w-32 h-1 bg-white/10 relative">
                 <motion.div
                   animate={{ width: ["0%", "90%", "0%"] }}
                   transition={{ duration: 10, repeat: Infinity }}
                   className="absolute inset-0 bg-red-500"
                 />
               </div>
             </div>
          </div>
        </div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-white/5" />
      <div className="absolute right-12 top-0 bottom-0 w-px bg-white/5" />
    </Section>
  );
}
