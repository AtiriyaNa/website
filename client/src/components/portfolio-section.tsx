import { useState, useEffect, useRef } from "react";
import { scroll, animate } from "motion";
import PortfolioPreview from "./PortfolioPreview";
import PortfolioGrid from "./PortfolioGrid";

interface PortfolioPage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  placeholder?: string; // base64 tiny blur
}

interface PortfolioItem {
  id: string;
  title: string;
  type: 'pdf' | 'image' | 'web';
  thumbnail: {
    type: 'preview' | 'custom';
    src: string;
    alt: string;
  };
  content: {
    src: string;
    url?: string; // For web apps
    description: string;
  };
  position: {
    x: number;
    y: number;
  };
  pages?: PortfolioPage[]; // For PDFs and multi-image items
  tags?: string[]; // For metadata display
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "saudi-arabia-sports-report",
    title: "Saudi Arabia Sports Business & Tech Report",
    type: 'pdf',
    thumbnail: {
      type: 'custom',
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Saudi Arabia sports landscape"
    },
    content: {
      src: "/attached_assets/report-1_1755599430631.pdf",
      description: "Comprehensive analysis of Saudi Arabia's $8.4B sports market and Vision 2030 transformation"
    },
    position: { x: 20, y: 30 },
    pages: [
      {
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Saudi Arabia sports ecosystem overview",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Vision 2030 and sports market growth",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Investment overview and key metrics",
        width: 1600,
        height: 1200
      }
    ],
    tags: ["Sports Business", "Saudi Arabia", "Market Analysis"]
  },
  {
    id: "global-sportstech-report",
    title: "Global SportsTech Ecosystem Report 2025",
    type: 'pdf',
    thumbnail: {
      type: 'custom',
      src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Global sports technology ecosystem"
    },
    content: {
      src: "/attached_assets/report-2_1755599430639.pdf",
      description: "8th edition covering $58B global SportsTech investment trends and emerging opportunities"
    },
    position: { x: 280, y: 60 },
    pages: [
      {
        src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Global SportsTech ecosystem overview",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Investment trends and funding analysis",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Emerging leagues and tech-enabled venues",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "APAC market growth and opportunities",
        width: 1600,
        height: 1200
      }
    ],
    tags: ["SportsTech", "Global Market", "Investment Trends"]
  },
  {
    id: "india-sports-report",
    title: "India Sports Business & Tech Report 2025",
    type: 'pdf',
    thumbnail: {
      type: 'custom',
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140&sat=-100&hue=30",
      alt: "India sports market analysis"
    },
    content: {
      src: "/attached_assets/report-3_1755599430639.pdf",
      description: "Deep dive into India's emergence as the world's 2nd largest SportsTech market by investment"
    },
    position: { x: 80, y: 280 },
    pages: [
      {
        src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200&sat=-100&hue=30",
        alt: "India sports business ecosystem",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200&sat=-100&hue=30",
        alt: "SportsTech investment breakdown",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200&sat=-100&hue=30",
        alt: "Market opportunities and key takeaways",
        width: 1600,
        height: 1200
      }
    ],
    tags: ["India Market", "SportsTech", "Investment Analysis"]
  },
  {
    id: "fintech-dashboard",
    title: "FinTech Analytics Dashboard",
    type: 'image',
    thumbnail: {
      type: 'preview',
      src: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Financial analytics dashboard"
    },
    content: {
      src: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      description: "Real-time financial analytics platform with automated reporting and insights"
    },
    position: { x: 320, y: 190 },
    tags: ["Dashboard", "Analytics", "FinTech"]
  },
  {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    type: 'web',
    thumbnail: {
      type: 'preview',
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "E-commerce platform interface"
    },
    content: {
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      url: "https://example.com/demo",
      description: "Custom e-commerce solution with advanced analytics and conversion optimization"
    },
    position: { x: 150, y: 340 },
    tags: ["E-commerce", "Web App", "Conversion"]
  },
  {
    id: "data-viz-suite",
    title: "Data Visualization Suite",
    type: 'image',
    thumbnail: {
      type: 'custom',
      src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Data visualization interface"
    },
    content: {
      src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      description: "Interactive data visualization tools for business intelligence and reporting"
    },
    position: { x: 200, y: 150 },
    tags: ["Data Viz", "Business Intelligence", "Analytics"]
  }
];

export default function PortfolioSection() {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [items, setItems] = useState(portfolioItems);
  const selectedItem = activeItemId ? items.find(item => item.id === activeItemId) || null : null;
  const [isDragging, setIsDragging] = useState(false);
  const [draggedItem, setDraggedItem] = useState<PortfolioItem | null>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    let canScroll = true;

    const handleWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const inView = rect.top <= 0 && rect.bottom >= window.innerHeight;
      
      if (inView) {
        e.preventDefault();
        
        if (!canScroll) return;
        canScroll = false;
        
        // Allow exit after a slight delay to pin the section
        setTimeout(() => {
          if (e.deltaY > 0) {
            // Scrolling down - exit to footer
            window.scrollBy(0, window.innerHeight);
          } else {
            // Scrolling up - exit to hero
            window.scrollBy(0, -window.innerHeight);
          }
        }, 1000);
        
        setTimeout(() => {
          canScroll = true;
        }, 1000);
      }
    };

    document.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      document.removeEventListener('wheel', handleWheel);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current || !gridRef.current) return;

    // Parallax effect on portfolio title - moves up faster
    const titleAnimation = animate(
      titleRef.current,
      { transform: ["translateY(0px)", "translateY(-60px)"] },
      { ease: "linear" }
    );

    // Parallax effect on grid - subtle upward movement
    const gridAnimation = animate(
      gridRef.current,
      { transform: ["translateY(0px)", "translateY(-20px)"] },
      { ease: "linear" }
    );

    // Create scroll animations
    const cancelTitle = scroll(titleAnimation, {
      target: sectionRef.current,
      offset: ["start end", "end start"]
    });

    const cancelGrid = scroll(gridAnimation, {
      target: sectionRef.current,
      offset: ["start end", "end start"]
    });

    return () => {
      cancelTitle();
      cancelGrid();
    };
  }, []);

  const handleDragStart = (e: React.DragEvent, item: PortfolioItem) => {
    if (isMobile) return;
    setDraggedItem(item);
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', item.id);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedItem) {
      setActiveItemId(draggedItem.id);
      setCurrentPageIndex(0);
      // Add smooth transition
      setTimeout(() => {
        setIsDragging(false);
        setDraggedItem(null);
      }, 100);
    } else {
      setIsDragging(false);
      setDraggedItem(null);
    }
  };

  const handleThumbnailClick = (item: PortfolioItem) => {
    setActiveItemId(item.id);
    setCurrentPageIndex(0);
    
    // Add snap animation for better UX
    if (!prefersReducedMotion) {
      // Could add snap animation here
    }
  };

  const handlePageChange = (index: number) => {
    setCurrentPageIndex(index);
  };

  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleThumbnailMove = (itemId: string, newPosition: { x: number; y: number }) => {
    setItems(items.map(item => 
      item.id === itemId ? { ...item, position: newPosition } : item
    ));
  };



  return (
    <section ref={sectionRef} id="portfolio" className="min-h-screen pt-24 relative" style={{ backgroundColor: '#76dd85' }}>
      <div className="max-w-[1200px] mx-auto p-6">
        <div className="mb-8">
          <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold text-white mb-4">Portfolio</h1>
        </div>

        <div ref={gridRef} className="grid lg:grid-cols-2 gap-8 h-[70vh]">
          {/* Preview Area */}
          {/* Preview Area */}
          <div
            ref={dropZoneRef}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <PortfolioPreview
              selectedItem={selectedItem}
              currentPageIndex={currentPageIndex}
              onPageChange={handlePageChange}
              isDropping={isDragging}
            />
          </div>

          {/* Thumbnails Grid */}
          <PortfolioGrid
            items={items}
            draggedItem={draggedItem}
            isDragging={isDragging}
            isMobile={isMobile}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onThumbnailClick={handleThumbnailClick}
            onItemMove={handleThumbnailMove}
          />
        </div>
        
        {isMobile && (
          <div className="mt-6 text-center">
            <p className="text-white/70 text-sm">Tap any thumbnail to preview it</p>
          </div>
        )}
      </div>
    </section>
  );
}
