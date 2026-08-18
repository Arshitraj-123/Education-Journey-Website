import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "12,000+", label: "Learners" },
  { value: "86", label: "Disciplines" },
  { value: "240+", label: "Projects" },
  { value: "48", label: "Research Areas" }
];

export default function Statistics() {
  return (
    <section className="py-32 bg-forest text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="border-t border-white/20 pt-8"
          >
            <div className="text-5xl md:text-6xl font-serif text-soft-gold mb-4">{stat.value}</div>
            <div className="text-sm tracking-wider uppercase opacity-70">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
