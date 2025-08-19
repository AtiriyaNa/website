import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CategoryCard from './CategoryCard';
import MiniGridPopover from './MiniGridPopover';
import ViewerPanel from './ViewerPanel';
import useSectionOpen from '../hooks/useSectionOpen';
import { CATEGORIES, getCategoryProjects, Project, Category } from '../data/portfolio';

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('presentations'); // Start with middle
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [popoverAnchor, setPopoverAnchor] = useState<HTMLElement | null>(null);
  const [direction, setDirection] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<{ [key in Category]?: HTMLElement }>({});
  const openness = useSectionOpen(sectionRef);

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

  const currentIndex = CATEGORIES.indexOf(activeCategory);

  const switchCategory = (newCategory: Category) => {
    const newIndex = CATEGORIES.indexOf(newCategory);
    const currentIndex = CATEGORIES.indexOf(activeCategory);
    setDirection(newIndex > currentIndex ? 1 : -1);
    setActiveCategory(newCategory);
    setPopoverOpen(false);
    setSelectedProject(null);
  };

  const nextCategory = () => {
    const nextIndex = (currentIndex + 1) % CATEGORIES.length;
    switchCategory(CATEGORIES[nextIndex]);
  };

  const prevCategory = () => {
    const prevIndex = (currentIndex - 1 + CATEGORIES.length) % CATEGORIES.length;
    switchCategory(CATEGORIES[prevIndex]);
  };

  const handleCardClick = (category: Category, element: HTMLElement) => {
    if (category === activeCategory) {
      setPopoverAnchor(element);
      setPopoverOpen(true);
    } else {
      switchCategory(category);
    }
  };

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setPopoverOpen(false);
  };

  const activeProjects = getCategoryProjects(activeCategory);

  return (
    <section ref={sectionRef} id="portfolio" className="min-h-screen pt-24 relative" style={{ backgroundColor: '#76dd85' }}>
      <div className="max-w-7xl mx-auto p-6 h-full">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">Portfolio</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 min-h-[600px]">
          {/* Left: Carousel */}
          <div className="flex-1 flex flex-col">
            <div className="relative flex-1 flex items-center justify-center">
              {/* Navigation buttons */}
              <button
                onClick={prevCategory}
                className="absolute left-4 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextCategory}
                className="absolute right-4 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Animated category cards */}
              <div className="relative w-full flex justify-center overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeCategory}
                    custom={direction}
                    initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0 }}
                    animate={{ x: '0%', opacity: 1 }}
                    exit={{ x: direction > 0 ? '-100%' : '100%', opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex space-x-8 justify-center"
                  >
                    {CATEGORIES.map((category: Category) => {
                      const isActive = category === activeCategory;
                      const cardElement = cardRefs.current[category];
                      
                      return (
                        <div
                          key={category}
                          className={`transition-all duration-300 ${
                            isActive ? 'scale-100 opacity-100' : 'scale-75 opacity-50'
                          }`}
                        >
                          <div
                            ref={(el) => {
                              if (el) cardRefs.current[category] = el;
                            }}
                          >
                            <CategoryCard
                              category={category}
                              openness={openness}
                              onClick={() => handleCardClick(category, cardRefs.current[category]!)}
                              isActive={isActive}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center space-x-2 mt-8">
              {CATEGORIES.map((category: Category, index: number) => (
                <button
                  key={category}
                  onClick={() => switchCategory(category)}
                  className={`w-3 h-3 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    category === activeCategory ? 'bg-white' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Viewer Panel */}
          <div className="lg:w-2/5">
            <ViewerPanel
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          </div>
        </div>
      </div>

      {/* Mini-grid popover */}
      <MiniGridPopover
        isOpen={popoverOpen}
        onClose={() => setPopoverOpen(false)}
        projects={activeProjects}
        onProjectSelect={handleProjectSelect}
        anchorElement={popoverAnchor}
        position={currentIndex >= CATEGORIES.length - 1 ? 'left' : 'right'}
      />
    </section>
  );
}