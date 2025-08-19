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
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full max-w-6xl px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 fade-up">Services</h2>
          
          <div className="relative h-96">
            <div className="carousel-container flex items-center justify-center h-full">
              {services.map((service, index) => (
                <div 
                  key={service.title} 
                  className="service-card absolute w-80 text-center transition-all duration-700 ease-out"
                  data-index={index}
                >
                  <div className="mb-6">
                    <service.icon className="w-12 h-12 mx-auto text-accent" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4 tracking-tight">{service.title}</h3>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2 text-sm opacity-80">
                    {service.outcomes.map((outcome, idx) => (
                      <div key={idx} className="service-outcome">
                        {outcome}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
