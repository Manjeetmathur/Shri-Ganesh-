import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import Abstract3D from './Abstract3D';
import { Link } from 'react-router-dom';
import CallButton from './CallButton';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-24 pb-16 lg:pt-32 flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center z-10 text-center lg:text-left items-center lg:items-start"
          >
            <h1 className="font-light text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-primary mb-6">
              Elevate <br/>
              <span className="font-cursive text-secondary drop-shadow-[0_0_15px_rgba(255,42,133,0.3)]">Your Space</span>
            </h1>
            <p className="text-primary/70 text-lg max-w-md font-light leading-relaxed mb-10 mx-auto lg:mx-0">
              We design bespoke residential and commercial environments that blend timeless elegance with modern functionality to tell your unique story.
            </p>
            
            <div className="flex items-center gap-4 flex-wrap justify-center lg:justify-start">
              <Link to="/portfolio" className="px-6 py-3 border border-primary bg-transparent text-primary text-xs font-bold tracking-widest uppercase hover:bg-primary hover:text-stone transition-colors duration-300">
                View Portfolio
              </Link>
              <CallButton variant="primary" text="Call Now" />
              <div className="w-8 h-[1px] bg-primary/30 hidden sm:block"></div>
              <span className="text-xs font-bold tracking-widest uppercase opacity-50 hidden sm:block">Est. 2026</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[60vh] lg:h-[80vh] w-full"
          >
            <div className="absolute inset-0 bg-secondary/10 translate-x-4 translate-y-4"></div>
            <video 
              src="https://media.istockphoto.com/id/1398582167/video/luxury-real-estate-at-twilight.mp4?s=mp4-640x640-is&k=20&c=GVtCR2SnsjBuwJinjn_xY_H1KyIVcanxl9cC1shbBaA="
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover shadow-2xl"
            />
            
            <div className="absolute -bottom-12 -left-12 w-48 h-48 md:w-64 md:h-64 z-20 hidden sm:block">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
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
