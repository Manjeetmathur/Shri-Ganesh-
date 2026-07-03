import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import beforeImg from '../assets/images/before_interior.png';
import afterImg from '../assets/images/after_interior.png';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchend', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  return (
    <section className="pb-14 bg-obsidian relative overflow-hidden border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block">
            Visual Proof
          </span>
          <h2 className="font-serif italic font-light text-4xl md:text-5xl text-primary mb-6 text-gradient">
            The Transformation
          </h2>
          <p className="text-primary/65 font-light leading-relaxed text-sm md:text-base">
            Drag the slider to see how we turn an unrenovated, raw concrete space into a highly functional, bespoke luxury bedroom.
          </p>
        </div>

        {/* Slider Box */}
        <div 
          ref={containerRef}
          className="relative h-[400px] md:aspect-video max-w-5xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] select-none cursor-ew-resize"
        >
          {/* Before Image (Background) */}
          <div className="absolute inset-0 w-full h-full">
            <img 
              src={beforeImg} 
              alt="Before Renovation" 
              className="w-full h-full object-cover"
              draggable="false"
            />
            <span className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 px-3 sm:px-4 py-1.5 sm:py-2 bg-obsidian/70 backdrop-blur-md border border-white/10 rounded-full text-[8px] sm:text-[10px] font-bold tracking-widest uppercase text-white shadow-md z-10">
              <span className="sm:hidden">Before</span>
              <span className="hidden sm:inline">Before Renovation</span>
            </span>
          </div>

          {/* After Image (Foreground clipped) */}
          <div 
            className="absolute inset-0 w-full h-full"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img 
              src={afterImg} 
              alt="After Redesign" 
              className="w-full h-full object-cover"
              draggable="false"
            />
            <span className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 px-3 sm:px-4 py-1.5 sm:py-2 bg-secondary/80 backdrop-blur-md border border-secondary/20 rounded-full text-[8px] sm:text-[10px] font-bold tracking-widest uppercase text-primary shadow-lg shadow-secondary/20 z-10">
              <span className="sm:hidden">After</span>
              <span className="hidden sm:inline">After Transformation</span>
            </span>
          </div>

          {/* Drag Line Handle */}
          <div 
            className="absolute top-0 bottom-0 w-[2px] bg-secondary shadow-[0_0_15px_rgba(255,42,133,0.8)] z-20"
            style={{ left: `${sliderPosition}%` }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            {/* Center handle knob */}
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-secondary border-2 border-primary flex items-center justify-center text-primary shadow-[0_4px_20px_rgba(255,42,133,0.6)] group hover:scale-110 active:scale-95 transition-transform duration-200">
              <Sparkles size={14} className="animate-pulse" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
