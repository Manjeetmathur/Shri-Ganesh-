import { motion } from 'motion/react';
import { Menu, X, Feather } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CallButton from './CallButton';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-stone/90 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center h-24">
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 text-primary group">
            <div className="flex items-center justify-center text-secondary group-hover:scale-110 transition-transform duration-500 rotate-45">
              <Feather size={32} strokeWidth={1} />
            </div>
            <div className="flex flex-col">
              <span className="font-cursive text-3xl md:text-4xl font-bold tracking-wider text-secondary drop-shadow-[0_0_10px_rgba(255,42,133,0.5)] leading-none mb-1">Sri Ganesh</span>
              <span className="font-sans text-[8px] font-bold tracking-[0.3em] uppercase text-primary/80 leading-none">Interior Décore</span>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/services" className="text-sm font-medium tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity">Services</Link>
            <Link to="/portfolio" className="text-sm font-medium tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity">Portfolio</Link>
            <Link to="/about" className="text-sm font-medium tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity">About</Link>
            <div className="flex items-center space-x-4">
              <CallButton variant="primary" text="Call" className="py-2" />
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary hover:text-secondary transition-colors">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-stone border-b border-primary/10"
        >
          <div className="px-4 pt-2 pb-6 space-y-4 shadow-lg">
            <Link to="/services" className="block text-sm tracking-widest uppercase py-2" onClick={() => setIsOpen(false)}>Services</Link>
            <Link to="/portfolio" className="block text-sm tracking-widest uppercase py-2" onClick={() => setIsOpen(false)}>Portfolio</Link>
            <Link to="/about" className="block text-sm tracking-widest uppercase py-2" onClick={() => setIsOpen(false)}>About</Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
