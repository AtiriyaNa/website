import { useState, useRef } from "react";
import { Database, BarChart3, Presentation, Globe, FileText, Image as ImageIcon } from "lucide-react";

interface PortfolioPage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  placeholder?: string;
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
    url?: string;
    description: string;
  };
  position: {
    x: number;
    y: number;
  };
  pages?: PortfolioPage[];
  tags?: string[];
}

interface PortfolioGridProps {
  items: PortfolioItem[];
  draggedItem: PortfolioItem | null;
  isDragging: boolean;
  isMobile: boolean;
  onDragStart: (e: React.DragEvent, item: PortfolioItem) => void;
  onDragEnd: () => void;
  onThumbnailClick: (item: PortfolioItem) => void;
  onItemMove?: (itemId: string, newPosition: { x: number; y: number }) => void;
}

export default function PortfolioGrid({
  items,
  draggedItem,
  isDragging,
  isMobile,
  onDragStart,
  onDragEnd,
  onThumbnailClick,
  onItemMove
}: PortfolioGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'pdf': return FileText;
      case 'image': return ImageIcon;
      case 'web': return Globe;
      default: return FileText;
    }
  };

  return (
    <div className="relative bg-white/10 rounded-xl p-6 overflow-hidden">
      <div ref={gridRef} className="absolute inset-0 p-6">
        {items.map((item) => {
          const Icon = getContentTypeIcon(item.type);
          
          return (
            <div
              key={item.id}
              draggable={!isMobile}
              onDragStart={(e) => onDragStart(e, item)}
              onDragEnd={onDragEnd}
              onClick={() => onThumbnailClick(item)}
              className={`absolute cursor-pointer group transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-lg ${
                isMobile ? 'hover:scale-105 active:scale-95' : ''
              } ${
                draggedItem?.id === item.id ? 'opacity-50 scale-90' : 'hover:scale-110'
              }`}
              style={{
                left: `${item.position.x}px`,
                top: `${item.position.y}px`,
                width: '140px',
                height: '100px'
              }}
              tabIndex={0}
              role="button"
              aria-label={`${isMobile ? 'View' : 'Drag to preview'} ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onThumbnailClick(item);
                }
              }}
            >
              <div className="relative w-full h-full rounded-lg overflow-hidden bg-white shadow-lg group-hover:shadow-xl transition-all duration-200">
                <img
                  src={item.thumbnail.src}
                  alt={item.thumbnail.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                
                {/* Type indicator */}
                <div className="absolute top-2 right-2 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center">
                  <Icon className="w-3 h-3 text-white" />
                </div>
                
                {/* Page count indicator for PDFs */}
                {item.type === 'pdf' && item.pages && item.pages.length > 1 && (
                  <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 rounded-full">
                    <span className="text-white text-xs font-medium">
                      {item.pages.length} pages
                    </span>
                  </div>
                )}
                
                {/* Title overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                  <p className="text-white text-xs font-medium truncate">
                    {item.title}
                  </p>
                </div>

                {/* Hover state enhancement */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-200 rounded-lg" />
                
                {/* Focus indicator */}
                <div className="absolute inset-0 rounded-lg ring-0 group-focus:ring-2 group-focus:ring-white/50 pointer-events-none" />
              </div>

              {/* Drag feedback for desktop */}
              {!isMobile && (
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-white/30 transition-all duration-200 pointer-events-none" />
              )}
            </div>
          );
        })}
      </div>
      
      {/* Grid instructions */}
      <div className="absolute bottom-4 right-4 text-white/70 text-xs bg-black/30 px-3 py-2 rounded-lg backdrop-blur-sm">
        {isMobile ? 'Tap to preview' : 'Drag to preview'}
      </div>
    </div>
  );
}