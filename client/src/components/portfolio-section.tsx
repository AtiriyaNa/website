import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  problem: string[];
  approach: string[];
  outcome: string[];
  keyMetric: string;
  images: Array<{
    src: string;
    alt: string;
    span?: string;
  }>;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "acme-dashboard",
    title: "ACME Dashboard",
    description: "Transformed scattered KPIs into a unified executive dashboard, reducing reporting time by 75%",
    problem: [
      "KPIs scattered across 12 different spreadsheets",
      "Manual reporting taking 8+ hours weekly", 
      "Inconsistent metrics definitions",
      "No real-time visibility for executives"
    ],
    approach: [
      "Audited and standardized all metrics",
      "Built automated data pipeline",
      "Designed executive-focused dashboard",
      "Created mobile-responsive views"
    ],
    outcome: [
      "75% reduction in reporting time",
      "Real-time KPI monitoring",
      "Standardized metrics across teams", 
      "Mobile access for executives"
    ],
    keyMetric: "75%",
    images: [
      {
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Professional dashboard interface"
      },
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600", 
        alt: "Analytics dashboard with charts"
      },
      {
        src: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "KPI metrics dashboard",
        span: "md:col-span-2"
      }
    ]
  },
  {
    id: "board-pitch-refresh", 
    title: "Board Pitch Refresh",
    description: "Restructured Series A pitch deck, resulting in successful $2.5M funding round",
    problem: [
      "45-slide deck with unclear narrative",
      "Key metrics buried in appendix",
      "Inconsistent visual hierarchy",
      "Previous pitch rounds unsuccessful"
    ],
    approach: [
      "Condensed to focused 18-slide story",
      "Elevated key traction metrics", 
      "Created compelling problem narrative",
      "Designed consistent visual system"
    ],
    outcome: [
      "$2.5M Series A funding secured",
      "3 competing term sheets",
      "18-slide focused narrative",
      "Reusable template for future rounds"
    ],
    keyMetric: "$2.5M",
    images: [
      {
        src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Business presentation slides"
      },
      {
        src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Financial pitch presentation"
      },
      {
        src: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Modern presentation design",
        span: "md:col-span-2"
      }
    ]
  },
  {
    id: "startup-microsite",
    title: "Startup Launch Microsite", 
    description: "Built high-converting landing page that generated 500+ qualified leads in first month",
    problem: [
      "No web presence for product launch",
      "Tight 3-week deadline",
      "Need for lead capture and analytics",
      "Mobile-first audience"
    ],
    approach: [
      "Rapid prototyping and user testing",
      "Performance-first development",
      "Integrated analytics and A/B testing", 
      "Responsive design with mobile priority"
    ],
    outcome: [
      "500+ qualified leads in month 1",
      "12% conversion rate",
      "1.2s load time",
      "95+ Lighthouse performance score"
    ],
    keyMetric: "500+",
    images: [
      {
        src: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Modern web application interface"
      },
      {
        src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Responsive web design mockup"
      },
      {
        src: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Startup landing page design", 
        span: "md:col-span-2"
      }
    ]
  },
  {
    id: "ecommerce-analytics",
    title: "E-commerce Analytics Platform",
    description: "Custom analytics solution that increased conversion insights and boosted sales by 23%",
    problem: [
      "Generic analytics missing key insights",
      "Cart abandonment reasons unclear",
      "Product performance not granular",
      "Marketing attribution incomplete"
    ],
    approach: [
      "Custom tracking implementation", 
      "Funnel analysis and heat mapping",
      "Attribution modeling",
      "Real-time alerting system"
    ],
    outcome: [
      "23% increase in conversion rate",
      "31% reduction in cart abandonment",
      "Improved marketing ROI",
      "Data-driven product decisions"
    ],
    keyMetric: "23%",
    images: [
      {
        src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "E-commerce analytics dashboard"
      },
      {
        src: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Sales performance analytics"
      }
    ]
  },
  {
    id: "saas-demo",
    title: "SaaS Product Demo Site",
    description: "Interactive demo environment that increased trial signups by 67%",
    problem: [
      "Complex product hard to explain",
      "Low trial conversion rates", 
      "Sales demo bottleneck",
      "Feature discovery issues"
    ],
    approach: [
      "Interactive guided tours",
      "Progressive feature disclosure",
      "Real-time collaboration demos",
      "Personalized experience paths"
    ],
    outcome: [
      "67% increase in trial signups",
      "45% reduction in sales calls",
      "Higher feature adoption",
      "Self-service product education"
    ],
    keyMetric: "67%",
    images: [
      {
        src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "SaaS application interface",
        span: "md:col-span-2"
      }
    ]
  },
  {
    id: "financial-reports",
    title: "Financial Reporting Suite", 
    description: "Automated monthly reports that saved 20+ hours of manual work per month",
    problem: [
      "Manual report generation",
      "Inconsistent formatting",
      "Error-prone calculations",
      "Late monthly board reports"
    ],
    approach: [
      "Automated data connections",
      "Template standardization",
      "Quality assurance checks",
      "Scheduled report generation"
    ],
    outcome: [
      "20+ hours saved monthly",
      "99% accuracy improvement",
      "On-time board reporting", 
      "Standardized financial metrics"
    ],
    keyMetric: "20+",
    images: [
      {
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Financial dashboard with analytics"
      },
      {
        src: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        alt: "Financial reports and documents"
      }
    ]
  }
];

export default function PortfolioSection() {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  useEffect(() => {
    // Handle deep linking
    const handleDeepLink = () => {
      const hash = window.location.hash.substring(1);
      if (hash && portfolioItems.some(item => item.id === hash)) {
        setExpandedItem(hash);
        setTimeout(() => {
          const element = document.querySelector(`[data-item-id="${hash}"]`);
          if (element) {
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            
            if (!prefersReducedMotion && window.gsap) {
              window.gsap.to(window, {
                scrollTo: { y: element, offsetY: 100 },
                duration: 0.8,
                ease: "power2.out"
              });
            } else {
              element.scrollIntoView({ block: 'center' });
            }
          }
        }, 100);
      }
    };

    handleDeepLink();
    window.addEventListener('popstate', handleDeepLink);
    
    return () => window.removeEventListener('popstate', handleDeepLink);
  }, []);

  const toggleItem = (itemId: string) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (expandedItem === itemId) {
      setExpandedItem(null);
      if (window.location.hash === `#${itemId}`) {
        history.replaceState(null, '', window.location.pathname);
      }
    } else {
      setExpandedItem(itemId);
      history.replaceState(null, '', `#${itemId}`);
      
      // Smooth scroll to item
      setTimeout(() => {
        const element = document.querySelector(`[data-item-id="${itemId}"]`);
        if (element && !prefersReducedMotion && window.gsap) {
          window.gsap.to(window, {
            scrollTo: { y: element, offsetY: 100 },
            duration: 0.6,
            ease: "power2.out"
          });
        }
      }, 100);
    }
  };

  return (
    <section id="portfolio" className="py-20 px-6 border-t border-border">
      <div className="max-w-[1040px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 fade-up">Portfolio</h2>
        
        <div className="space-y-0">
          {portfolioItems.map((item) => (
            <article key={item.id} className="portfolio-item" data-item-id={item.id}>
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full text-left py-6 focus-ring"
                aria-expanded={expandedItem === item.id}
                aria-controls={`${item.id}-content`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                  <ChevronDown 
                    className={`w-5 h-5 transform transition-transform duration-200 ${
                      expandedItem === item.id ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>
              
              {expandedItem === item.id && (
                <div
                  id={`${item.id}-content`}
                  className="portfolio-content"
                  role="region"
                  aria-labelledby={item.id}
                >
                  <div className="portfolio-expanded p-8 mb-6">
                    <div className="grid lg:grid-cols-3 gap-8">
                      <div className="lg:col-span-1">
                        <h4 className="font-bold mb-4">Problem</h4>
                        <ul className="text-sm space-y-2 mb-6">
                          {item.problem.map((point, idx) => (
                            <li key={idx}>• {point}</li>
                          ))}
                        </ul>
                        
                        <h4 className="font-bold mb-4">Approach</h4>
                        <ul className="text-sm space-y-2 mb-6">
                          {item.approach.map((point, idx) => (
                            <li key={idx}>• {point}</li>
                          ))}
                        </ul>
                        
                        <h4 className="font-bold mb-4">Outcome</h4>
                        <ul className="text-sm space-y-2">
                          {item.outcome.map((point, idx) => (
                            <li key={idx}>
                              • {point.includes(item.keyMetric) ? (
                                <>
                                  <span className="font-tabular font-bold">{item.keyMetric}</span>
                                  {point.replace(item.keyMetric, '')}
                                </>
                              ) : point}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="lg:col-span-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {item.images.map((image, idx) => (
                            <img
                              key={idx}
                              src={image.src}
                              alt={image.alt}
                              className={`rounded-lg shadow-sm w-full h-auto ${image.span || ''}`}
                              loading="lazy"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
