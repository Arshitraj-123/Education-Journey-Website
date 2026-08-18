import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../data/images';
import SmartImage from './SmartImage';

export default function CampusSection() {
  return (
    <section className="relative h-[80vh] overflow-hidden bg-deep-ink">
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <SmartImage src={images.campus} alt="Campus" className="w-full h-full opacity-60" />
      </motion.div>
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
        <motion.h2 
          className="text-5xl md:text-7xl font-serif text-white max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Learning happens everywhere.
        </motion.h2>
        <motion.p
          className="mt-6 text-lg text-white/80 font-light max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Our environment is designed to foster unexpected collisions of ideas, people, and disciplines.
        </motion.p>
      </div>
    </section>
  );
}
