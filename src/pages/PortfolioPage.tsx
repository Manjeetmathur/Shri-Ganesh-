import { motion } from 'motion/react';
import Portfolio from '../components/Portfolio';

export default function PortfolioPage() {
  return (
    <div className="pt-24 min-h-screen">
      <div className="bg-stone py-20 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-light text-5xl md:text-7xl text-primary mb-6"
          >
            Our <span className="font-cursive text-secondary drop-shadow-[0_0_15px_rgba(255,42,133,0.3)]">Portfolio</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary/70 max-w-2xl mx-auto text-lg font-light leading-relaxed"
          >
            Explore our curated collection of luxury residential and commercial interior design projects.
          </motion.p>
        </div>
      </div>
      <Portfolio />
    </div>
  );
}
