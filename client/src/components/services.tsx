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
      title: "Reports & Decks",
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
      title: "Web & Web Apps",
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
    <section id="services" className="py-20 px-6 border-t border-border">
      <div className="max-w-[1040px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 fade-up">Services</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={service.title} className="fade-up">
              <div className="p-8 rounded-lg border border-border">
                <div className="w-12 h-12 bg-accent rounded-lg mb-6 flex items-center justify-center">
                  <service.icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                
                <ul className="text-sm space-y-2">
                  {service.outcomes.map((outcome, idx) => (
                    <li key={idx}>• {outcome}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
