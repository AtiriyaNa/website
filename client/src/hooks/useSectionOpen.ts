import { useEffect, useState, RefObject } from 'react';

const useSectionOpen = (sectionRef: RefObject<HTMLElement>): number => {
  const [openness, setOpenness] = useState(0.15);

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setOpenness(0.2);
      return;
    }

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate visibility ratio
      const visibleTop = Math.max(0, -rect.top);
      const visibleBottom = Math.min(rect.height, windowHeight - rect.top);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const visibility = visibleHeight / windowHeight;
      
      // Map visibility (0→1) to openness (0.15→0.8)
      const mappedOpenness = 0.15 + (visibility * 0.65);
      setOpenness(Math.max(0.15, Math.min(0.8, mappedOpenness)));
    };

    handleScroll(); // Initial calculation
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionRef]);

  return openness;
};

export default useSectionOpen;