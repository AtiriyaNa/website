import { useEffect } from "react";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

export function useGSAP() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setupAnimations = () => {
      if (!window.gsap || !window.ScrollTrigger) {
        // Wait for GSAP to load
        setTimeout(setupAnimations, 100);
        return;
      }

      window.gsap.registerPlugin(window.ScrollTrigger);

      if (prefersReducedMotion) {
        // For reduced motion users, skip animations
        window.gsap.set('.fade-up, .fade-in', { opacity: 1, transform: 'none' });
        return;
      }

      // Animate elements on scroll
      const fadeUpElements = document.querySelectorAll('.fade-up');
      fadeUpElements.forEach((element) => {
        window.gsap.fromTo(element, 
          { opacity: 0, y: 24 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Hero headline font weight animation
      const headline = document.getElementById('hero-headline');
      if (headline) {
        window.gsap.to(headline, {
          fontWeight: 700,
          duration: 1.2,
          ease: "power2.out"
        });
      }

      // Services carousel scroll animation
      const servicesSection = document.getElementById('services');
      const serviceCards = document.querySelectorAll('.service-card');
      
      if (servicesSection && serviceCards.length > 0) {
        // Set initial positions and states
        serviceCards.forEach((card, index) => {
          const offset = (index - 1) * 350; // Center the middle card
          window.gsap.set(card, {
            x: offset,
            scale: index === 1 ? 1 : 0.8,
            opacity: index === 1 ? 1 : 0.6,
            zIndex: index === 1 ? 10 : 1
          });
        });

        // Create carousel scroll trigger
        window.gsap.to(serviceCards, {
          x: (index) => {
            // Calculate positions for each scroll stage
            return `+=${-350 * 2}`; // Move all cards left by 2 positions
          },
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: servicesSection,
            start: "top center",
            end: "bottom center",
            scrub: 1,
            onUpdate: (self) => {
              const progress = self.progress;
              
              serviceCards.forEach((card, index) => {
                // Calculate which card should be highlighted based on scroll progress
                const activeIndex = Math.round(progress * 2); // 0, 1, or 2
                const isActive = index === activeIndex;
                
                window.gsap.to(card, {
                  scale: isActive ? 1 : 0.8,
                  opacity: isActive ? 1 : 0.6,
                  zIndex: isActive ? 10 : 1,
                  duration: 0.3,
                  ease: "power2.out"
                });
              });
            }
          }
        });
      }
    };

    setupAnimations();

    // Cleanup function
    return () => {
      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
      }
    };
  }, []);
}
