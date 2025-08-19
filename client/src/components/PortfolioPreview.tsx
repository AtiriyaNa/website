import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, FileText, Image as ImageIcon, Globe, Download } from "lucide-react";
import { animate } from "motion";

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

interface PortfolioPreviewProps {
  selectedItem: PortfolioItem | null;
  currentPageIndex: number;
  onPageChange: (index: number) => void;
  isDropping?: boolean;
}

export default function PortfolioPreview({ 
  selectedItem, 
  currentPageIndex, 
  onPageChange,
  isDropping = false 
}: PortfolioPreviewProps) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!selectedItem || !carouselRef.current) return;

    // Animate carousel to current page
    const carousel = carouselRef.current;
    const slideWidth = carousel.clientWidth;
    const targetX = -currentPageIndex * slideWidth;

    if (prefersReducedMotion) {
      carousel.style.transform = `translateX(${targetX}px)`;
    } else {
      // Use CSS transform directly with Motion
      carousel.style.transform = `translateX(${targetX}px)`;
      carousel.style.transition = 'transform 0.3s ease-out';
    }
  }, [currentPageIndex, selectedItem, prefersReducedMotion]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem?.pages || selectedItem.pages.length <= 1) return;

      if (e.key === 'ArrowLeft' && currentPageIndex > 0) {
        e.preventDefault();
        onPageChange(currentPageIndex - 1);
      } else if (e.key === 'ArrowRight' && currentPageIndex < selectedItem.pages.length - 1) {
        e.preventDefault();
        onPageChange(currentPageIndex + 1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, currentPageIndex, onPageChange]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pdf': return FileText;
      case 'image': return ImageIcon;
      case 'web': return Globe;
      default: return FileText;
    }
  };

  const handleImageLoad = () => {
    setImageLoading(false);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    setImageError(true);
  };

  if (!selectedItem) {
    return (
      <div className={`h-full flex flex-col items-center justify-center text-center px-8 transition-all duration-200 ${
        isDropping ? 'scale-105 bg-white/30' : 'bg-black/10'
      } rounded-xl border-2 border-dashed ${isDropping ? 'border-white' : 'border-white/40'}`}>
        <div className="w-20 h-20 rounded-full bg-white/20 mb-6 flex items-center justify-center">
          <FileText className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-3xl font-bold text-white mb-4">Portfolio Preview</h3>
        <p className="text-white/80 text-lg">
          Drag a portfolio item here to view it
        </p>
      </div>
    );
  }

  const Icon = getTypeIcon(selectedItem.type);
  const hasMultiplePages = selectedItem.pages && selectedItem.pages.length > 1;

  return (
    <div 
      ref={previewRef}
      className="h-full flex flex-col bg-black/10 rounded-xl border-2 border-solid border-white/20 overflow-hidden"
      tabIndex={0}
      role="region"
      aria-label={`Portfolio preview for ${selectedItem.title}`}
    >
      {/* Header with metadata */}
      <div className="flex items-center justify-between p-6 border-b border-white/20 bg-white/5">
        <div className="flex items-center space-x-3 min-w-0 flex-1">
          <Icon className="w-5 h-5 text-white flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <h3 className="text-xl font-bold text-white truncate">{selectedItem.title}</h3>
            {selectedItem.tags && (
              <div className="flex gap-2 mt-1">
                {selectedItem.tags.slice(0, 3).map((tag, index) => (
                  <span 
                    key={index}
                    className="text-xs px-2 py-1 bg-white/20 rounded-full text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-2 flex-shrink-0">
          {selectedItem.type === 'web' && selectedItem.content.url && (
            <a
              href={selectedItem.content.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-colors focus:ring-2 focus:ring-white/50 focus:outline-none"
              style={{ borderColor: '#76dd85' }}
            >
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm">Open Live Site</span>
            </a>
          )}
          
          {selectedItem.type === 'pdf' && (
            <>
              <a
                href={selectedItem.content.src}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-3 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-colors focus:ring-2 focus:ring-white/50 focus:outline-none text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View Full</span>
              </a>
              <a
                href={selectedItem.content.src}
                download
                className="flex items-center space-x-2 px-3 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-colors focus:ring-2 focus:ring-white/50 focus:outline-none text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </a>
            </>
          )}
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 p-6 relative overflow-hidden">
        <p className="text-white/90 mb-6 text-lg">{selectedItem.content.description}</p>
        
        {/* PDF Carousel */}
        {selectedItem.type === 'pdf' && selectedItem.pages && (
          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <div 
                ref={carouselRef}
                className="flex transition-transform duration-300 ease-out"
                style={{ 
                  transform: `translateX(-${currentPageIndex * 100}%)`,
                  width: `${selectedItem.pages.length * 100}%`
                }}
              >
                {selectedItem.pages.map((page, index) => (
                  <div key={index} className="w-full flex-shrink-0 pr-0">
                    <img
                      src={page.src}
                      alt={page.alt}
                      className="w-full h-auto rounded-lg shadow-lg"
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                      onLoad={handleImageLoad}
                      onError={handleImageError}
                      style={{
                        maxHeight: '400px',
                        objectFit: 'contain'
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation controls */}
            {hasMultiplePages && (
              <>
                {/* Page indicators */}
                <div className="flex justify-center mt-4 space-x-2">
                  {selectedItem.pages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => onPageChange(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 ${
                        index === currentPageIndex 
                          ? 'bg-white scale-110' 
                          : 'bg-white/40 hover:bg-white/60'
                      }`}
                      style={{
                        backgroundColor: index === currentPageIndex ? '#76dd85' : undefined
                      }}
                      aria-label={`Go to page ${index + 1}`}
                    />
                  ))}
                </div>

                {/* Arrow navigation */}
                <button
                  onClick={() => onPageChange(Math.max(0, currentPageIndex - 1))}
                  disabled={currentPageIndex === 0}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-full flex items-center justify-center text-white transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => onPageChange(Math.min(selectedItem.pages!.length - 1, currentPageIndex + 1))}
                  disabled={currentPageIndex === selectedItem.pages.length - 1}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-full flex items-center justify-center text-white transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        )}

        {/* Single Image */}
        {selectedItem.type === 'image' && (
          <img
            src={selectedItem.content.src}
            alt={selectedItem.title}
            className="w-full h-auto rounded-lg shadow-lg"
            loading="lazy"
            decoding="async"
            draggable={false}
            onLoad={handleImageLoad}
            onError={handleImageError}
            style={{
              maxHeight: '400px',
              objectFit: 'contain'
            }}
          />
        )}

        {/* Web App Screenshot */}
        {selectedItem.type === 'web' && (
          <img
            src={selectedItem.content.src}
            alt={selectedItem.title}
            className="w-full h-auto rounded-lg shadow-lg"
            loading="lazy"
            decoding="async"
            draggable={false}
            onLoad={handleImageLoad}
            onError={handleImageError}
            style={{
              maxHeight: '400px',
              objectFit: 'contain'
            }}
          />
        )}

        {/* Loading/Error states */}
        {imageLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/10 rounded-lg">
            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        )}

        {imageError && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/10 rounded-lg">
            <p className="text-white/70">Failed to load image</p>
          </div>
        )}
      </div>
    </div>
  );
}