import { Phone } from 'lucide-react';

interface CallButtonProps {
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-white' | 'icon';
  text?: string;
}

export default function CallButton({ className = '', variant = 'primary', text = "Call Us" }: CallButtonProps) {
  const phoneNumber = "+15551234567";

  const baseStyles = "inline-flex items-center justify-center gap-2 font-bold tracking-[0.2em] uppercase transition-colors duration-300";
  
  const variants = {
    primary: "px-6 py-3 bg-primary text-stone hover:bg-secondary text-xs",
    secondary: "px-6 py-3 bg-secondary text-primary hover:bg-stone hover:text-primary text-xs",
    outline: "px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-stone text-xs",
    'outline-white': "px-6 py-3 border border-white/30 text-white hover:bg-white hover:text-primary text-xs",
    icon: "w-12 h-12 rounded-full border border-white/20 text-white hover:bg-secondary hover:border-secondary hover:text-primary backdrop-blur-sm",
  };

  return (
    <a 
      href={`tel:${phoneNumber}`} 
      onClick={(e) => e.stopPropagation()} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <Phone size={variant === 'icon' ? 20 : 16} />
      {variant !== 'icon' && <span>{text}</span>}
    </a>
  );
}
