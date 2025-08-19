import { useEffect, useRef } from "react";
import { scroll, animate } from "motion";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // PARALLAX SCROLL EFFECTS DISABLED FOR DEBUGGING
    console.log('Hero parallax effects disabled for scroll debugging');
    
    // No scroll effects applied
    return () => {
      // No cleanup needed
    };
  }, []);

  return (
    <section ref={heroRef} id="hero" className="pt-20 sm:pt-24 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-[1040px] mx-auto">
        <div className="max-w-4xl">
          <h1 
            ref={headlineRef}
            id="hero-headline"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 fade-up leading-tight tracking-tight"
          >
            I help small teams turn messy data, deck ideas, and web concepts into crisp deliverables — <span style={{color: '#76dd85'}} className="font-semibold">fast.</span>
          </h1>
          
          <div ref={buttonsRef} className="flex flex-col items-center gap-4 fade-up relative">
            <div className="relative">
              <a 
                href="#contact" 
                className="btn-primary inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base focus-ring w-full sm:w-auto"
              >
                Book a 20-min intro
              </a>
            </div>
            <span className="text-muted-foreground hidden sm:block">|</span>
            <a 
              href="mailto:atiriyana@gmail.com" 
              className="btn-primary inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base focus-ring w-full sm:w-auto"
            >
              atiriyana@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
