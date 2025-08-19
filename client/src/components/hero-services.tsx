import { useEffect, useRef, useState } from "react";
import { scroll, animate } from "motion";
import { Database, BarChart3, Presentation, Globe } from "lucide-react";

export default function HeroServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);
  const [isThrottled, setIsThrottled] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !leftColRef.current || !rightColRef.current) return;

    const handleWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section || isThrottled) return;

      const rect = section.getBoundingClientRect();
      const isInView = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;

      if (isInView) {
        e.preventDefault();
        
        // Throttle scroll events for smooth transitions
        setIsThrottled(true);
        setTimeout(() => setIsThrottled(false), 800); // 800ms per service
        
        if (e.deltaY > 0) {
          // Scrolling down
          setActiveService(prev => {
            if (prev < 3) {
              return prev + 1;
            } else {
              // Finished all services, continue scrolling
              setTimeout(() => window.scrollBy(0, 300), 100);
              return prev;
            }
          });
        } else {
          // Scrolling up  
          setActiveService(prev => {
            if (prev > 0) {
              return prev - 1;
            } else {
              // Back to first service, continue scrolling
              setTimeout(() => window.scrollBy(0, -300), 100);
              return prev;
            }
          });
        }
      }
    };

    // Parallax effect on left column (hero content)
    const leftAnimation = animate(
      leftColRef.current,
      { transform: ["translateY(0px)", "translateY(-40px)"] },
      { ease: "linear" }
    );

    // Parallax effect on right column (services) - different speed
    const rightAnimation = animate(
      rightColRef.current,
      { transform: ["translateY(0px)", "translateY(-25px)"] },
      { ease: "linear" }
    );

    // Track section scroll progress
    const cancelLeft = scroll(leftAnimation, {
      target: sectionRef.current,
      offset: ["start end", "end start"]
    });

    const cancelRight = scroll(rightAnimation, {
      target: sectionRef.current,
      offset: ["start end", "end start"]
    });

    // Add wheel event listener for scroll jacking
    document.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      cancelLeft();
      cancelRight();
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
    <section ref={sectionRef} id="hero-services" className="min-h-screen py-20 md:py-24 px-6 border-t border-border">
      <div className="max-w-[1200px] mx-auto h-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 w-full items-center">
          
          {/* Left Column - Hero Content */}
          <div ref={leftColRef} className="space-y-10 pr-0 lg:pr-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              I help small teams turn messy data, deck ideas, and web concepts into{" "}
              <span style={{color: '#76dd85'}} className="font-semibold">crisp deliverables</span>—fast and on brand.
            </h1>
            
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <a 
                href="#contact" 
                className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
              >
                Book a 20-min intro
              </a>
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
          <div ref={rightColRef} className="space-y-10 pl-0 lg:pl-8">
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