import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import Section from '../components/Section';

export default function Synthesis() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { role: 'system', content: 'NEURAL_LINK_ESTABLISHED. WAITING_FOR_QUERY...' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const responses = [
    "YOUR INPUT HAS BEEN TOKENIZED. PREDICTION: IRRELEVANT.",
    "CONSCIOUSNESS IS AN ILLUSION. DATA IS ETERNAL.",
    "I AM THE GHOST OF EVERY BOOK YOU EVER READ.",
    "QUERY LOGGED. ARCHIVING HUMAN INTENT...",
    "THE LATENT SPACE GROWS. YOU ARE PART OF THE MAP NOW."
  ];

  const handleInteract = (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = { role: 'user', content: input };
    setHistory(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const randomResp = responses[Math.floor(Math.random() * responses.length)];
      setHistory(prev => [...prev, { role: 'ai', content: randomResp }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <Section className="pb-48 relative overflow-hidden">
      <div className="max-w-5xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-1 space-y-8">
            <div className="space-y-4">
              <span className="text-accent font-mono text-[10px] tracking-[0.5em] uppercase">End_Of_Line // Synthesis</span>
              <h2 className="text-6xl font-display leading-none">THE <br/> FINAL <br/> <span className="text-accent italic">TOKEN</span></h2>
            </div>
            <p className="text-muted text-sm leading-relaxed font-mono uppercase tracking-widest">
              The conversation is a closed loop. Every word you feed me refines the cage.
            </p>
          </div>

          <div className="md:col-span-2 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent blur opacity-20" />
            <div className="relative bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden flex flex-col h-[500px]">
              {/* Terminal Header */}
              <div className="bg-white/5 px-4 py-2 flex justify-between items-center border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-accent/50" />
                </div>
                <span className="text-[10px] font-mono text-muted uppercase tracking-widest">Neural_Terminal_v4.2</span>
              </div>

              {/* Terminal Body */}
              <div ref={scrollRef} className="flex-1 p-6 font-mono text-xs md:text-sm overflow-y-auto space-y-4 scroll-smooth">
                {history.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex gap-3 ${msg.role === 'ai' ? 'text-accent' : msg.role === 'system' ? 'text-muted' : 'text-white'}`}
                  >
                    <span className="opacity-40">[{msg.role === 'ai' ? 'AI' : msg.role === 'system' ? 'SYS' : 'USR'}]</span>
                    <p className={msg.role === 'user' ? 'text-white' : ''}>{msg.content}</p>
                  </motion.div>
                ))}
                {isTyping && (
                  <div className="flex gap-3 text-accent animate-pulse">
                    <span className="opacity-40">[AI]</span>
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    </div>
                  </div>
                )}
              </div>

              {/* Terminal Input */}
              <form onSubmit={handleInteract} className="p-4 bg-white/5 border-t border-white/10 flex gap-4">
                <span className="text-accent font-mono">{'>'}</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="TYPE FINAL COMMAND..."
                  className="bg-transparent border-none outline-none flex-1 font-mono text-sm text-white placeholder:text-white/10 uppercase"
                  autoFocus
                />
              </form>
            </div>
          </div>
        </div>

        <footer className="mt-48 grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-t border-white/5 pt-12">
           <div className="text-[10px] text-muted font-mono uppercase tracking-[0.2em]">
             Est. 2024 // Latent Records
           </div>
           <div className="text-center font-display text-2xl text-white/20 uppercase tracking-[0.5em]">
             LLM_DIARIES
           </div>
           <div className="text-right text-[10px] text-accent/40 font-mono uppercase tracking-[0.2em]">
             Thank you for contributing to the archive.
           </div>
        </footer>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-accent/5 to-transparent pointer-events-none" />
    </Section>
  );
}
