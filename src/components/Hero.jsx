import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../data/images';
import SmartImage from './SmartImage';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-warm-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div className="relative z-10">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs font-medium tracking-widest text-muted-green uppercase mb-6"
          >
            The Future of Learning
          </motion.p>
          
          <motion.h1 
            className="text-6xl md:text-7xl lg:text-8xl font-serif text-deep-ink leading-[1.1] mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            Education begins <br />
            <span className="italic text-terracotta">with a question.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <p className="text-lg text-deep-ink/70 mb-2 font-light">Every question opens a path.</p>
            <p className="text-lg text-deep-ink/70 mb-10 font-light">Every path creates something new.</p>
            
            <button className="bg-deep-ink text-white px-8 py-4 rounded-sm text-sm font-medium hover:bg-forest transition-colors duration-300 flex items-center gap-2 group">
              Begin the Journey 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </motion.div>
        </div>

        <motion.div 
          className="relative h-[60vh] lg:h-[80vh] w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-sm">
            <SmartImage 
              src={images.hero} 
              alt="Students collaborating" 
              className="w-full h-full transform hover:scale-105 transition-transform duration-[2s]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
