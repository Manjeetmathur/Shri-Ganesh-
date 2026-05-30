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
      <div className="min-h-screen flex items-center justify-center bg-stone pt-24">
        <div className="text-center">
          <h2 className="font-serif text-4xl text-primary mb-4">Project Not Found</h2>
          <Link to="/portfolio" className="text-xs font-bold tracking-[0.2em] uppercase text-secondary hover:text-primary transition-colors">
            Return to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone pt-24">
      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
        <video 
          src={project.video}
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-primary/40"></div>
        <div className="absolute inset-0 flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors w-fit group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Back to Portfolio</span>
          </Link>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-secondary mb-4 block">
              {project.category}
            </span>
            <h1 className="font-light text-5xl md:text-7xl lg:text-8xl text-white">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-32">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-24">
          <div className="md:col-span-4 space-y-10">
            <div className="pt-8 border-t border-primary/10">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/40 mb-2">Client</h4>
              <p className="font-serif text-lg text-primary">{project.client}</p>
            </div>
            <div className="pt-8 border-t border-primary/10">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/40 mb-2">Location</h4>
              <p className="font-serif text-lg text-primary">{project.location}</p>
            </div>
            <div className="pt-8 border-t border-primary/10">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/40 mb-2">Year</h4>
              <p className="font-serif text-lg text-primary">{project.year}</p>
            </div>
          </div>
          
          <div className="md:col-span-8 pt-8">
            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/40 mb-8 block border-b border-primary/10 pb-8">Our Approach</h3>
            <p className="text-xl md:text-2xl font-light text-primary/80 leading-relaxed indent-12">
              {project.description}
            </p>
          </div>
        </div>
      </div>
      
      {/* Next Project Teaser (Placeholder) */}
      <div className="bg-primary/5 py-32 border-t border-primary/10 text-primary text-center">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-secondary mb-4 block">Ready to start?</span>
        <h2 className="font-serif text-4xl md:text-6xl mb-12">Let's Design Your Space</h2>
        <div className="flex justify-center gap-4 flex-wrap">
          <CallButton variant="secondary" text="Call Us Directly" className="px-8 py-4" />
        </div>
      </div>
    </div>
  );
}
