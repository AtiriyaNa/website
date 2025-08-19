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
    <section id="services" className="relative">
      <div className="max-w-[800px] mx-auto px-6">
        <div className="h-screen flex items-center justify-center">
          <h2 className="text-4xl md:text-6xl font-bold text-center fade-up">Services</h2>
        </div>
        
        {services.map((service, index) => (
          <div 
            key={service.title} 
            className="min-h-screen flex items-center justify-center py-20"
            data-service={index}
          >
            <div className="text-center max-w-2xl service-card" data-index={index}>
              <div className="mb-8">
                <service.icon className="w-16 h-16 mx-auto mb-6 text-accent" strokeWidth={1} />
              </div>
              
              <h3 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">{service.title}</h3>
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed">{service.description}</p>
              
              <div className="space-y-4 text-lg">
                {service.outcomes.map((outcome, idx) => (
                  <div key={idx} className="opacity-70 service-outcome" data-outcome={idx}>
                    {outcome}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
