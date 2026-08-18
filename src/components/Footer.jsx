import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-warm-ivory border-t border-paper pt-16 pb-8 px-6 md:px-12 text-deep-ink">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="text-xl font-serif font-medium tracking-wide mb-6">EDU / Institute</div>
          <p className="text-sm opacity-70 font-light max-w-xs">Education is a journey, not a destination. Begin yours today.</p>
        </div>
        <div>
          <h4 className="text-sm font-medium uppercase tracking-widest mb-6 text-muted-green">Navigation</h4>
          <div className="flex flex-col space-y-3 text-sm opacity-80">
            <a href="#" className="hover:text-terracotta transition-colors">Journey</a>
            <a href="#" className="hover:text-terracotta transition-colors">Disciplines</a>
            <a href="#" className="hover:text-terracotta transition-colors">Experience</a>
            <a href="#" className="hover:text-terracotta transition-colors">Projects</a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-medium uppercase tracking-widest mb-6 text-muted-green">Resources</h4>
          <div className="flex flex-col space-y-3 text-sm opacity-80">
            <a href="#" className="hover:text-terracotta transition-colors">Research</a>
            <a href="#" className="hover:text-terracotta transition-colors">Library</a>
            <a href="#" className="hover:text-terracotta transition-colors">Student Stories</a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-medium uppercase tracking-widest mb-6 text-muted-green">Social</h4>
          <div className="flex flex-col space-y-3 text-sm opacity-80">
            <a href="#" className="hover:text-terracotta transition-colors">Instagram</a>
            <a href="#" className="hover:text-terracotta transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-terracotta transition-colors">YouTube</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-paper text-xs opacity-60">
        <p>© 2026 Educational Initiative.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-deep-ink">Privacy</a>
          <a href="#" className="hover:text-deep-ink">Terms</a>
          <a href="#" className="hover:text-deep-ink">Contact</a>
        </div>
      </div>
    </footer>
  );
}
