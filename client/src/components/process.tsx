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
    <section id="services" className="h-screen relative overflow-hidden border-t border-border">
      <div className="flex items-center justify-center h-full">
        <div className="w-full max-w-7xl px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 fade-up">Services</h2>
          
          <div className="flex items-center justify-center gap-12">
            {steps.map((step, index) => (
              <div 
                key={step.title} 
                className="process-card w-72 text-center flex-shrink-0"
                data-index={index}
              >
                <div className="mb-8">
                  <div className="w-20 h-20 bg-accent/10 border-2 border-accent/20 rounded-full mx-auto mb-6 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-200 group">
                    <step.icon className="w-10 h-10 text-accent group-hover:text-white transition-colors duration-200" strokeWidth={1.5} />
                  </div>
                </div>
                
                <h3 className="text-3xl font-bold mb-6 tracking-tight">{step.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
