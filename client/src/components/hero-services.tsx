import { useEffect, useRef, useState } from "react";
import { Database, BarChart3, Presentation, Globe } from "lucide-react";

export default function HeroServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const activeServiceRef = useRef(0);
  const [showBlur, setShowBlur] = useState(false);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Listen for booking highlight trigger
    const handleShowArrow = () => {
      setShowBlur(true);
      // Hide blur after 7 seconds
      setTimeout(() => {
        setShowBlur(false);
      }, 7000);
    };

    window.addEventListener('showBookingArrow', handleShowArrow);
    
    if (!sectionRef.current) {
      return () => {
        window.removeEventListener('showBookingArrow', handleShowArrow);
      };
    }

    let canScroll = true;

    // Touch handling for mobile
    let touchStartY = 0;
    let touchStartTime = 0;
    
    const handleTouchStart = (e: TouchEvent) => {
      if (window.innerWidth < 768) return; // Skip on mobile
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
    };
    
    const handleTouchEnd = (e: TouchEvent) => {
      if (window.innerWidth < 768) return; // Skip on mobile
      const touchEndY = e.changedTouches[0].clientY;
      const touchEndTime = Date.now();
      const touchDuration = touchEndTime - touchStartTime;
      const touchDistance = touchStartY - touchEndY;
      
      // Only handle swipes that are fast enough and long enough
      if (touchDuration < 500 && Math.abs(touchDistance) > 50) {
        const section = sectionRef.current;
        if (!section) return;
        
        const rect = section.getBoundingClientRect();
        const inView = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
        
        if (inView && canScroll) {
          canScroll = false;
          
          if (touchDistance > 0) {
            // Swiping up (scroll down)
            if (activeServiceRef.current < 3) {
              activeServiceRef.current += 1;
              setActiveService(activeServiceRef.current);
            } else {
              const portfolioSection = document.getElementById('portfolio');
              if (portfolioSection) {
                portfolioSection.scrollIntoView({ behavior: 'smooth' });
              }
            }
          } else {
            // Swiping down (scroll up)
            if (activeServiceRef.current > 0) {
              activeServiceRef.current -= 1;
              setActiveService(activeServiceRef.current);
            } else {
              window.scrollBy(0, -500);
            }
          }
          
          
          setTimeout(() => {
            canScroll = true;
          }, 400);
        }
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return; // Skip on mobile
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const inView = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
      
      if (inView) {
        e.preventDefault();
        
        if (!canScroll) return;
        canScroll = false;
        
        if (e.deltaY > 0) {
          // Scrolling down
          if (activeServiceRef.current < 3) {
            activeServiceRef.current += 1;
            setActiveService(activeServiceRef.current);
          } else {
            // Snap to portfolio section
            const portfolioSection = document.getElementById('portfolio');
            if (portfolioSection) {
              portfolioSection.scrollIntoView({ behavior: 'smooth' });
            }
          }
        } else {
          // Scrolling up
          if (activeServiceRef.current > 0) {
            activeServiceRef.current -= 1;
            setActiveService(activeServiceRef.current);
          } else {
            // Exit and continue scroll
            window.scrollBy(0, -500);
          }
        }
        
        setTimeout(() => {
          canScroll = true;
        }, 400);
      }
    };

    document.addEventListener('wheel', handleWheel, { passive: false });
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('showBookingArrow', handleShowArrow);
      window.removeEventListener('resize', checkMobile);
      document.removeEventListener('wheel', handleWheel);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  const services = [
    {
      icon: Database,
      title: "Data Management & Insights",
      description: "Clean, structure, and automate your spreadsheets so insights come easy."
    },
    {
      icon: BarChart3,
      title: "Research & Reporting", 
      description: "Specialized research support and bespoke reporting."
    },
    {
      icon: Presentation,
      title: "Presentations & Pitch Decks",
      description: "On-brand stories and investor-ready decks that persuade."
    },
    {
      icon: Globe,
      title: "Custom Websites & Apps",
      description: "Lean, brand-aligned sites and internal tools built to ship quickly."
    }
  ];

  return (
    <>
      {/* Light blur overlay */}
      {showBlur && (
        <div className="fixed inset-0 z-40 pointer-events-none transition-all duration-500">
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>
        </div>
      )}
      <section ref={sectionRef} id="hero-services" className="min-h-screen flex items-center justify-center px-4 sm:px-6 border-t border-border pt-20 pb-8 sm:py-0">
      <div className="max-w-[1100px] mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center min-h-full">
          
          {/* Left Column - Hero Content */}
          <div ref={leftColRef} className="space-y-6 sm:space-y-8 pr-0 md:pr-6">
            <div className="space-y-4">
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                From chaos to on-brand—<span style={{color: '#76dd85'}} className="font-semibold">fast.</span>
              </h1>
              <div className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-600 tracking-wide">
                Crisp decks • Clean data • Clear sites
              </div>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground font-medium">
                Trusted by founders, investors, and the C-suite.
              </p>
            </div>
            
            <div className={`flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-6 transition-all duration-500 relative ${
              showBlur ? 'z-50' : ''
            }`}>
              {/* Glowing container background */}
              {showBlur && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-green-400/20 to-green-500/20 rounded-2xl blur-sm animate-pulse -m-4 p-4"></div>
              )}
              
              {/* Pulsing border ring */}
              {showBlur && (
                <div className="absolute inset-0 border-2 border-green-400 rounded-2xl animate-pulse shadow-lg shadow-green-400/50 -m-4"></div>
              )}
              
              <div className="w-full sm:w-auto flex flex-row items-center gap-4 sm:gap-6 relative z-10">
                <a
                  href="https://calendly.com/atiriyana/30min"
                  className={`btn-primary inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base focus-ring transition-all duration-500 w-full sm:w-auto ${
                    showBlur ? 'scale-110 shadow-xl' : ''
                  }`}
                  id="booking-button"
                >
                  Book a 20-min intro
                </a>
                
                <span className={`text-muted-foreground hidden sm:block self-center transition-all duration-500 ${
                  showBlur ? 'scale-110' : ''
                }`}>|</span>
                
                <a 
                  href="mailto:atiriyana@gmail.com" 
                  className={`btn-primary inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base focus-ring transition-all duration-500 w-full sm:w-auto ${
                    showBlur ? 'scale-110 shadow-xl' : ''
                  }`}
                >
                  atiriyana@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Divider */}
          <div className="md:hidden w-full flex justify-center my-8">
            <div className="h-0.5 bg-gray-300 w-full max-w-xs"></div>
          </div>

          {/* Right Column - Services */}
          <div ref={rightColRef} className="space-y-4 sm:space-y-6 pl-0 md:pl-6 mt-8 md:mt-0">
            {services.map((service, index) => {
              const isActive = isMobile ? true : activeService === index;
              return (
                <div 
                  key={service.title} 
                  className="flex items-start gap-4 sm:gap-6 group transition-all duration-700 ease-out rounded-xl p-4 -m-4 scale-105 opacity-100 bg-white/5 backdrop-blur-sm pl-[25px] pr-[25px]"
                  data-index={index}
                >
                  <div className="flex-shrink-0">
                    <div className={`w-12 sm:w-14 h-12 sm:h-14 rounded-full flex items-center justify-center transition-all duration-700 ease-out ${
                      isActive 
                        ? 'bg-accent border-2 border-accent scale-110' 
                        : 'bg-accent/10 border-2 border-accent/20 hover:bg-accent hover:border-accent'
                    }`}>
                      <service.icon 
                        className={`w-6 sm:w-7 h-6 sm:h-7 transition-all duration-700 ease-out ${
                          isActive 
                            ? 'text-black' 
                            : 'text-accent group-hover:text-black'
                        }`} 
                        strokeWidth={1.5} 
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold mb-2 sm:mb-3 tracking-tight transition-all duration-700 ease-out sm:text-2xl lg:text-3xl text-[19px]">
                      {service.title}
                    </h3>
                    <p className={`leading-relaxed transition-all duration-700 ease-out ${
                      isActive ? 'text-gray-700 text-sm sm:text-base' : 'text-muted-foreground text-xs sm:text-sm'
                    }`}>
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}