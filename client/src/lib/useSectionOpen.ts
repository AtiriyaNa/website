import { useEffect, useState } from 'react';

/**
 * Hook that maps section visibility to openness value (0.15 → 0.8)
 * based on how much of the section is in viewport
 */
export function useSectionOpen(sectionRef: React.RefObject<HTMLElement>) {
  const [open, setOpen] = useState(0.15);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setOpen(0.2);
      return;
    }

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how much of the section is visible
      const sectionTop = Math.max(0, -rect.top);
      const sectionBottom = Math.min(rect.height, windowHeight - rect.top);
      const visibleHeight = Math.max(0, sectionBottom - sectionTop);
      const visibilityRatio = visibleHeight / rect.height;
      
      // Map visibility ratio to openness (0.15 → 0.8)
      const openness = 0.15 + (visibilityRatio * 0.65);
      setOpen(Math.min(0.8, Math.max(0.15, openness)));
    };

    handleScroll(); // Initial calculation
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionRef]);

  return open;
}