import { motion } from 'motion/react';
import Services from '../components/Services';

export default function ServicesPage() {
  return (
    <div className="pt-24 min-h-screen bg-obsidian relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[35rem] h-[35rem] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      <div className="py-20 border-b border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block"
          >
            Tailored Architectural Solutions
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic font-light text-5xl md:text-7xl text-primary mb-6 text-gradient"
          >
            Our <span className="font-cursive text-primary ">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-primary/65 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed"
          >
            Complete interior architecture and styling services to elevate your living and corporate environments.
          </motion.p>
        </div>
      </div>
      <Services />
    </div>
  );
}
