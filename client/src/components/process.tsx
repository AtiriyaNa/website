import { Database, BarChart3, Presentation, Globe } from "lucide-react";
import { useEffect, useRef } from "react";
import { scroll, animate } from "motion";

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current || !cardsRef.current) return;

    // Parallax effect on title section
    const titleAnimation = animate(
      titleRef.current,
      { transform: ["translateY(0px)", "translateY(-40px)"] },
      { ease: "linear" }
    );

    // Parallax effect on service cards - different speed
    const cardsAnimation = animate(
      cardsRef.current,
      { transform: ["translateY(0px)", "translateY(-25px)"] },
      { ease: "linear" }
    );

    // Track services section scroll progress
    const cancelTitle = scroll(titleAnimation, {
      target: sectionRef.current,
      offset: ["start end", "end start"]
    });

    const cancelCards = scroll(cardsAnimation, {
      target: sectionRef.current,
      offset: ["start end", "end start"]
    });

    return () => {
      cancelTitle();
      cancelCards();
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
    <section ref={sectionRef} id="services" className="min-h-screen py-16 md:py-20 lg:h-screen relative border-t border-border">
      <div className="flex items-center justify-center h-full">
        <div className="w-full max-w-7xl px-4 md:px-6">
          <div ref={titleRef} className="text-center mb-12 md:mb-16 lg:mb-20 fade-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Services</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Too busy to wrangle this? Hand it to an expert and get it off your plate.
            </p>
          </div>
          
          {/* Mobile: Vertical stack, Desktop: Horizontal */}
          <div ref={cardsRef} className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-8 lg:gap-12">
            {services.map((service, index) => (
              <div 
                key={service.title} 
                className="process-card w-full max-w-sm md:w-64 lg:w-72 text-center flex-shrink-0 px-4 md:px-0"
                data-index={index}
              >
                <div className="mb-6 md:mb-8">
                  <div className="w-16 h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 bg-accent/10 border-2 border-accent/20 rounded-full mx-auto mb-4 md:mb-6 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-200 group active:scale-95 touch-manipulation">
                    <service.icon className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 text-accent group-hover:text-white transition-colors duration-200" strokeWidth={1.5} />
                  </div>
                </div>
                
                <h3 className="text-2xl md:text-2xl lg:text-3xl font-bold mb-4 md:mb-6 tracking-tight">{service.title}</h3>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
