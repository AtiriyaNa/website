import { useEffect, useRef, useState } from "react";
import { scroll, animate } from "motion";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    // PARALLAX SCROLL EFFECTS DISABLED FOR DEBUGGING
    console.log('Hero parallax effects disabled for scroll debugging');
    
    // Listen for booking arrow trigger
    const handleShowArrow = () => {
      setShowArrow(true);
      // Hide arrow after 10 seconds
      setTimeout(() => {
        setShowArrow(false);
      }, 10000);
    };

    window.addEventListener('showBookingArrow', handleShowArrow);
    
    return () => {
      window.removeEventListener('showBookingArrow', handleShowArrow);
    };
  }, []);

  return (
    <section ref={heroRef} id="hero" className="pt-24 pb-20 px-6">
      <div className="max-w-[1040px] mx-auto">
        <div className="max-w-4xl">
          <h1 
            ref={headlineRef}
            id="hero-headline"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 fade-up leading-tight tracking-tight"
          >
            I help small teams turn messy data, deck ideas, and web concepts into <span style={{color: '#76dd85'}} className="font-semibold">crisp deliverables</span>—fast and on brand.
          </h1>
          
          <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center gap-4 fade-up relative">
            <div className="relative">
              <a 
                href="#contact" 
                className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
                id="booking-button"
              >
                Book a 20-min intro
              </a>
              
              {/* Pointing Arrow */}
              {showArrow && (
                <div 
                  className={`absolute -top-16 -right-8 pointer-events-none transition-all duration-500 ${
                    showArrow ? 'animate-bounce opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    animation: showArrow ? 'bounceIn 0.6s ease-out, bounce 2s infinite 0.6s' : 'bounceOut 0.4s ease-in forwards'
                  }}
                >
                  <div className="relative">
                    {/* Arrow pointing down-left */}
                    <svg 
                      width="60" 
                      height="60" 
                      viewBox="0 0 60 60" 
                      className="text-green-400"
                      style={{ color: '#76dd85' }}
                    >
                      <path 
                        d="M20 15 L35 35 L15 35 Z" 
                        fill="currentColor"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <line 
                        x1="27" 
                        y1="20" 
                        x2="27" 
                        y2="35" 
                        stroke="currentColor" 
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-medium text-gray-700 whitespace-nowrap">
                      Click here!
                    </div>
                  </div>
                </div>
              )}
            </div>
            <span className="text-muted-foreground hidden sm:block">|</span>
            <a 
              href="mailto:atiriyana@gmail.com" 
              className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
            >
              atiriyana@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
