export type Category = "reports" | "presentations" | "applications";

export type HighlightSlide = {
  src: string;
  alt: string;
  caption?: string;
};

export type HighlightSet = {
  id: string;
  category: Category;
  cover: string;
  slides: HighlightSlide[];
  title?: string; // keep internally but don't render
};

export const PORTFOLIO_DATA: HighlightSet[] = [
  // Reports
  {
    id: "saudi-sports-report",
    category: "reports",
    cover: "/images/reports/saudi-sports-report/saudi-sports-report-cover.jpg",
    title: "Saudi Arabia Sports Business Report 2025",
    slides: [
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-cover.jpg", alt: "Saudi Arabia Sports Report Cover" },
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-page-1.jpg", alt: "Executive Summary" },
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-page-2.jpg", alt: "Market Analysis" },
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-page-3.jpg", alt: "Investment Trends" },
    ]
  },
  {
    id: "global-sports-report",
    category: "reports", 
    cover: "/images/reports/global-sports-report/global-sports-report-cover.jpg",
    title: "Global Sports Business Report 2025",
    slides: [
      { src: "/images/reports/global-sports-report/global-sports-report-cover.jpg", alt: "Global Sports Report Cover" },
      { src: "/images/reports/global-sports-report/global-sports-report-page-1.jpg", alt: "Global Overview" },
      { src: "/images/reports/global-sports-report/global-sports-report-page-2.jpg", alt: "Regional Analysis" },
      { src: "/images/reports/global-sports-report/global-sports-report-page-3.jpg", alt: "Future Projections" },
    ]
  },
  {
    id: "india-sports-report",
    category: "reports",
    cover: "/images/reports/india-sports-report/india-sports-report-cover.jpg", 
    title: "India SportsTech Report 2025",
    slides: [
      { src: "/images/reports/india-sports-report/india-sports-report-cover.jpg", alt: "India SportsTech Report Cover" },
      { src: "/images/reports/india-sports-report/india-sports-report-page-1.jpg", alt: "Market Landscape" },
      { src: "/images/reports/india-sports-report/india-sports-report-page-2.jpg", alt: "Technology Adoption" },
      { src: "/images/reports/india-sports-report/india-sports-report-page-3.jpg", alt: "Growth Opportunities" },
    ]
  },

  // Presentations (placeholder data - you can replace with real presentations)
  {
    id: "deck-template-1",
    category: "presentations",
    cover: "/images/reports/saudi-sports-report/saudi-sports-report-cover.jpg", // placeholder
    title: "Sports Investment Pitch Deck",
    slides: [
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-cover.jpg", alt: "Pitch Deck Cover", caption: "Investment opportunity overview" },
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-page-1.jpg", alt: "Market Opportunity" },
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-page-2.jpg", alt: "Business Model" },
    ]
  },
  {
    id: "deck-template-2", 
    category: "presentations",
    cover: "/images/reports/global-sports-report/global-sports-report-cover.jpg", // placeholder
    title: "Brand Partnership Presentation",
    slides: [
      { src: "/images/reports/global-sports-report/global-sports-report-cover.jpg", alt: "Brand Partnership Cover" },
      { src: "/images/reports/global-sports-report/global-sports-report-page-1.jpg", alt: "Partnership Strategy" },
      { src: "/images/reports/global-sports-report/global-sports-report-page-2.jpg", alt: "ROI Projections" },
    ]
  },

  // Applications (placeholder data - you can replace with real applications)
  {
    id: "web-app-1",
    category: "applications",
    cover: "/images/reports/india-sports-report/india-sports-report-cover.jpg", // placeholder
    title: "Sports Analytics Dashboard", 
    slides: [
      { src: "/images/reports/india-sports-report/india-sports-report-cover.jpg", alt: "Dashboard Overview" },
      { src: "/images/reports/india-sports-report/india-sports-report-page-1.jpg", alt: "Analytics Interface" },
      { src: "/images/reports/india-sports-report/india-sports-report-page-2.jpg", alt: "Reporting Features" },
    ]
  },
  {
    id: "web-app-2",
    category: "applications",
    cover: "/images/reports/saudi-sports-report/saudi-sports-report-page-1.jpg", // placeholder
    title: "Sports Data Visualization Tool",
    slides: [
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-page-1.jpg", alt: "Data Viz Tool" },
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-page-2.jpg", alt: "Interactive Charts" },
      { src: "/images/reports/saudi-sports-report/saudi-sports-report-page-3.jpg", alt: "Export Features" },
    ]
  }
];