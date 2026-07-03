import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Ananya Sharma',
    role: 'Homeowner',
    project: 'Core Minimalist Bedroom',
    text: 'Sri Ganesh transformed our bedroom into an oasis. The 3D models let us preview everything perfectly, and the execution matches the rendering down to the finest detail. Unbelievable attention to detail!',
    rating: 5,
  },
  {
    name: 'Rohan Mehta',
    role: 'Aura Tech Director',
    project: 'Corporate Office HQ',
    text: 'The biophilic workspace redesign they created has completely changed our office vibe. Our productivity has improved, and clients constantly praise the elegant wooden structures and lighting layout.',
    rating: 5,
  },
  {
    name: 'Sarah Jenkins',
    role: 'Estate Manager',
    project: 'Zenith Heights Premium Estate',
    text: 'A truly professional turnkey experience. They supervised the entire layout renovation from Aspen and handled the custom marble details effortlessly. I highly recommend Sri Ganesh for estate projects.',
    rating: 5,
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="py-24 bg-obsidian relative overflow-hidden border-y border-white/5">
      {/* Background Glow */}
      <div className="absolute bottom-1/4 left-1/4 w-[35rem] h-[35rem] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block">
            Testimonials
          </span>
          <h2 className="font-serif italic font-light text-4xl md:text-5xl text-primary mb-6 text-gradient">
            Client Experiences
          </h2>
        </div>

        {/* Review Carousel Box */}
        <div className="relative max-w-4xl mx-auto glass-panel p-8 md:p-16 rounded-3xl border border-white/10 shadow-2xl">
          
          <div className="absolute top-6 left-8 text-secondary/15">
            <Quote size={56} strokeWidth={2} />
          </div>

          <div className="relative min-h-[220px] md:min-h-[180px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="space-y-6"
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={14} className="text-secondary fill-secondary" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-lg md:text-xl font-light text-primary/80 leading-relaxed italic">
                  "{reviews[activeIndex].text}"
                </p>

                {/* Author Info */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-lg text-white font-medium">
                      {reviews[activeIndex].name}
                    </h4>
                    <p className="text-xs text-primary/40 mt-0.5">
                      {reviews[activeIndex].role} &bull; <span className="text-secondary">{reviews[activeIndex].project}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controllers */}
          <div className="absolute bottom-6 right-8 flex gap-3 z-20">
            <button 
              onClick={handlePrev}
              className="w-10 h-10 border border-white/10 hover:border-secondary hover:bg-secondary/10 flex items-center justify-center text-white rounded-full transition-all duration-300 cursor-pointer shadow-md"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={handleNext}
              className="w-10 h-10 border border-white/10 hover:border-secondary hover:bg-secondary/10 flex items-center justify-center text-white rounded-full transition-all duration-300 cursor-pointer shadow-md"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
