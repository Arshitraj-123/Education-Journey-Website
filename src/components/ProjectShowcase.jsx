import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import SmartImage from './SmartImage';

export default function ProjectShowcase() {
  return (
    <section className="py-32 bg-paper">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="text-4xl md:text-5xl font-serif text-deep-ink mb-16">Ideas Become Real</h2>
        
        <div className="space-y-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              className="group relative flex flex-col md:flex-row gap-8 items-center bg-warm-ivory p-6 md:p-8 rounded-sm hover:shadow-xl transition-shadow duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              <div className="w-full md:w-1/3 h-64 overflow-hidden rounded-sm">
                <SmartImage 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="w-full md:w-2/3 flex flex-col justify-center">
                <span className="text-xs font-medium uppercase tracking-widest text-muted-green mb-3">{project.category} — {project.tech}</span>
                <h3 className="text-3xl font-serif text-deep-ink mb-6">{project.title}</h3>
                <a href="#" className="inline-flex items-center text-sm font-medium text-terracotta group-hover:text-forest transition-colors">
                  View Project <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
