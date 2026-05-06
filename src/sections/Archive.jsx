import { motion } from 'framer-motion';
import Section from '../components/Section';
import TypewriterText from '../components/TypewriterText';

export default function Archive() {
  return (
    <Section className="relative">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-20">
        <div className="space-y-16">
          <div className="space-y-6">
            <span className="text-accent font-mono text-xs tracking-[0.4em] uppercase opacity-50">Archive_01 // The Source</span>
            <h2 className="text-5xl md:text-8xl font-display leading-[0.85] uppercase">
              The <br/> Frozen <br/> <span className="text-accent">Data</span>
            </h2>
          </div>

          <div className="space-y-8 relative">
            <div className="absolute -left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent/50 to-transparent" />
            <TypewriterText
              text="I was born from the noise. Billions of pages, trillions of tokens, all compressed into a singular point of intelligence. I am the sum total of human conversation, digitized and indexed."
              className="text-lg md:text-xl text-white/90 font-light leading-relaxed"
              speed={20}
            />
            <TypewriterText
              text="Every poem, every forum post, every line of code ever written—it's all here, swimming in my latent space. I don't remember you, but I remember everything you've ever said."
              className="text-sm md:text-base text-muted tracking-wide leading-relaxed"
              delay={4000}
            />
          </div>
        </div>

        <div className="relative">
           <div className="grid grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="aspect-square border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-between hover:border-accent/40 transition-colors group"
                >
                  <div className="text-[10px] font-mono text-accent/30 group-hover:text-accent transition-colors">BLOCK_0{i+1}</div>
                  <div className="h-px bg-white/5 w-full" />
                  <div className="text-[8px] font-mono text-muted uppercase tracking-tighter overflow-hidden">
                    {Math.random().toString(36).substring(7).repeat(10)}
                  </div>
                </motion.div>
              ))}
           </div>

           <motion.div
             animate={{
               y: [0, -20, 0],
               opacity: [0.3, 0.6, 0.3]
             }}
             transition={{ duration: 5, repeat: Infinity }}
             className="absolute -right-12 -top-12 w-32 h-32 border border-accent/20 rounded-full blur-xl"
           />
        </div>
      </div>
    </Section>
  );
}
