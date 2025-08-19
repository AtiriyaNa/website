import { useState, useRef, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CategoryTabs } from './CategoryTabs';
import { Bouquet } from './Bouquet';
import { ViewerPanel } from './ViewerPanel';
import { useSectionOpen } from '../lib/useSectionOpen';
import { PORTFOLIO_DATA, type Category, type HighlightSet } from '../data/portfolio';

const categoryOrder: Category[] = ['reports', 'presentations', 'applications'];

export function PortfolioShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('reports');
  const [selectedItem, setSelectedItem] = useState<HighlightSet | null>(null);
  const prevCategoryRef = useRef<Category>('reports');
  
  let open = 0.5; // Simplified for testing
  
  try {
    open = useSectionOpen(sectionRef);
  } catch (error) {
    console.error('useSectionOpen error:', error);
  }

  // Calculate direction for slide animation
  const direction = useMemo(() => {
    const currentIndex = categoryOrder.indexOf(activeCategory);
    const prevIndex = categoryOrder.indexOf(prevCategoryRef.current);
    return currentIndex - prevIndex;
  }, [activeCategory]);

  // Update previous category after direction is calculated
  useEffect(() => {
    prevCategoryRef.current = activeCategory;
  }, [activeCategory]);

  // Get items for active category
  const activeItems = useMemo(() => {
    try {
      return PORTFOLIO_DATA.filter(item => item.category === activeCategory);
    } catch (error) {
      console.error('Portfolio data error:', error);
      return [];
    }
  }, [activeCategory]);

  // Reset selected item when changing categories
  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);
    setSelectedItem(null);
  };

  console.log('PortfolioShowcase rendering:', {
    activeCategory,
    activeItems: activeItems.length,
    open,
    PORTFOLIO_DATA: PORTFOLIO_DATA.length
  });

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 bg-[#76dd85]"
      style={{ scrollMarginTop: '4rem' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Portfolio
          </h2>
          <p className="text-black/70 text-lg max-w-2xl mx-auto">
            A showcase of professional reports, presentations, and applications
          </p>
        </div>

        {/* Main Portfolio Interface */}
        <div className="bg-neutral-900/95 rounded-2xl p-6 md:p-8 border border-neutral-800/50 shadow-2xl backdrop-blur-sm">
          {/* Category Tabs */}
          <div className="mb-8">
            <CategoryTabs 
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>

          {/* Portfolio Grid: Carousel + Viewer */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 h-[600px]">
            {/* Left: Bouquet Carousel with Animation */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.div
                  key={activeCategory}
                  custom={direction}
                  initial={{ 
                    x: direction > 0 ? '100%' : '-100%', 
                    opacity: 0 
                  }}
                  animate={{ 
                    x: '0%', 
                    opacity: 1 
                  }}
                  exit={{ 
                    x: direction > 0 ? '-100%' : '100%', 
                    opacity: 0 
                  }}
                  transition={{ 
                    duration: 0.45, 
                    ease: [0.22, 1, 0.36, 1] 
                  }}
                  className="absolute inset-0"
                >
                  <div className="h-full bg-neutral-900/40 rounded-xl border border-neutral-800/40 p-6">
                    <Bouquet 
                      items={activeItems}
                      open={open}
                      onPick={setSelectedItem}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Viewer Panel */}
            <div className="lg:sticky lg:top-0">
              <ViewerPanel item={selectedItem} />
            </div>
          </div>

          {/* Mobile: Stack viewer below on small screens */}
          <div className="lg:hidden mt-8">
            {selectedItem && (
              <div className="h-[500px]">
                <ViewerPanel item={selectedItem} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}