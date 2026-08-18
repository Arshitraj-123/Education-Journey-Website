import React from 'react';
import { motion } from 'framer-motion';

export default function FinalStatement() {
  return (
    <section className="py-48 bg-deep-ink flex flex-col justify-center items-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-5xl md:text-7xl font-serif text-warm-ivory mb-6">Learn something.</h2>
        <h2 className="text-5xl md:text-7xl font-serif text-muted-green italic mb-6">Question everything.</h2>
        <h2 className="text-5xl md:text-7xl font-serif text-terracotta">Create something new.</h2>
      </motion.div>
    </section>
  );
}
