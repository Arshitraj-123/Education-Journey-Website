import React from 'react';
import { motion } from 'framer-motion';

export default function ScrollStatement() {
  return (
    <section className="py-40 bg-paper relative flex flex-col items-center justify-center text-center px-6">
      <motion.h2 
        className="text-4xl md:text-6xl font-serif text-deep-ink/30 max-w-4xl leading-tight"
        whileInView={{ color: '#172026' }}
        viewport={{ margin: "-100px" }}
        transition={{ duration: 1 }}
      >
        Learning isn't about filling a mind.
      </motion.h2>
      <motion.h2 
        className="text-4xl md:text-6xl font-serif text-terracotta italic max-w-4xl mt-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-100px" }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        It's about opening one.
      </motion.h2>
    </section>
  );
}
