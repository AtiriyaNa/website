import { useState, useEffect, useRef } from "react";
import { scroll, animate } from "motion";
import { ExternalLink, FileText, Image as ImageIcon, Globe } from "lucide-react";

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
    position: { x: 20, y: 30 }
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
    position: { x: 250, y: 80 }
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
    position: { x: 50, y: 300 }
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
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [items, setItems] = useState(portfolioItems);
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
      setSelectedItem(draggedItem);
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
    if (isMobile) {
      setSelectedItem(item);
    }
  };

  const handleThumbnailMove = (itemId: string, newPosition: { x: number; y: number }) => {
    setItems(items.map(item => 
      item.id === itemId ? { ...item, position: newPosition } : item
    ));
  };

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'pdf': return FileText;
      case 'image': return ImageIcon;
      case 'web': return Globe;
      default: return FileText;
    }
  };

  const renderPreview = () => {
    if (!selectedItem) {
      return (
        <div className="h-full flex flex-col items-center justify-center text-center px-8">
          <div className="w-20 h-20 rounded-full bg-white/20 mb-6 flex items-center justify-center">
            <FileText className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-white mb-4">Portfolio Preview</h3>
          <p className="text-white/80 text-lg">
            {isMobile ? 'Tap' : 'Drag'} a portfolio item here to view it
          </p>
        </div>
      );
    }

    const Icon = getContentTypeIcon(selectedItem.type);

    return (
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <Icon className="w-5 h-5 text-white" />
            <h3 className="text-xl font-bold text-white">{selectedItem.title}</h3>
          </div>
          
          {selectedItem.type === 'web' && selectedItem.content.url && (
            <a
              href={selectedItem.content.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Live Site</span>
            </a>
          )}
        </div>

        <div className="flex-1 p-6">
          <p className="text-white/90 mb-6">{selectedItem.content.description}</p>
          
          {selectedItem.type === 'pdf' && (
            <iframe
              src={selectedItem.content.src}
              className="w-full h-96 rounded-lg border border-white/20"
              title={selectedItem.title}
            />
          )}
          
          {selectedItem.type === 'image' && (
            <img
              src={selectedItem.content.src}
              alt={selectedItem.title}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          )}
          
          {selectedItem.type === 'web' && (
            <img
              src={selectedItem.content.src}
              alt={selectedItem.title}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="portfolio" className="min-h-screen pt-24 relative" style={{ backgroundColor: '#76dd85' }}>
      <div className="max-w-[1200px] mx-auto p-6">
        <div className="mb-8">
          <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold text-white mb-4">Portfolio</h1>
        </div>

        <div ref={gridRef} className="grid lg:grid-cols-2 gap-8 h-[70vh]">
          {/* Preview Area */}
          <div
            ref={dropZoneRef}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`bg-black/10 rounded-xl border-2 border-dashed transition-all duration-200 ${
              isDragging 
                ? 'border-white bg-white/10 scale-105' 
                : 'border-white/40'
            }`}
          >
            {renderPreview()}
          </div>

          {/* Thumbnails Grid */}
          <div className="relative bg-white/10 rounded-xl p-6 overflow-hidden">
            <div className="absolute inset-0 p-6">
              {items.map((item) => {
                const Icon = getContentTypeIcon(item.type);
                
                return (
                  <div
                    key={item.id}
                    draggable={!isMobile}
                    onDragStart={(e) => handleDragStart(e, item)}
                    onDragEnd={handleDragEnd}
                    onClick={() => handleThumbnailClick(item)}
                    className={`absolute cursor-pointer group transition-all duration-200 ${
                      isMobile ? 'hover:scale-105' : ''
                    } ${
                      draggedItem?.id === item.id ? 'opacity-50' : 'hover:scale-110'
                    }`}
                    style={{
                      left: `${item.position.x}px`,
                      top: `${item.position.y}px`,
                      width: '140px',
                      height: '100px'
                    }}
                  >
                    <div className="relative w-full h-full rounded-lg overflow-hidden bg-white shadow-lg group-hover:shadow-xl transition-all duration-200">
                      <img
                        src={item.thumbnail.src}
                        alt={item.thumbnail.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      
                      {/* Type indicator */}
                      <div className="absolute top-2 right-2 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center">
                        <Icon className="w-3 h-3 text-white" />
                      </div>
                      
                      {/* Title overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                        <p className="text-white text-xs font-medium truncate">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        {isMobile && (
          <div className="mt-6 text-center">
            <p className="text-white/70 text-sm">Tap any thumbnail to preview it on the left</p>
          </div>
        )}
      </div>
    </section>
  );
}
