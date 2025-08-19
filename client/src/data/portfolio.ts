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
    id: "report-1", 
    category: "reports", 
    cover: "report-1_page-0007.jpg",
    images: [
      "report-1_page-0007.jpg",
      "report-1_page-0008.jpg",
      "report-1_page-0010.jpg",
      "report-1_page-0011.jpg",
      "report-1_page-0014.jpg",
      "report-1_page-0016.jpg"
    ] 
  },
  { 
    id: "report-2", 
    category: "reports", 
    cover: "report-2_page-0006.jpg",
    images: [
      "report-2_page-0006.jpg",
      "report-2_page-0007.jpg",
      "report-2_page-0010.jpg",
      "report-2_page-0013.jpg",
      "report-2_page-0016.jpg",
      "report-2_page-0017.jpg",
      "report-2_page-0023.jpg"
    ] 
  },
  { 
    id: "report-3", 
    category: "reports", 
    cover: "report-3_page-0003.jpg",
    images: [
      "report-3_page-0003.jpg",
      "report-3_page-0004.jpg",
      "report-3_page-0006.jpg",
      "report-3_page-0012.jpg",
      "report-3_page-0018.jpg",
      "report-3_page-0027.jpg",
      "report-3_page-0030.jpg"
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

