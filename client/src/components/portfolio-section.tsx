import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface PortfolioItem {
  id: string;
  image: string;
  url: string;
}

interface Category {
  id: string;
  title: string;
  items: PortfolioItem[];
}

const portfolioData: Category[] = [
  {
    id: "reports",
    title: "Reports",
    items: [
      { id: "r1", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "r2", image: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "r3", image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "r4", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "r5", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "r6", image: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "r7", image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "r8", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "r9", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" }
    ]
  },
  {
    id: "presentations",
    title: "Presentations",
    items: [
      { id: "p1", image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "p2", image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "p3", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "p4", image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "p5", image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "p6", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "p7", image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "p8", image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" },
      { id: "p9", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf" }
    ]
  },
  {
    id: "applications",
    title: "Applications",
    items: [
      { id: "a1", image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://example.com" },
      { id: "a2", image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://example.com" },
      { id: "a3", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://example.com" },
      { id: "a4", image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://example.com" },
      { id: "a5", image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://example.com" },
      { id: "a6", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://example.com" },
      { id: "a7", image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://example.com" },
      { id: "a8", image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://example.com" },
      { id: "a9", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", url: "https://example.com" }
    ]
  }
];

export default function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(1); // Start with middle item
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll pinning effect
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

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % portfolioData.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + portfolioData.length) % portfolioData.length);
  };

  const openCategory = (categoryId: string) => {
    setExpandedCategory(categoryId);
  };

  const closeCategory = () => {
    setExpandedCategory(null);
  };

  const openItem = (url: string) => {
    window.open(url, '_blank');
  };

  const BouquetCard = ({ category, isActive, onClick }: { category: Category; isActive: boolean; onClick: () => void }) => {
    const topImages = category.items.slice(0, 3);
    
    return (
      <div 
        className={`relative cursor-pointer transition-all duration-500 ${
          isActive ? 'scale-105' : 'scale-95 opacity-80'
        }`}
        onClick={onClick}
      >
        {/* Rectangular card background */}
        <div 
          className="w-80 h-64 rounded-xl p-6 shadow-lg transition-all duration-500"
          style={{ backgroundColor: '#65c975' }}
        >
          <div className="relative w-full h-full">
            {/* Bouquet effect - fanned images */}
            {topImages.map((item, index) => (
              <div
                key={item.id}
                className={`absolute w-40 h-28 rounded-lg overflow-hidden shadow-lg transition-all duration-500 ${
                  isActive ? 'shadow-2xl' : 'shadow-md'
                }`}
                style={{
                  transform: `rotate(${(index - 1) * (isActive ? 12 : 6)}deg) translateY(${index * (isActive ? -6 : -3)}px)`,
                  left: `${60 + (index - 1) * (isActive ? 20 : 12)}px`,
                  top: `${15 + index * (isActive ? 8 : 4)}px`,
                  zIndex: 3 - index
                }}
              >
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            
            {/* Category title */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-white/90 text-black px-4 py-2 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold">{category.title}</h3>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="portfolio" className="min-h-screen pt-24 relative" style={{ backgroundColor: '#76dd85' }}>
      <div className="max-w-[1200px] mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">Portfolio</h1>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center min-h-[400px]">
          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-8 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-8 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Carousel items */}
          <div className="flex items-center justify-center space-x-12">
            {portfolioData.map((category, index) => {
              const isActive = index === activeIndex;
              return (
                <BouquetCard
                  key={category.id}
                  category={category}
                  isActive={isActive}
                  onClick={() => openCategory(category.id)}
                />
              );
            })}
          </div>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center space-x-2 mt-8">
          {portfolioData.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === activeIndex ? 'bg-white' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Expanded grid modal */}
      {expandedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Blurred background */}
          <div 
            className="absolute inset-0 backdrop-blur-md bg-black/30"
            onClick={closeCategory}
          />
          
          {/* Grid content - smaller and more elegant */}
          <div className="relative z-10 max-w-2xl mx-auto p-4">
            <button
              onClick={closeCategory}
              className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:bg-gray-100 transition-colors shadow-lg z-20"
            >
              <X className="w-4 h-4" />
            </button>
            
            {/* Elegant white container */}
            <div className="bg-white rounded-2xl p-6 shadow-2xl transform transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                {portfolioData.find(cat => cat.id === expandedCategory)?.title}
              </h3>
              
              <div className="grid grid-cols-3 gap-3">
                {portfolioData.find(cat => cat.id === expandedCategory)?.items.map((item) => (
                  <div
                    key={item.id}
                    className="aspect-square rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform shadow-md hover:shadow-lg"
                    onClick={() => openItem(item.url)}
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}