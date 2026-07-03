import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

interface CallButtonProps {
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-white' | 'icon';
  text?: string;
}

export default function CallButton({ className = '', variant = 'primary', text = "Call Us" }: CallButtonProps) {
  const phoneNumber = "+15551234567";

  const baseStyles = "inline-flex items-center justify-center gap-2 font-bold tracking-[0.2em] uppercase transition-all duration-300 select-none cursor-pointer";
  
  const variants = {
    primary: "px-6 py-3 bg-primary text-obsidian hover:bg-secondary hover:text-primary text-xs shadow-lg shadow-black/20 hover:shadow-secondary/25 border border-transparent",
    secondary: "px-6 py-3 bg-gradient-to-r from-secondary to-secondary-hover text-primary text-xs shadow-[0_4px_20px_rgba(255,42,133,0.3)] hover:shadow-[0_4px_30px_rgba(255,42,133,0.5)] border border-transparent",
    outline: "px-6 py-3 border border-primary/30 text-primary hover:border-secondary hover:bg-secondary/10 text-xs",
    'outline-white': "px-6 py-3 border border-white/20 text-white hover:bg-white hover:text-obsidian text-xs backdrop-blur-sm",
    icon: "w-12 h-12 rounded-full border border-white/10 text-white bg-white/5 hover:bg-secondary hover:border-secondary hover:text-primary backdrop-blur-md shadow-lg shadow-black/40",
  };

  return (
    <motion.a 
      href={`tel:${phoneNumber}`} 
      onClick={(e) => e.stopPropagation()} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      <motion.div 
        animate={variant === 'icon' ? { rotate: [0, 0, 15, -15, 0] } : {}}
        transition={{ repeat: Infinity, repeatDelay: 4, duration: 0.5 }}
        className="flex items-center justify-center"
      >
        <Phone size={variant === 'icon' ? 18 : 14} strokeWidth={2.5} />
      </motion.div>
      {variant !== 'icon' && <span>{text}</span>}
    </motion.a>
  );
}
