import { motion } from 'motion/react';
import heroImg from '../assets/images/hero_interior_1779952115655.png';
import Certificates from '../components/Certificates';

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen bg-obsidian relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/3 left-1/4 w-[35rem] h-[35rem] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block">Who We Are</span>
            <h1 className="font-serif italic font-light text-5xl md:text-7xl text-primary mb-8 text-gradient">
              About <br/>
              <span className="font-cursive text-secondary drop-shadow-[0_0_15px_rgba(255,42,133,0.3)]">Sri Ganesh</span>
            </h1>
            <p className="text-primary/70 text-base md:text-lg font-light leading-relaxed mb-6">
              Sri Ganesh Interior Décore is a premier interior architecture and styling studio, creating custom-tailored environments that perfectly balance luxury and comfort.
            </p>
            <p className="text-primary/60 text-sm md:text-base font-light leading-relaxed mb-10">
              We believe a space should tell a story—reflecting your personality, work ethic, and values. By collaborating closely with each client, we transform ordinary structures into spaces that inspire.
            </p>
            
            {/* Stats Dashboard Grid */}
            <div className="grid grid-cols-2 gap-6 pt-10 border-t border-white/5">
              <div className="glass-panel p-6 rounded-2xl">
                <span className="block text-4xl font-serif font-light text-gradient mb-1">120+</span>
                <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-secondary">Projects Completed</span>
              </div>
              <div className="glass-panel p-6 rounded-2xl">
                <span className="block text-4xl font-serif font-light text-gradient mb-1">15+</span>
                <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-secondary">Design Awards</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/5]"
          >
            {/* Ambient Image Backdrop Border */}
            <div className="absolute inset-0 border border-secondary/15 translate-x-5 translate-y-5 rounded-2xl pointer-events-none -z-10" />
            
            <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden glass-panel border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <img src={heroImg} alt="Our Studio Showcase" className="absolute inset-0 w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/30 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Accreditations Section */}
        <div className="mt-20">
          <Certificates />
        </div>

        {/* Location Section */}
        <div className="mt-20">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block">Visit Us</span>
            <h2 className="font-serif italic font-light text-4xl md:text-5xl text-primary text-gradient">Our Design Studio</h2>
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden glass-panel border border-white/10 relative shadow-2xl group"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.1583091352!2d-74.11976373946229!3d40.69766374859258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1714413348637!5m2!1sen!2sin" 
              className="absolute inset-0 w-full h-full border-0 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[800ms]" 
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
