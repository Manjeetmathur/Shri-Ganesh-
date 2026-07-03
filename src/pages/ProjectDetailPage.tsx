import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { projects } from '../data/projects';
import { ArrowLeft } from 'lucide-react';
import CallButton from '../components/CallButton';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = projects.find(p => p.id === Number(id));

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian pt-24">
        <div className="text-center">
          <h2 className="font-serif italic text-4xl text-primary mb-6">Project Not Found</h2>
          <Link to="/portfolio" className="text-xs font-bold tracking-[0.25em] uppercase text-secondary hover:text-primary transition-colors border border-secondary/20 px-6 py-3 bg-secondary/5">
            Return to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian pt-24 relative overflow-hidden">
      {/* Background Decorative Mesh Glow */}
      <div className="absolute top-1/3 right-1/4 w-[35rem] h-[35rem] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[75vh] w-full overflow-hidden">
        <video 
          src={project.video}
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105 opacity-70"
        />
        {/* Ambient White Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-white/10 to-transparent" />
        <div className="absolute inset-0 bg-white/10" />
        
        <div className="absolute inset-0 flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 z-10">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors w-fit group py-2 px-4 bg-obsidian/40 backdrop-blur-md rounded-full border border-white/5">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase">Back to Portfolio</span>
          </Link>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-4 px-3 py-1 bg-secondary/10 border border-secondary/25 rounded-full w-fit block">
              {project.category}
            </span>
            <h1 className="font-serif italic font-light text-5xl md:text-7xl lg:text-8xl text-white text-gradient">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pb-36 relative z-10">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Metadata Cards */}
          <div className="md:col-span-4 space-y-6">
            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-[9px] font-bold tracking-[0.25em] uppercase text-secondary mb-2">Client</h4>
              <p className="font-serif text-lg text-primary">{project.client}</p>
            </div>
            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-[9px] font-bold tracking-[0.25em] uppercase text-secondary mb-2">Location</h4>
              <p className="font-serif text-lg text-primary">{project.location}</p>
            </div>
            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-[9px] font-bold tracking-[0.25em] uppercase text-secondary mb-2">Year</h4>
              <p className="font-serif text-lg text-primary">{project.year}</p>
            </div>
          </div>
          
          {/* Approach Description */}
          <div className="md:col-span-8 glass-panel p-8 md:p-10 rounded-2xl">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-6 block">Our Approach</span>
            <h3 className="font-serif text-3xl text-white mb-8 border-b border-white/5 pb-6 italic font-light">Crafting the Vision</h3>
            <p className="text-primary/70 text-lg md:text-xl font-light leading-relaxed indent-8">
              {project.description}
            </p>
          </div>
        </div>
      </div>
      
      {/* Bottom CTA Block */}
      <div className="relative overflow-hidden bg-gradient-to-r from-obsidian via-secondary/5 to-obsidian border-t border-white/5 py-32 text-center">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-4 block">Ready to start?</span>
        <h2 className="font-serif italic font-light text-4xl md:text-6xl mb-12 text-gradient">Let's Design Your Space</h2>
        <div className="flex justify-center gap-4 flex-wrap">
          <CallButton variant="secondary" text="Consult With Us Directly" className="px-10 py-4 shadow-lg text-[10px]" />
        </div>
      </div>
    </div>
  );
}
