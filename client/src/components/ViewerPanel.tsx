import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { HighlightSet } from '../data/portfolio';

interface ViewerPanelProps {
  item: HighlightSet | null;
}

const categoryLabels = {
  reports: 'Reports',
  presentations: 'Presentations',
  applications: 'Applications'
} as const;

export function ViewerPanel({ item }: ViewerPanelProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  // Reset to first slide when item changes
  useEffect(() => {
    setActiveSlide(0);
  }, [item?.id]);

  // Keyboard navigation
  useEffect(() => {
    if (!item) return;

    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveSlide((prev) => (prev - 1 + item.slides.length) % item.slides.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault(); 
        setActiveSlide((prev) => (prev + 1) % item.slides.length);
      }
    };

    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [item]);

  if (!item) {
    return (
      <div className="h-full bg-neutral-900/60 rounded-xl border border-neutral-800/50 flex items-center justify-center">
        <p className="text-neutral-400 text-center">
          Select an item from the portfolio to view details
        </p>
      </div>
    );
  }

  const currentSlide = item.slides[activeSlide];
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % item.slides.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + item.slides.length) % item.slides.length);

  return (
    <div className="h-full bg-neutral-900/60 rounded-xl border border-neutral-800/50 flex flex-col overflow-hidden">
      {/* Header - Only category label, no item title */}
      <header className="px-6 py-4 border-b border-neutral-800/60 flex items-center justify-between">
        <div className="text-sm text-neutral-300">
          {categoryLabels[item.category]}
        </div>
        
        {item.slides.length > 1 && (
          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="px-3 py-1.5 rounded-md bg-neutral-800/80 hover:bg-neutral-700 text-sm text-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400"
              title="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide} 
              className="px-3 py-1.5 rounded-md bg-neutral-800/80 hover:bg-neutral-700 text-sm text-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400"
              title="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      {/* Main image area */}
      <div className="flex-1 relative bg-neutral-950/40 flex items-center justify-center p-4">
        <img
          key={`${item.id}-${activeSlide}`}
          src={currentSlide.src}
          alt={currentSlide.alt}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain rounded-lg shadow-lg transition-opacity duration-300"
          style={{ aspectRatio: '4/5' }}
        />
        
        {/* Optional caption */}
        {currentSlide.caption && (
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-xs text-neutral-400 bg-black/60 px-3 py-1 rounded backdrop-blur-sm">
              {currentSlide.caption}
            </p>
          </div>
        )}
      </div>

      {/* Filmstrip thumbnails */}
      {item.slides.length > 1 && (
        <footer className="px-6 py-4 border-t border-neutral-800/60">
          <div className="flex gap-2 overflow-x-auto">
            {item.slides.map((slide, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className={`h-16 w-20 rounded-md overflow-hidden border flex-shrink-0 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                  i === activeSlide 
                    ? 'border-emerald-400 ring-1 ring-emerald-400/50' 
                    : 'border-neutral-700 hover:border-neutral-600'
                }`}
                title={`Slide ${i + 1}`}
              >
                <img 
                  src={slide.src} 
                  alt={slide.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
          
          {/* Slide progress indicator */}
          <div className="flex justify-center mt-3 gap-1">
            {item.slides.map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === activeSlide ? 'bg-emerald-400' : 'bg-neutral-600'
                }`}
              />
            ))}
          </div>
        </footer>
      )}
    </div>
  );
}