export type Category = "reports" | "presentations" | "applications";

export type Project = {
  id: string;
  category: Category;
  cover: string;               // portrait cover image (2:3 or 3:4)
  images: string[];            // additional portrait images for viewer
};

export const DATA: Project[] = [
  // Reports
  { 
    id: "dealflow", 
    category: "reports", 
    cover: "/portfolio-images/reports/dealflow-cover.jpg",
    images: [
      "/portfolio-images/reports/dealflow-1.jpg",
      "/portfolio-images/reports/dealflow-2.jpg",
      "/portfolio-images/reports/dealflow-3.jpg"
    ] 
  },
  { 
    id: "marketmap", 
    category: "reports", 
    cover: "/portfolio-images/reports/marketmap-cover.jpg",
    images: [
      "/portfolio-images/reports/marketmap-1.jpg",
      "/portfolio-images/reports/marketmap-2.jpg",
      "/portfolio-images/reports/marketmap-3.jpg"
    ] 
  },
  { 
    id: "analytics", 
    category: "reports", 
    cover: "/portfolio-images/reports/analytics-cover.jpg",
    images: [
      "/portfolio-images/reports/analytics-1.jpg",
      "/portfolio-images/reports/analytics-2.jpg"
    ] 
  },
  { 
    id: "financial", 
    category: "reports", 
    cover: "/portfolio-images/reports/financial-cover.jpg",
    images: [
      "/portfolio-images/reports/financial-1.jpg",
      "/portfolio-images/reports/financial-2.jpg"
    ] 
  },
  { 
    id: "dashboard", 
    category: "reports", 
    cover: "/portfolio-images/reports/dashboard-cover.jpg",
    images: [
      "/portfolio-images/reports/dashboard-1.jpg",
      "/portfolio-images/reports/dashboard-2.jpg"
    ] 
  },

  // Presentations
  { 
    id: "pitchdecka", 
    category: "presentations", 
    cover: "/portfolio-images/presentations/pitchdecka-cover.jpg",
    images: [
      "/portfolio-images/presentations/pitchdecka-1.jpg",
      "/portfolio-images/presentations/pitchdecka-2.jpg",
      "/portfolio-images/presentations/pitchdecka-3.jpg"
    ] 
  },
  { 
    id: "brandguidea", 
    category: "presentations", 
    cover: "/portfolio-images/presentations/brandguidea-cover.jpg",
    images: [
      "/portfolio-images/presentations/brandguidea-1.jpg",
      "/portfolio-images/presentations/brandguidea-2.jpg",
      "/portfolio-images/presentations/brandguidea-3.jpg"
    ] 
  },
  { 
    id: "salesdecka", 
    category: "presentations", 
    cover: "/portfolio-images/presentations/salesdecka-cover.jpg",
    images: [
      "/portfolio-images/presentations/salesdecka-1.jpg",
      "/portfolio-images/presentations/salesdecka-2.jpg"
    ] 
  },
  { 
    id: "keynote", 
    category: "presentations", 
    cover: "/portfolio-images/presentations/keynote-cover.jpg",
    images: [
      "/portfolio-images/presentations/keynote-1.jpg",
      "/portfolio-images/presentations/keynote-2.jpg"
    ] 
  },
  { 
    id: "investor", 
    category: "presentations", 
    cover: "/portfolio-images/presentations/investor-cover.jpg",
    images: [
      "/portfolio-images/presentations/investor-1.jpg",
      "/portfolio-images/presentations/investor-2.jpg"
    ] 
  },

  // Applications  
  { 
    id: "webapp", 
    category: "applications", 
    cover: "/portfolio-images/applications/webapp-cover.jpg",
    images: [
      "/portfolio-images/applications/webapp-1.jpg",
      "/portfolio-images/applications/webapp-2.jpg",
      "/portfolio-images/applications/webapp-3.jpg"
    ] 
  },
  { 
    id: "saasapp", 
    category: "applications", 
    cover: "/portfolio-images/applications/saasapp-cover.jpg",
    images: [
      "/portfolio-images/applications/saasapp-1.jpg",
      "/portfolio-images/applications/saasapp-2.jpg",
      "/portfolio-images/applications/saasapp-3.jpg"
    ] 
  },
  { 
    id: "mobile", 
    category: "applications", 
    cover: "/portfolio-images/applications/mobile-cover.jpg",
    images: [
      "/portfolio-images/applications/mobile-1.jpg",
      "/portfolio-images/applications/mobile-2.jpg"
    ] 
  },
  { 
    id: "platform", 
    category: "applications", 
    cover: "/portfolio-images/applications/platform-cover.jpg",
    images: [
      "/portfolio-images/applications/platform-1.jpg",
      "/portfolio-images/applications/platform-2.jpg"
    ] 
  },
  { 
    id: "dashboard-app", 
    category: "applications", 
    cover: "/portfolio-images/applications/dashboard-app-cover.jpg",
    images: [
      "/portfolio-images/applications/dashboard-app-1.jpg",
      "/portfolio-images/applications/dashboard-app-2.jpg"
    ] 
  }
];

export const CATEGORIES: Category[] = ["reports", "presentations", "applications"];

export const getCategoryProjects = (category: Category): Project[] => {
  return DATA.filter(project => project.category === category);
};

