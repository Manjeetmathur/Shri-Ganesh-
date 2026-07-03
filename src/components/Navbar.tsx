import { motion } from 'motion/react';
import { Menu, X, Feather } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CallButton from './CallButton';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-obsidian/70 backdrop-blur-xl border-b border-white/5 shadow-2xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center h-24">
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 text-primary group">
            <div className="flex items-center justify-center text-secondary group-hover:scale-110 group-hover:rotate-[60deg] transition-all duration-500 rotate-45">
              <Feather size={32} strokeWidth={1} />
            </div>
            <div className="flex flex-col">
              <span className="font-cursive text-3xl md:text-4xl font-bold tracking-wider text-secondary drop-shadow-[0_0_12px_rgba(255,42,133,0.4)] leading-none mb-1">Sri Ganesh</span>
              <span className="font-sans text-[8px] font-bold tracking-[0.3em] uppercase text-primary/80 leading-none">Interior Décore</span>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-10">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-xs font-semibold tracking-widest uppercase transition-colors duration-300 py-2 ${
                    isActive ? 'text-secondary' : 'text-primary/60 hover:text-primary'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-line"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-secondary shadow-[0_0_8px_rgba(255,42,133,0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
            <div className="flex items-center pl-2">
              <CallButton variant="primary" text="Call Now" className="py-2.5 px-5 rounded-none shadow-[0_4px_20px_rgba(255,42,133,0.2)] hover:shadow-[0_4px_25px_rgba(255,42,133,0.4)] text-[10px]" />
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary hover:text-secondary transition-colors p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-obsidian/95 border-b border-white/5 backdrop-blur-xl"
        >
          <div className="px-6 pt-2 pb-8 space-y-4 shadow-2xl flex flex-col">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm tracking-widest uppercase py-3 border-b border-white/5 transition-colors ${
                    isActive ? 'text-secondary font-bold' : 'text-primary/70 hover:text-primary'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4">
              <CallButton variant="secondary" text="Call Us Now" className="w-full py-3" />
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
