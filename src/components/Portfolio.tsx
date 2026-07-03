import { motion, AnimatePresence } from 'motion/react';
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
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden bg-obsidian border border-white/5 rounded-2xl cursor-pointer shadow-xl ${
        index < 4 && project.size === 'wide'
          ? 'md:col-span-2 aspect-video md:aspect-[21/9]'
          : 'aspect-[4/5] md:aspect-square lg:aspect-[4/5]'
      }`}
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src={project.video}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 opacity-60 group-hover:opacity-75"
      />

      {/* Sleek White Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-white/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

      {/* Play/Pause Float Button */}
      <button
        onClick={togglePlay}
        className="absolute top-6 right-6 w-10 h-10 bg-white/5 border border-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-secondary hover:border-secondary z-20 shadow-lg shadow-black/40"
      >
        {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
      </button>

      {/* Card Content Footer */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
        <div className="flex items-end justify-between translate-y-3 group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]">
          <div>
            <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-secondary block mb-2">
              {project.category}
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-white group-hover:text-gradient transition-colors">
              {project.title}
            </h3>
            <span className="text-[10px] text-primary/40 block mt-1 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              {project.location} &bull; {project.year}
            </span>
          </div>
          <div className="flex gap-3 items-center shrink-0 ml-4">
            <CallButton variant="icon" />
            <div className="w-12 h-12 border border-white/10 bg-white/5 rounded-full flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-secondary group-hover:border-secondary transition-all duration-500 shadow-md">
              <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface PortfolioProps {
  isPage?: boolean;
}

export default function Portfolio({ isPage = false }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState('All');
  const [limit, setLimit] = useState(4);

  const categories = ['All', 'Residential', 'Corporate', 'Premium Estates'];

  const filteredProjects = projects.filter(project => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Residential') {
      return project.category.includes('Residential') || project.category.includes('Living');
    }
    if (activeTab === 'Corporate') {
      return project.category.includes('Corporate') || project.category.includes('Office');
    }
    if (activeTab === 'Premium Estates') {
      return project.category.includes('Estate') || project.category.includes('Towers');
    }
    return true;
  });

  const displayedProjects = isPage ? filteredProjects : filteredProjects.slice(0, limit);

  return (
    <section id="portfolio" className="py-20 bg-obsidian relative">
      

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block">
            Experience Speaks
          </span>
          <h2 className="font-serif italic font-light text-4xl md:text-5xl text-primary mb-8 text-gradient">
            Our Masterpieces
          </h2>

          {/* Animated Category Pills */}
          <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-white/5 border border-white/5 backdrop-blur-lg rounded-full max-w-lg mb-4">
            {categories.map((category) => {
              const isActive = activeTab === category;
              return (
                <button
                  key={category}
                  onClick={() => {
                    setActiveTab(category);
                    setLimit(4); // Reset limit when switching tabs
                  }}
                  className={`relative px-5 py-2 text-[10px] font-bold tracking-widest uppercase transition-colors duration-300 rounded-full cursor-pointer ${isActive ? 'text-primary' : 'text-primary/55 hover:text-primary'
                    }`}
                >
                  <span className="relative z-10">{category}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-portfolio-pill"
                      className="absolute inset-0 bg-secondary rounded-full shadow-[0_2px_10px_rgba(255,42,133,0.3)]"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 grid-flow-row-dense"
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer View Link (For Home page display) */}
        {!isPage && (
          <div className="mt-20 text-center">
            <Link to="/portfolio" className="inline-block px-10 py-4 border border-white/20 text-primary text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-primary hover:text-obsidian hover:border-primary transition-all duration-300 shadow-md">
              View Full Portfolio
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}
