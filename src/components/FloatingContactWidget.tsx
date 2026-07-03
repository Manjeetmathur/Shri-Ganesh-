import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, ArrowRight, MessageSquareCode } from 'lucide-react';

export default function FloatingContactWidget() {
  const [isExpanded, setIsExpanded] = useState(false);
  const phoneNumber = "+15551234567";

  const handleScrollToForm = () => {
    const formElement = document.getElementById('consultation');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If not on homepage, redirect to home page and scroll or go to top
      window.location.href = '/#consultation';
    }
  };

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      
      {/* Expanded Quick Options */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-3 mb-4 bg-obsidian/95 border border-white/10 backdrop-blur-xl p-4 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.5)] w-56 text-left"
          >
            <div className="border-b border-white/5 pb-2.5 mb-1 text-center">
              <span className="text-[9px] font-bold tracking-[0.2em] text-secondary uppercase block">Quick Connect</span>
            </div>
            
            {/* Call Action */}
            <a 
              href={`tel:${phoneNumber}`} 
              className="flex items-center gap-3 text-xs text-primary/75 hover:text-secondary group transition-colors duration-300"
            >
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-secondary/15 transition-all">
                <Phone size={14} className="text-secondary" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-white">Call Studio</span>
                <span className="text-[9px] text-primary/45 font-light">Direct Line</span>
              </div>
            </a>

            {/* Consultation Action */}
            <button 
              onClick={handleScrollToForm}
              className="flex items-center gap-3 text-xs text-primary/75 hover:text-secondary group transition-colors duration-300 text-left w-full cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-secondary/15 transition-all">
                <Calendar size={14} className="text-secondary" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-white">Book Styling</span>
                <span className="text-[9px] text-primary/45 font-light">Free Consultation</span>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Glowing Button */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-secondary to-secondary-hover flex items-center justify-center text-primary shadow-[0_4px_25px_rgba(255,42,133,0.4)] hover:shadow-[0_4px_35px_rgba(255,42,133,0.6)] cursor-pointer select-none relative"
      >
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.div
              key="arrow"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight size={20} strokeWidth={2.5} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <Phone size={20} strokeWidth={2.5} />
              {/* Pulse Glow ring */}
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-primary border-2 border-secondary rounded-full animate-ping" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

    </div>
  );
}
