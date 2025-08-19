import { BarChart3, FileText, Settings } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: BarChart3,
      title: "Data",
      description: "From messy spreadsheets to clean analysis and clear decisions.",
      outcomes: [
        "Data cleaning and validation",
        "Quick analyses and insights", 
        "Interactive dashboards",
        "Explanatory charts and visualizations"
      ]
    },
    {
      icon: FileText,
      title: "Presentation",
      description: "Board-ready presentations and pitch decks that tell a clear story.",
      outcomes: [
        "Narrative structure and flow",
        "Executive summary design",
        "Data storytelling", 
        "Brand-aligned visuals"
      ]
    },
    {
      icon: Settings,
      title: "Application",
      description: "Small, fast marketing sites and MVPs from idea to shipped product.",
      outcomes: [
        "Marketing sites and landing pages",
        "MVP prototypes",
        "Performance optimization",
        "Mobile-first responsive design"
      ]
    }
  ];

  return (
    <section id="services" className="h-screen relative overflow-hidden">
      <div className="flex items-center justify-center h-full">
        <div className="w-full max-w-7xl px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 fade-up">Services</h2>
          
          <div className="flex items-center justify-center gap-12">
            {services.map((service, index) => (
              <div 
                key={service.title} 
                className="service-card w-80 text-center flex-shrink-0"
                data-index={index}
              >
                <div className="mb-8">
                  <service.icon className="w-16 h-16 mx-auto text-accent" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-4xl font-bold mb-6 tracking-tight">{service.title}</h3>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">{service.description}</p>
                
                <div className="space-y-3 text-lg">
                  {service.outcomes.map((outcome, idx) => (
                    <div key={idx} className="service-outcome opacity-80">
                      {outcome}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
