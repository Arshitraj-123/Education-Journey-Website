import React from 'react';
import { motion } from 'framer-motion';
import { disciplines } from '../data/disciplines';
import SmartImage from './SmartImage';

export default function DisciplineGallery() {
  return (
    <section id="disciplines" className="py-32 bg-paper">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-serif text-deep-ink max-w-2xl">Explore What You Can Become</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {disciplines.map((disc, idx) => (
            <motion.div 
              key={idx}
              className={`group relative overflow-hidden rounded-sm ${idx === 0 || idx === 3 ? 'md:col-span-2' : ''} h-[400px]`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              <SmartImage 
                src={disc.image} 
                alt={disc.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-deep-ink/30 group-hover:bg-deep-ink/10 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex justify-between items-end">
                  <h3 className="text-3xl font-serif text-white group-hover:-translate-y-2 transition-transform duration-500">{disc.title}</h3>
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
