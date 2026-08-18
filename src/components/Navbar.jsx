import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-warm-ivory/90 backdrop-blur-md border-b border-paper py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="text-xl font-serif font-medium text-deep-ink tracking-wide">EDU / Institute</div>
        
        <div className="hidden md:flex space-x-8 text-sm font-medium text-deep-ink/70">
          <a href="#journey" className="hover:text-terracotta transition-colors">Journey</a>
          <a href="#disciplines" className="hover:text-terracotta transition-colors">Disciplines</a>
          <a href="#experience" className="hover:text-terracotta transition-colors">Experience</a>
          <a href="#community" className="hover:text-terracotta transition-colors">Community</a>
        </div>

        <button className="hidden md:flex items-center gap-2 text-sm font-medium text-deep-ink hover:text-terracotta transition-colors group">
          Start Exploring
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </nav>
  );
}
