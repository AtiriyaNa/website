import { Search, Edit, RotateCcw, Check } from "lucide-react";

export default function Process() {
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
    <section id="process" className="py-20 px-6 border-t border-border">
      <div className="max-w-[1040px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 fade-up">Process</h2>
        
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.title} className="text-center fade-up">
              <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                <step.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
