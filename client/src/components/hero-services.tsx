import { useEffect, useRef, useState } from "react";
import { scroll, animate } from "motion";
import { Database, BarChart3, Presentation, Globe } from "lucide-react";

export default function HeroServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !leftColRef.current || !rightColRef.current) return;

    let isLocked = false;
    let scrollCount = 0;

    const handleWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const isInView = rect.top <= 200 && rect.bottom >= window.innerHeight - 200;

      if (isInView) {
        e.preventDefault();
        
        if (e.deltaY > 0) {
          // Scrolling down
          if (scrollCount < 3) {
            scrollCount++;
            setActiveService(scrollCount);
          } else {
            // Finished all services, continue scrolling
            isLocked = false;
            section.style.position = 'relative';
            window.scrollBy(0, 200);
          }
        } else {
          // Scrolling up  
          if (scrollCount > 0) {
            scrollCount--;
            setActiveService(scrollCount);
          } else {
            // Back to first service, continue scrolling
            isLocked = false;
            section.style.position = 'relative';
            window.scrollBy(0, -200);
          }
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
    <section ref={sectionRef} id="hero-services" className="min-h-screen py-16 md:py-20 px-6 border-t border-border">
      <div className="max-w-[1040px] mx-auto h-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 w-full items-center">
          
          {/* Left Column - Hero Content */}
          <div ref={leftColRef} className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              I help small teams turn messy data, deck ideas, and web concepts into{" "}
              <span style={{color: '#76dd85'}} className="font-semibold">crisp deliverables</span>—fast and on brand.
            </h1>
            
            <div className="flex flex-col sm:flex-row items-start gap-4">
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
          <div ref={rightColRef} className="space-y-8">
            {services.map((service, index) => {
              const isActive = activeService === index;
              return (
                <div 
                  key={service.title} 
                  className={`flex items-start gap-4 group transition-all duration-500 ${
                    isActive ? 'scale-105' : 'scale-100 opacity-60'
                  }`}
                  data-index={index}
                >
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isActive 
                        ? 'bg-accent border-2 border-accent' 
                        : 'bg-accent/10 border-2 border-accent/20 hover:bg-accent hover:border-accent'
                    }`}>
                      <service.icon 
                        className={`w-6 h-6 transition-colors duration-500 ${
                          isActive 
                            ? 'text-white' 
                            : 'text-accent group-hover:text-white'
                        }`} 
                        strokeWidth={1.5} 
                      />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-bold mb-2 tracking-tight transition-all duration-500 ${
                      isActive ? 'text-2xl' : 'text-xl'
                    }`}>
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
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