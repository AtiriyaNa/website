import { useState, useRef, useEffect } from 'react';
import CategoryCard from './CategoryCard';
import ViewerPanel from './ViewerPanel';
import ImageViewerModal from './ImageViewerModal';
import { CATEGORIES, getCategoryProjects, Project, Category } from '../data/portfolio';

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('presentations'); // Start with middle
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const [hoveredCard, setHoveredCard] = useState<Category | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<{ [key in Category]?: HTMLElement }>({});

  // Scroll pinning effect - DISABLED FOR DEBUGGING
  // useEffect(() => {
  //   // All scroll functionality removed for debugging
  // }, []);

  const switchCategory = (newCategory: Category) => {
    setActiveCategory(newCategory);
    setSelectedProject(null);
  };

  const handleCardClick = (category: Category) => {
    switchCategory(category);
  };

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
  };

  const handleViewClick = (category: Category) => {
    if (category === 'applications') {
      // Same behavior as navigation Contact link
      const target = document.getElementById("hero-services");
      if (!target) return;
      
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      
      try {
        const y = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({
          top: y,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      } catch (err) {
        console.error("scroll failed:", err);
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      }
      
      // Trigger arrow display after scroll
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('showBookingArrow'));
      }, 800); // Wait for scroll to complete
    } else {
      setActiveCategory(category);
      setImageViewerOpen(true);
    }
  };

  const handleCardHover = (category: Category | null) => {
    setHoveredCategory(category);
    setHoveredCard(category);
  };

  const getCardOpenness = (category: Category): number => {
    return hoveredCard === category ? 1.0 : 0.0;
  };

  const currentActiveCategory = hoveredCategory || activeCategory;
  const activeProjects = getCategoryProjects(currentActiveCategory);

  return (
    <section ref={sectionRef} id="portfolio" className="min-h-screen pt-20 sm:pt-24 relative" style={{ backgroundColor: '#76dd85' }}>
      <div className="w-full px-4 sm:px-6 h-full">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4">Portfolio</h1>
        </div>

        <div className={`flex flex-col ${selectedProject ? 'lg:flex-row' : ''} gap-6 sm:gap-8 min-h-[500px] sm:min-h-[600px]`}>
          {/* Static Cards */}
          <div className={`${selectedProject ? 'flex-1' : 'w-full'} flex flex-col`}>
            <div className="flex-1 flex items-center justify-center">
              {/* Static category cards */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8 justify-center items-center">
                {CATEGORIES.map((category: Category) => {
                  const isActive = category === currentActiveCategory;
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
                        onMouseEnter={() => handleCardHover(category)}
                        onMouseLeave={() => handleCardHover(null)}
                        onTouchStart={() => handleCardHover(category)}
                        onTouchEnd={() => setTimeout(() => handleCardHover(null), 2000)}
                      >
                        <CategoryCard
                          category={category}
                          openness={getCardOpenness(category)}
                          onClick={() => handleCardClick(category)}
                          onViewClick={() => handleViewClick(category)}
                          isActive={isActive}
                        />
                      </div>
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
        
        {/* Footer text */}
        <div className="mt-16 sm:mt-20 text-center pb-2">
          <p className="text-xs pt-[0px] pb-[0px] mt-[0px] mb-[0px] ml-[-19px] mr-[-19px] text-[#ffffff] font-semibold">
            Developed by Atiriya Narayan. Updated Aug 2025
          </p>
        </div>
      </div>
      {/* Full-screen Image Viewer Modal */}
      <ImageViewerModal
        isOpen={imageViewerOpen}
        onClose={() => setImageViewerOpen(false)}
        projects={getCategoryProjects(activeCategory)}
        category={activeCategory}
      />
    </section>
  );
}