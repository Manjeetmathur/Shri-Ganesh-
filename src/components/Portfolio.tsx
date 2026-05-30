import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Play, Pause } from 'lucide-react';
import { useState, useRef } from 'react';
import { projects } from '../data/projects';
import CallButton from './CallButton';

function ProjectCard({ project, index }: { project: any, index: number }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();

  const togglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleCardClick = () => {
    navigate(`/project/${project.id}`);
  };

  return (
    <motion.div 
      onClick={handleCardClick}
      key={project.id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`group relative overflow-hidden bg-primary/5 cursor-pointer ${project.size === 'wide' ? 'md:col-span-2 aspect-video md:aspect-[21/9]' : 'aspect-[4/5] md:aspect-square lg:aspect-[4/5]'}`}
    >
      <video
        ref={videoRef}
        src={project.video}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
      />
      
      <button 
        onClick={togglePlay}
        className="absolute top-6 right-6 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/30 z-20"
      >
        {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
      </button>

      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <div className="flex items-end justify-between translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone/80 block mb-2">{project.category}</span>
            <h3 className="font-serif text-2xl md:text-3xl text-white">{project.title}</h3>
          </div>
          <div className="flex gap-3 items-center">
            <CallButton variant="icon" />
            <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center text-white shrink-0 group-hover:bg-secondary group-hover:border-secondary group-hover:text-primary transition-all duration-500">
              <ArrowUpRight size={20} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-12 bg-stone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <h2 className="font-serif text-4xl md:text-5xl text-primary mb-4">Our Works</h2>
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-secondary  block">Experience Speaks</span>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-8 grid-flow-row-dense">
          {projects.slice(0.4).map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Link to="/portfolio" className="inline-block px-8 py-4 border border-primary text-primary text-xs font-bold tracking-[0.2em] uppercase hover:bg-primary hover:text-stone transition-colors duration-300">
            View Full Portfolio
          </Link>
        </div>

      </div>
    </section>
  );
}
