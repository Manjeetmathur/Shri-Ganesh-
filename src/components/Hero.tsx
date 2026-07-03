import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import Abstract3D from './Abstract3D';
import { Link } from 'react-router-dom';
import CallButton from './CallButton';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 lg:pt-36 flex items-center overflow-hidden bg-obsidian">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-secondary/10 rounded-full filter blur-[120px] animate-pulse-glow -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-pink-600/5 rounded-full filter blur-[100px] animate-pulse-glow -z-10 pointer-events-none" style={{ animationDelay: '3s' }} />

      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] -z-20 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-1 items-center">

          {/* Left Column Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left items-center lg:items-start"
          >
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-secondary mb-4 px-3 py-1 bg-secondary/10 border border-secondary/25 rounded-full">
              Bespoke Spaces
            </span>
            <div className="flex flex-col items-center lg:items-start w-fit mb-8 mx-auto lg:mx-0">
              <h2 className="text-6xl md:text-7xl lg:text-9xl font-cursive text-secondary drop-shadow-[0_0_15px_rgba(255,42,133,0.3)] leading-none select-none">
                Sri Ganesh
              </h2>
              <h1 className="font-serif italic font-light text-4xl md:text-5xl lg:text-6xl leading-[1.15] text-primary mb-2 text-gradient">
                INTERIOR DÉCOR
              </h1>
            </div>

            <p className="text-primary/60 text-base md:text-lg max-w-md font-light leading-relaxed mb-10 mx-auto lg:mx-0">
              We design beautiful homes and offices that perfectly balance style, warmth, and comfort—created uniquely for your life.
            </p>

            <div className="flex items-center gap-6 flex-wrap justify-center lg:justify-start mb-5">
              <Link to="/portfolio" className="group relative px-8 py-3.5 border border-white/20 text-primary text-[10px] font-bold tracking-[0.2em] uppercase overflow-hidden transition-all duration-300">
                <span className="absolute inset-0 w-0 bg-secondary transition-all duration-300 ease-out group-hover:w-full -z-10" />
                <span className="relative z-10 group-hover:text-primary transition-colors">Explore Works</span>
              </Link>
              <CallButton variant="secondary" text="Consult Now" className="py-3.5 px-8 text-[10px] shadow-[0_4px_25px_rgba(255,42,133,0.2)] hover:shadow-[0_4px_30px_rgba(255,42,133,0.4)] " />
            </div>
          </motion.div>

          {/* Right Column Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative h-[40vh] md:h-[55vh] lg:h-[65vh] w-full"
          >
            {/* Backdrop Geometric Layer */}
            <div className="absolute inset-0 border border-secondary/15 translate-x-5 translate-y-5 rounded-2xl pointer-events-none -z-10" />

            {/* Main Showcase Box */}
            <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden glass-panel border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <video
                src="/video-3.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
              />
              {/* Soft overlay gradient to blend bottom of video */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/25 via-transparent to-white/10" />
            </div>

            {/* Floating 3D canvas element */}
            <div className="absolute -bottom-10 -left-10 w-44 h-44 md:w-56 md:h-56 z-20 hidden sm:block drop-shadow-[0_15px_30px_rgba(255,42,133,0.25)] animate-float">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[10, 10, 5]} intensity={1.2} />
                <Environment preset="city" />
                <Abstract3D />
              </Canvas>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
