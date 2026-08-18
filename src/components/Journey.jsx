import React from 'react';
import { motion } from 'framer-motion';

const stages = [
  { num: "01", title: "Curiosity", desc: "Every meaningful journey begins with a question." },
  { num: "02", title: "Explore", desc: "Knowledge grows when ideas are challenged." },
  { num: "03", title: "Experiment", desc: "Learning becomes powerful when theory meets practice." },
  { num: "04", title: "Create", desc: "Ideas become meaningful when they become something real." },
  { num: "05", title: "Grow", desc: "The final outcome isn't an answer. It's a new perspective." }
];

export default function Journey() {
  return (
    <section id="journey" className="py-32 bg-warm-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="text-4xl md:text-5xl font-serif text-deep-ink mb-20">The Journey</h2>
        
        <div className="flex flex-col md:flex-row gap-12 overflow-x-auto pb-8 snap-x">
          {stages.map((stage, idx) => (
            <motion.div 
              key={idx}
              className="min-w-[280px] flex-shrink-0 snap-start border-t border-paper pt-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              <div className="text-sm font-medium text-muted-green mb-6">{stage.num}</div>
              <h3 className="text-3xl font-serif text-deep-ink mb-4">{stage.title}</h3>
              <p className="text-deep-ink/70 font-light leading-relaxed">{stage.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
