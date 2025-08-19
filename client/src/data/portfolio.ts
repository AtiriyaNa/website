export type Category = "reports" | "presentations" | "applications";

export type Project = {
  id: string;
  category: Category;
  cover: string;               // portrait cover image (2:3 or 3:4)
  images: string[];            // additional portrait images for viewer
};

import report1Page7 from '@assets/report-1_page-0007_1755619529862.jpg';
import report1Page8 from '@assets/report-1_page-0008_1755619529867.jpg';
import report1Page10 from '@assets/report-1_page-0010_1755619529867.jpg';
import report1Page11 from '@assets/report-1_page-0011_1755619529867.jpg';
import report1Page14 from '@assets/report-1_page-0014_1755619529869.jpg';
import report1Page16 from '@assets/report-1_page-0016_1755619529870.jpg';
import report2Page6 from '@assets/report-2_page-0006_1755619529870.jpg';
import report2Page7 from '@assets/report-2_page-0007_1755619529871.jpg';
import report2Page10 from '@assets/report-2_page-0010_1755619529871.jpg';
import report2Page13 from '@assets/report-2_page-0013_1755619529871.jpg';
import report2Page16 from '@assets/report-2_page-0016_1755619529872.jpg';
import report2Page17 from '@assets/report-2_page-0017_1755619529872.jpg';
import report2Page23 from '@assets/report-2_page-0023_1755619529872.jpg';
import report3Page3 from '@assets/report-3_page-0003_1755619529873.jpg';
import report3Page4 from '@assets/report-3_page-0004_1755619529873.jpg';
import report3Page6 from '@assets/report-3_page-0006_1755619529873.jpg';
import report3Page12 from '@assets/report-3_page-0012_1755619529873.jpg';
import report3Page18 from '@assets/report-3_page-0018_1755619529874.jpg';
import report3Page27 from '@assets/report-3_page-0027_1755619529874.jpg';
import report3Page30 from '@assets/report-3_page-0030_1755619529874.jpg';

// Presentation imports
import ddPage2 from '@assets/DD Fashion Show_page-0002_1755621139337.jpg';
import ddPage4 from '@assets/DD Fashion Show_page-0004_1755621139339.jpg';
import ddPage5 from '@assets/DD Fashion Show_page-0005_1755621139339.jpg';
import ddPage14 from '@assets/DD Fashion Show_page-0014_1755621139339.jpg';
import sPage2 from '@assets/S_page-0002_1755621139340.jpg';
import sPage3 from '@assets/S_page-0003_1755621139340.jpg';
import sPage9 from '@assets/S_page-0009_1755621139341.jpg';
import sPage10 from '@assets/S_page-0010_1755621139341.jpg';
import sPage12 from '@assets/S_page-0012_1755621139341.jpg';
import sPage13 from '@assets/S_page-0013_1755621139341.jpg';

export const DATA: Project[] = [
  // Reports
  { 
    id: "report-1", 
    category: "reports", 
    cover: report1Page7,
    images: [
      report1Page7,
      report1Page8,
      report1Page10,
      report1Page11
    ] 
  },
  { 
    id: "report-2", 
    category: "reports", 
    cover: report1Page14,
    images: [
      report1Page14,
      report1Page16,
      report2Page6,
      report2Page7
    ] 
  },
  { 
    id: "report-3", 
    category: "reports", 
    cover: report2Page10,
    images: [
      report2Page10,
      report2Page13,
      report2Page16,
      report2Page17
    ] 
  },
  { 
    id: "report-4", 
    category: "reports", 
    cover: report2Page23,
    images: [
      report2Page23,
      report3Page3,
      report3Page4,
      report3Page6
    ] 
  },
  { 
    id: "report-5", 
    category: "reports", 
    cover: report3Page12,
    images: [
      report3Page12,
      report3Page18,
      report3Page27,
      report3Page30
    ] 
  },

  // Presentations
  { 
    id: "design-democracy", 
    category: "presentations", 
    cover: ddPage2,
    images: [
      ddPage2,
      ddPage4
    ] 
  },
  { 
    id: "design-highlights", 
    category: "presentations", 
    cover: ddPage5,
    images: [
      ddPage5,
      ddPage14
    ] 
  },
  { 
    id: "sportainment-overview", 
    category: "presentations", 
    cover: sPage2,
    images: [
      sPage2,
      sPage3
    ] 
  },
  { 
    id: "sports-investment", 
    category: "presentations", 
    cover: sPage9,
    images: [
      sPage9,
      sPage10
    ] 
  },
  { 
    id: "league-analysis", 
    category: "presentations", 
    cover: sPage12,
    images: [
      sPage12,
      sPage13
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

