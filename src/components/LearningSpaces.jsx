import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { images } from '../data/images';
import SmartImage from './SmartImage';

const spaces = [
  { id: 'lab', title: 'LAB', desc: 'Where theory becomes experimentation.', img: images.laboratory },
  { id: 'library', title: 'LIBRARY', desc: 'Where curiosity becomes knowledge.', img: images.library },
  { id: 'studio', title: 'STUDIO', desc: 'Where ideas become visual.', img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" },
];

export default function LearningSpaces() {
  const [active, setActive] = useState(spaces[0]);

  return (
    <section className="py-32 bg-warm-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16">
        
        <div className="w-full lg:w-1/3 flex flex-col justify-center">
          <h2 className="text-xs font-medium tracking-widest text-muted-green uppercase mb-10">Learning Environments</h2>
          <div className="space-y-6">
            {spaces.map((space) => (
              <button 
                key={space.id}
                onClick={() => setActive(space)}
                className={`block text-left text-2xl font-serif transition-colors duration-300 ${active.id === space.id ? 'text-deep-ink italic' : 'text-deep-ink/30 hover:text-deep-ink/60'}`}
              >
                {space.title}
              </button>
            ))}
          </div>
          <div className="mt-12 min-h-[80px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-deep-ink/70 font-light text-lg"
              >
                {active.desc}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="w-full lg:w-2/3 h-[500px] relative rounded-sm overflow-hidden bg-paper">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <SmartImage src={active.img} alt={active.title} className="w-full h-full" />
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
