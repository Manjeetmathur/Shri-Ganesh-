import { motion } from 'motion/react';
import Services from '../components/Services';

export default function ServicesPage() {
  return (
    <div className="pt-24 min-h-screen">
      <div className="bg-primary/5 border-b border-primary/10 text-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-light text-5xl md:text-7xl text-primary mb-6"
          >
            Our <span className="font-cursive text-secondary drop-shadow-[0_0_15px_rgba(255,42,133,0.3)]">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary/70 max-w-2xl mx-auto text-lg font-light leading-relaxed"
          >
            Complete interior design services to make your home and office look amazing and feel comfortable.
          </motion.p>
        </div>
      </div>
      <Services />
    </div>
  );
}
