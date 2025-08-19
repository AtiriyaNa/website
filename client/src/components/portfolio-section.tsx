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
    id: "acme-dashboard-report",
    title: "ACME Dashboard Analytics Report",
    type: 'pdf',
    thumbnail: {
      type: 'preview',
      src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Dashboard analytics report preview"
    },
    content: {
      src: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
      description: "Executive dashboard analytics that reduced reporting time by 75%"
    },
    position: { x: 20, y: 30 },
    pages: [
      {
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Dashboard overview cover page",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Analytics metrics and KPIs",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Performance recommendations",
        width: 1600,
        height: 1200
      }
    ],
    tags: ["Analytics", "Dashboard", "Reporting"]
  },
  {
    id: "board-pitch-deck",
    title: "Series A Pitch Deck",
    type: 'pdf',
    thumbnail: {
      type: 'custom',
      src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Pitch deck thumbnail"
    },
    content: {
      src: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
      description: "Series A pitch deck that secured $2.5M funding"
    },
    position: { x: 250, y: 80 },
    pages: [
      {
        src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Pitch deck cover slide",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Market opportunity and traction",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Financial projections",
        width: 1600,
        height: 1200
      }
    ],
    tags: ["Pitch Deck", "Fundraising", "Strategy"]
  },
  {
    id: "startup-microsite",
    title: "Startup Launch Site",
    type: 'web',
    thumbnail: {
      type: 'preview',
      src: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Startup microsite preview"
    },
    content: {
      src: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      url: "https://example.com",
      description: "High-converting landing page that generated 500+ leads"
    },
    position: { x: 150, y: 200 }
  },
  {
    id: "financial-analysis",
    title: "Financial Analysis Dashboard",
    type: 'image',
    thumbnail: {
      type: 'preview',
      src: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Financial analysis preview"
    },
    content: {
      src: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      description: "Automated financial reporting that saved 20+ hours monthly"
    },
    position: { x: 350, y: 150 }
  },
  {
    id: "marketing-report",
    title: "Marketing Performance Report",
    type: 'pdf',
    thumbnail: {
      type: 'custom',
      src: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Marketing report cover"
    },
    content: {
      src: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
      description: "Comprehensive marketing analysis with conversion insights"
    },
    position: { x: 50, y: 300 },
    pages: [
      {
        src: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Marketing report executive summary",
        width: 1600,
        height: 1200
      },
      {
        src: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=1200",
        alt: "Campaign performance metrics",
        width: 1600,
        height: 1200
      }
    ],
    tags: ["Marketing", "Analytics", "Performance"]
  },
  {
    id: "saas-demo-site",
    title: "SaaS Product Demo",
    type: 'web',
    thumbnail: {
      type: 'preview',
      src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "SaaS demo interface"
    },
    content: {
      src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      url: "https://example.com/demo",
      description: "Interactive demo that increased trial signups by 67%"
    },
    position: { x: 300, y: 250 }
  },
  {
    id: "data-visualization",
    title: "Data Visualization Suite",
    type: 'image',
    thumbnail: {
      type: 'custom',
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=140",
      alt: "Data visualization thumbnail"
    },
    content: {
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      description: "E-commerce analytics platform with 23% conversion improvement"
    },
    position: { x: 180, y: 350 }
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
