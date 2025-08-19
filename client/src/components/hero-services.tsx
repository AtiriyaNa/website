import { useEffect, useRef, useState } from "react";
import { Database, BarChart3, Presentation, Globe } from "lucide-react";
import Lottie from "lottie-react";
import arrowAnimationUrl from "@assets/43hTf9EROm_1755611865232.lottie?url";

export default function HeroServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);
  const activeServiceRef = useRef(0);
  const [showArrow, setShowArrow] = useState(false);
  const [arrowAnimation, setArrowAnimation] = useState(null);

  useEffect(() => {
    // Load Lottie animation
    fetch(arrowAnimationUrl)
      .then(response => response.json())
      .then(data => setArrowAnimation(data))
      .catch(error => console.error('Error loading animation:', error));
  }, []);

  useEffect(() => {
    // Listen for booking arrow trigger
    const handleShowArrow = () => {
      setShowArrow(true);
      // Hide arrow after 10 seconds
      setTimeout(() => {
        setShowArrow(false);
      }, 10000);
    };

    window.addEventListener('showBookingArrow', handleShowArrow);
    
    if (!sectionRef.current) {
      return () => {
        window.removeEventListener('showBookingArrow', handleShowArrow);
      };
    }

    let canScroll = true;

    const handleWheel = (e: WheelEvent) => {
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

    return () => {
      window.removeEventListener('showBookingArrow', handleShowArrow);
      document.removeEventListener('wheel', handleWheel);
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
      title: "Reporting & Dashboards", 
      description: "Recurring reports and live dashboards that make metrics obvious."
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
    <section ref={sectionRef} id="hero-services" className="h-screen flex items-center justify-center px-6 border-t border-border">
      <div className="max-w-[1100px] mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center h-full">
          
          {/* Left Column - Hero Content */}
          <div ref={leftColRef} className="space-y-8 pr-0 md:pr-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              I help small teams turn messy data, deck ideas, and web concepts into{" "}
              <span style={{color: '#76dd85'}} className="font-semibold">crisp deliverables</span>—fast and on brand.
            </h1>
            
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="relative">
                <a 
                  href="#contact" 
                  className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
                  id="booking-button"
                >
                  Book a 20-min intro
                </a>
                
                {/* Pointing Lottie Arrow */}
                {showArrow && arrowAnimation && (
                  <div 
                    className={`absolute -top-20 -right-12 pointer-events-none transition-all duration-500 ${
                      showArrow ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                    }`}
                    style={{
                      animation: showArrow ? 'bounceIn 0.6s ease-out' : 'bounceOut 0.4s ease-in forwards'
                    }}
                  >
                    <div className="relative">
                      <Lottie 
                        animationData={arrowAnimation}
                        loop={true}
                        style={{ width: 100, height: 100 }}
                        className="filter drop-shadow-lg"
                      />
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-sm font-bold text-white bg-green-500 px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
                        Click here!
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <span className="text-muted-foreground hidden sm:block self-center">|</span>
              <a 
                href="mailto:atiriyana@gmail.com" 
                className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
              >
                atiriyana@gmail.com
              </a>
            </div>
          </div>

          {/* Right Column - Services */}
          <div ref={rightColRef} className="space-y-6 pl-0 md:pl-6">
            {services.map((service, index) => {
              const isActive = activeService === index;
              return (
                <div 
                  key={service.title} 
                  className={`flex items-start gap-6 group transition-all duration-700 ease-out ${
                    isActive ? 'scale-105 opacity-100' : 'scale-100 opacity-60'
                  }`}
                  data-index={index}
                >
                  <div className="flex-shrink-0">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-700 ease-out ${
                      isActive 
                        ? 'bg-accent border-2 border-accent scale-110' 
                        : 'bg-accent/10 border-2 border-accent/20 hover:bg-accent hover:border-accent'
                    }`}>
                      <service.icon 
                        className={`w-7 h-7 transition-all duration-700 ease-out ${
                          isActive 
                            ? 'text-white' 
                            : 'text-accent group-hover:text-white'
                        }`} 
                        strokeWidth={1.5} 
                      />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-bold mb-3 tracking-tight transition-all duration-700 ease-out ${
                      isActive ? 'text-2xl lg:text-3xl' : 'text-xl'
                    }`}>
                      {service.title}
                    </h3>
                    <p className={`leading-relaxed transition-all duration-700 ease-out ${
                      isActive ? 'text-gray-700 text-base' : 'text-muted-foreground text-sm'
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
  );
}