import { useEffect } from "react";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

export function useGSAP() {
  useEffect(() => {
    // ALL GSAP AND SCROLL ANIMATIONS DISABLED FOR DEBUGGING
    console.log('GSAP hook disabled for scroll debugging');
    
    // Only set basic styles without any scroll triggers
    const setupBasicStyles = () => {
      if (!window.gsap) {
        setTimeout(setupBasicStyles, 100);
        return;
      }
      
      // Just set basic visibility without scroll triggers
      window.gsap.set('.fade-up, .fade-in', { opacity: 1, transform: 'none' });
      
      // Set all service cards to visible state
      const serviceCards = document.querySelectorAll('.process-card');
      serviceCards.forEach((card, index) => {
        window.gsap.set(card, {
          scale: 1.0,
          opacity: index === 0 ? 1 : 0.3,
          transformOrigin: "center center"
        });
      });
    };
    
    setupBasicStyles();
    
    // No cleanup needed since no scroll triggers are created
    return () => {
      console.log('GSAP cleanup - no scroll triggers to remove');
    };
  }, []);
}
