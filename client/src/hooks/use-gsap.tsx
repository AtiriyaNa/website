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

      // Services scroll animations
      const serviceCards = document.querySelectorAll('.service-card');
      serviceCards.forEach((card, index) => {
        const serviceTitle = card.querySelector('h3');
        const serviceDescription = card.querySelector('p');
        const serviceIcon = card.querySelector('svg');
        const serviceOutcomes = card.querySelectorAll('.service-outcome');

        // Set initial states
        window.gsap.set([serviceTitle, serviceDescription, serviceIcon], { 
          opacity: 0, 
          y: 50 
        });
        window.gsap.set(serviceOutcomes, { 
          opacity: 0, 
          y: 30 
        });

        // Create timeline for each service
        const tl = window.gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        });

        // Animate in sequence
        tl.to(serviceIcon, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out"
        })
        .to(serviceTitle, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.3")
        .to(serviceDescription, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out"
        }, "-=0.4")
        .to(serviceOutcomes, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out"
        }, "-=0.2");
      });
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
