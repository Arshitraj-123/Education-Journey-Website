import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { stories } from '../data/stories';
import SmartImage from './SmartImage';

export default function StudentStories() {
  const [activeIdx, setActiveIdx] = useState(0);
  const story = stories[activeIdx];

  return (
    <section className="py-32 bg-warm-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16 items-center">
        
        <div className="w-full md:w-1/2 relative h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <SmartImage src={story.image} alt={story.name} className="w-full h-full object-cover rounded-sm" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="w-full md:w-1/2">
          <span className="text-xs font-medium uppercase tracking-widest text-muted-green block mb-8">Student Story / 0{activeIdx + 1}</span>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
            >
              <blockquote className="text-4xl md:text-5xl font-serif text-deep-ink leading-tight mb-8 italic">
                "{story.quote}"
              </blockquote>
              <div className="text-deep-ink">
                <div className="font-medium text-lg">{story.name}</div>
                <div className="text-sm font-light opacity-70">{story.program}, {story.year}</div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-4 mt-12">
            {stories.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`w-12 h-[2px] transition-colors duration-300 ${idx === activeIdx ? 'bg-terracotta' : 'bg-paper hover:bg-muted-green'}`}
                aria-label={`View story ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
