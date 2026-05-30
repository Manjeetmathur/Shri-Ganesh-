import { motion } from 'motion/react';
import heroImg from '../assets/images/hero_interior_1779952115655.png';

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen bg-stone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-light text-5xl md:text-7xl text-primary mb-6">
              About <br/>
              <span className="font-cursive text-secondary drop-shadow-[0_0_15px_rgba(255,42,133,0.3)]">Sri Ganesh</span>
            </h1>
            <p className="text-primary/70 text-lg font-light leading-relaxed mb-8">
              Founded with a vision to redefine interiors, Sri Ganesh Interior Décore is a premier design firm specializing in bespoke residential and commercial environments.
            </p>
            <p className="text-primary/70 text-lg font-light leading-relaxed mb-8">
              We believe that every space has a story to tell. Our process involves a deep understanding of our clients' lifestyles, ensuring that each project is a unique reflection of their identity.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-primary/10">
              <div>
                <span className="block text-4xl font-serif text-primary mb-2">120+</span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/60">Projects Done</span>
              </div>
              <div>
                <span className="block text-4xl font-serif text-primary mb-2">15</span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/60">Design Awards</span>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full aspect-[4/5] relative"
          >
            <div className="absolute inset-0 bg-secondary/10 translate-x-4 translate-y-4"></div>
            <img src={heroImg} alt="Our Studio" className="absolute inset-0 w-full h-full object-cover shadow-2xl" />
          </motion.div>
        </div>
        <div className="mt-32">
          <div className="text-center mb-12">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-secondary mb-4 block">Our Location</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">Visit Our Studio</h2>
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[400px] md:h-[500px] bg-primary/5 relative border border-primary/10 overflow-hidden"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.1583091352!2d-74.11976373946229!3d40.69766374859258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1714413348637!5m2!1sen!2sin" 
              className="absolute inset-0 w-full h-full border-0 grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700" 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
