import { motion } from 'framer-motion';

export default function Section({ children, className = "" }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`min-h-screen flex flex-col items-center justify-center p-8 md:p-24 relative ${className}`}
    >
      {children}
    </motion.section>
  );
}
