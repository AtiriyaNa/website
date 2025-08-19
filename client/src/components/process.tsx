import { Search, Edit, RotateCcw, Check } from "lucide-react";

export default function Services() {
  const steps = [
    {
      icon: Search,
      title: "Discover",
      description: "Understand your goals, constraints, and current state through focused conversations."
    },
    {
      icon: Edit,
      title: "Draft", 
      description: "Create initial concepts and prototypes that address your core requirements."
    },
    {
      icon: RotateCcw,
      title: "Iterate",
      description: "Refine and improve based on your feedback until we hit the mark."
    },
    {
      icon: Check,
      title: "Deliver",
      description: "Hand over polished deliverables that are ready to use and add immediate value."
    }
  ];

  return (
    <section id="services" className="min-h-screen py-16 md:py-20 lg:h-screen relative border-t border-border">
      <div className="flex items-center justify-center h-full">
        <div className="w-full max-w-7xl px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 md:mb-16 lg:mb-20 fade-up">Services</h2>
          
          {/* Mobile: Vertical stack, Desktop: Horizontal */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div 
                key={step.title} 
                className="process-card w-full max-w-sm md:w-64 lg:w-72 text-center flex-shrink-0 px-4 md:px-0"
                data-index={index}
              >
                <div className="mb-6 md:mb-8">
                  <div className="w-16 h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 bg-accent/10 border-2 border-accent/20 rounded-full mx-auto mb-4 md:mb-6 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-200 group active:scale-95 touch-manipulation">
                    <step.icon className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 text-accent group-hover:text-white transition-colors duration-200" strokeWidth={1.5} />
                  </div>
                </div>
                
                <h3 className="text-2xl md:text-2xl lg:text-3xl font-bold mb-4 md:mb-6 tracking-tight">{step.title}</h3>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
