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

      // Services scroll-jacking carousel
      const servicesSection = document.getElementById('services');
      const serviceCards = document.querySelectorAll('.service-card');
      
      if (servicesSection && serviceCards.length > 0) {
        // Set initial states - first card highlighted
        serviceCards.forEach((card, index) => {
          window.gsap.set(card, {
            scale: 1.0, // No scaling at all
            opacity: index === 0 ? 1 : 0.3,
            transformOrigin: "center center"
          });
        });

        // Create scroll-jacking animation with pin
        window.gsap.timeline({
          scrollTrigger: {
            trigger: servicesSection,
            start: "top top",
            end: "+=300%", // 3x the viewport height for 3 stages
            pin: true, // Freeze the section
            scrub: 1,
            onUpdate: (self) => {
              const progress = self.progress;
              
              // Determine which card should be highlighted based on progress
              // 0-0.33: card 0, 0.33-0.66: card 1, 0.66-1: card 2
              let activeIndex = 0;
              if (progress > 0.66) {
                activeIndex = 2;
              } else if (progress > 0.33) {
                activeIndex = 1;
              }
              
              // Update each card's appearance
              serviceCards.forEach((card, index) => {
                const isActive = index === activeIndex;
                
                window.gsap.to(card, {
                  scale: 1.0, // No scaling at all
                  opacity: isActive ? 1 : 0.3,
                  duration: 0.5,
                  ease: "power2.out"
                });
              });
            }
          }
        });
      }

      // Process scroll-jacking carousel
      const processSection = document.getElementById('process');
      const processCards = document.querySelectorAll('.process-card');
      
      if (processSection && processCards.length > 0) {
        // Set initial states - first card highlighted
        processCards.forEach((card, index) => {
          window.gsap.set(card, {
            scale: 1.0, // No scaling at all
            opacity: index === 0 ? 1 : 0.3,
            transformOrigin: "center center"
          });
        });

        // Create scroll-jacking animation with pin
        window.gsap.timeline({
          scrollTrigger: {
            trigger: processSection,
            start: "top top",
            end: "+=400%", // 4x the viewport height for 4 stages
            pin: true, // Freeze the section
            scrub: 1,
            onUpdate: (self) => {
              const progress = self.progress;
              
              // Determine which card should be highlighted based on progress
              // 0-0.25: card 0, 0.25-0.5: card 1, 0.5-0.75: card 2, 0.75-1: card 3
              let activeIndex = 0;
              if (progress > 0.75) {
                activeIndex = 3;
              } else if (progress > 0.5) {
                activeIndex = 2;
              } else if (progress > 0.25) {
                activeIndex = 1;
              }
              
              // Update each card's appearance
              processCards.forEach((card, index) => {
                const isActive = index === activeIndex;
                
                window.gsap.to(card, {
                  scale: 1.0, // No scaling at all
                  opacity: isActive ? 1 : 0.3,
                  duration: 0.5,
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
