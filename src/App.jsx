import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollStatement from './components/ScrollStatement';
import Journey from './components/Journey';
import DisciplineGallery from './components/DisciplineGallery';
import CampusSection from './components/CampusSection';
import LearningSpaces from './components/LearningSpaces';
import Statistics from './components/Statistics';
import ProjectShowcase from './components/ProjectShowcase';
import StudentStories from './components/StudentStories';
import FinalStatement from './components/FinalStatement';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-warm-ivory text-deep-ink font-sans">
      <Navbar />
      <Hero />
      <ScrollStatement />
      <Journey />
      <DisciplineGallery />
      <CampusSection />
      <LearningSpaces />
      <Statistics />
      <ProjectShowcase />
      <StudentStories />
      <FinalStatement />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
