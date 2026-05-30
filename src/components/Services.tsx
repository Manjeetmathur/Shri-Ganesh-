import { motion } from 'motion/react';
import { Home, ModernTv, Building2, Layers } from 'lucide-react';

const services = [
  {
    icon: <Home className="w-6 h-6 text-secondary" />,
    title: 'Residential Design',
    description: 'Bespoke interiors tailored to your lifestyle, creating sanctuaries of comfort and luxury out of everyday spaces.',
  },
  {
    icon: <Building2 className="w-6 h-6 text-secondary" />,
    title: 'Commercial Renovation',
    description: 'Strategic space planning and modern aesthetics to elevate your brand presence and productivity.',
  },
  {
    icon: <Layers className="w-6 h-6 text-secondary" />,
    title: '3D Visualization',
    description: 'Photorealistic 3D rendering allowing you to experience your space intimately before the build phase begins.',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-primary/5 border-y border-primary/10 text-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl md:text-5xl text-primary mb-4">Our Expertise</h2>
            <p className="text-primary/60 font-light leading-relaxed">
              At Sri Ganesh Interior Décore, we master a complete spectrum of design disciplines to ensure a seamless transformation of your property.
            </p>
          </div>
          <div className="w-24 h-[1px] bg-secondary hidden md:block mb-4 shadow-[0_0_10px_rgba(255,42,133,0.5)]"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group border-t border-primary/20 pt-8"
            >
              <div className="w-12 h-12 bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors duration-500 rounded-full">
                {service.icon}
              </div>
              <h3 className="font-serif text-2xl mb-4">{service.title}</h3>
              <p className="text-primary/50 font-light leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
