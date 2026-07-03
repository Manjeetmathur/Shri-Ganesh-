import { motion } from 'motion/react';
import { Home, Building2, Layers } from 'lucide-react';

const services = [
  {
    icon: <Home className="w-6 h-6 text-secondary" />,
    title: 'Home Design',
    description: 'Custom interior design for your home, creating beautiful, functional, and comfortable spaces tailored for your family\'s lifestyle.',
  },
  {
    icon: <Building2 className="w-6 h-6 text-secondary" />,
    title: 'Office Design',
    description: 'Smart space planning, ergonomic layouts, and modern aesthetics designed to make your office space productive and inspiring.',
  },
  {
    icon: <Layers className="w-6 h-6 text-secondary" />,
    title: '3D Visualization',
    description: 'Hyper-realistic 3D rendering and virtual tours, allowing you to walk through your future home or workspace before construction begins.',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-10 md:py-16 bg-obsidian/45 border-y border-white/5 text-primary relative overflow-hidden">
      {/* Soft section ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block">Our Expertise</span>
            <h2 className="font-serif italic font-light text-4xl md:text-5xl text-primary mb-4 text-gradient">What We Do</h2>
            <p className="text-primary/65 font-light leading-relaxed text-sm md:text-base">
              At Sri Ganesh Interior Décore, we offer complete design solutions to transform your residential or commercial space into an architectural masterpiece.
            </p>
          </div>
          <div className="w-20 h-[1px] bg-gradient-to-r from-secondary to-transparent hidden md:block mb-4 shadow-[0_0_10px_rgba(255,42,133,0.5)]"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} 
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group glass-panel glass-panel-hover p-8 md:p-10 rounded-2xl relative overflow-hidden flex flex-col items-start transition-all duration-300"
            >
              {/* Radial gradient overlay that brightens card on hover */}
              <div className="absolute inset-0 bg-radial-gradient from-secondary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-secondary group-hover:bg-secondary group-hover:border-secondary group-hover:text-primary transition-all duration-500 shadow-md">
                {service.icon}
              </div>
              
              <h3 className="font-serif text-2xl mb-4 text-white group-hover:text-secondary transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-primary/50 text-sm font-light leading-relaxed group-hover:text-primary/70 transition-colors duration-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
