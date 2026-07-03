import { motion } from 'motion/react';
import Portfolio from '../components/Portfolio';

export default function PortfolioPage() {
  return (
    <div className="pt-24 min-h-screen bg-obsidian relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[35rem] h-[35rem] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      
      <Portfolio isPage={true} />
    </div>
  );
}
