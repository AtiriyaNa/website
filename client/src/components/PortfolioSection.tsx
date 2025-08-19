import { useState, useRef, useEffect } from 'react';
import CategoryCard from './CategoryCard';
import MiniGridPopover from './MiniGridPopover';
import ViewerPanel from './ViewerPanel';
import ImageViewerModal from './ImageViewerModal';
import useSectionOpen from '../hooks/useSectionOpen';
import { CATEGORIES, getCategoryProjects, Project, Category } from '../data/portfolio';

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('presentations'); // Start with middle
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [popoverAnchor, setPopoverAnchor] = useState<HTMLElement | null>(null);
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<{ [key in Category]?: HTMLElement }>({});
  const openness = useSectionOpen(sectionRef);

  // Scroll pinning effect
  useEffect(() => {
    if (!sectionRef.current) return;

    let isPinned = false;
    let exitTimer: NodeJS.Timeout | null = null;

    const handleWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      
      // Check if section is in viewport (more precise detection)
      const isInView = rect.top <= 100 && rect.bottom >= viewHeight - 100;
      
      if (isInView) {
        e.preventDefault();
        e.stopPropagation();
        
        if (!isPinned) {
          isPinned = true;
          // Pin the section by scrolling to its top
          const offsetTop = section.offsetTop;
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
        
        // Clear any existing exit timer
        if (exitTimer) {
          clearTimeout(exitTimer);
        }
        
        // Set exit timer for deliberate scrolling
        exitTimer = setTimeout(() => {
          isPinned = false;
          if (e.deltaY > 0) {
            // Scroll down to next section
            window.scrollBy({ top: viewHeight, behavior: 'smooth' });
          } else {
            // Scroll up to previous section
            window.scrollBy({ top: -viewHeight, behavior: 'smooth' });
          }
        }, 800);
      } else {
        isPinned = false;
        if (exitTimer) {
          clearTimeout(exitTimer);
          exitTimer = null;
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      // Prevent touch scrolling when section is pinned
      const section = sectionRef.current;
      if (!section) return;
      
      const rect = section.getBoundingClientRect();
      const isInView = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
      
      if (isInView && isPinned) {
        e.preventDefault();
      }
    };

    document.addEventListener('wheel', handleWheel, { passive: false });
    document.addEventListener('touchstart', handleTouchStart, { passive: false });

    return () => {
      document.removeEventListener('wheel', handleWheel);
      document.removeEventListener('touchstart', handleTouchStart);
      if (exitTimer) {
        clearTimeout(exitTimer);
      }
    };
  }, []);

  const switchCategory = (newCategory: Category) => {
    setActiveCategory(newCategory);
    setPopoverOpen(false);
    setSelectedProject(null);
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

  const handleViewAllClick = () => {
    setImageViewerOpen(true);
  };

  const activeProjects = getCategoryProjects(activeCategory);

  return (
    <section ref={sectionRef} id="portfolio" className="min-h-screen pt-24 relative" style={{ backgroundColor: '#76dd85' }}>
      <div className="w-full px-6 h-full">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">Portfolio</h1>
        </div>

        <div className={`flex flex-col ${selectedProject ? 'lg:flex-row' : ''} gap-8 min-h-[600px]`}>
          {/* Static Cards */}
          <div className={`${selectedProject ? 'flex-1' : 'w-full'} flex flex-col`}>
            <div className="flex-1 flex items-center justify-center">
              {/* Static category cards */}
              <div className="flex space-x-8 justify-center">
                {CATEGORIES.map((category: Category) => {
                  const isActive = category === activeCategory;
                  const categoryLabels = {
                    reports: 'Reports',
                    presentations: 'Presentations', 
                    applications: 'Applications'
                  };
                  
                  return (
                    <div key={category} className="flex flex-col items-center">
                      <div
                        className={`transition-all duration-300 cursor-pointer ${
                          isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-70 hover:opacity-85'
                        }`}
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
                      {/* Category heading */}
                      <h3 className={`mt-4 text-xl font-semibold transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-white/60'
                      }`}>
                        {categoryLabels[category]}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Viewer Panel - Only show when project is selected */}
          {selectedProject && (
            <div className="lg:w-2/5">
              <ViewerPanel
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
              />
            </div>
          )}
        </div>
      </div>

      {/* Mini-grid popover */}
      <MiniGridPopover
        isOpen={popoverOpen}
        onClose={() => setPopoverOpen(false)}
        projects={activeProjects}
        onProjectSelect={handleProjectSelect}
        onViewAllClick={handleViewAllClick}
        anchorElement={popoverAnchor}
        position={CATEGORIES.indexOf(activeCategory) >= CATEGORIES.length - 1 ? 'left' : 'right'}
      />

      {/* Full-screen Image Viewer Modal */}
      <ImageViewerModal
        isOpen={imageViewerOpen}
        onClose={() => setImageViewerOpen(false)}
        projects={activeProjects}
        category={activeCategory}
      />
    </section>
  );
}