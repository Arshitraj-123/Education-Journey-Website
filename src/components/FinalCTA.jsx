import React from 'react';
import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <section className="py-32 bg-paper relative overflow-hidden text-center">
      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <motion.h2 
          className="text-5xl md:text-6xl font-serif text-deep-ink mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Where will your curiosity take you?
        </motion.h2>
        <motion.p 
          className="text-lg text-deep-ink/70 font-light mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Start exploring new ideas, disciplines, people and possibilities today.
        </motion.p>
        <motion.div 
          className="flex flex-col sm:flex-row justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <button className="bg-deep-ink text-white px-8 py-4 text-sm font-medium hover:bg-forest transition-colors">
            Explore the Journey →
          </button>
          <button className="border border-deep-ink text-deep-ink px-8 py-4 text-sm font-medium hover:bg-deep-ink/5 transition-colors">
            Discover More
          </button>
        </motion.div>
      </div>
    </section>
  );
}
