import { motion } from 'framer-motion';
import { Project, getCategoryProjects, Category } from '../data/portfolio';

interface CategoryCardProps {
  category: Category;
  openness: number;
  onClick: () => void;
  onViewClick: () => void;
  isActive?: boolean;
}

const CategoryCard = ({ category, openness, onClick, onViewClick, isActive = false }: CategoryCardProps) => {
  const projects = getCategoryProjects(category);
  const covers = projects.slice(0, 5); // Up to 5 covers

  const categoryLabels = {
    reports: 'Rpt',
    presentations: 'Pres', 
    applications: 'App'
  };

  const categoryDescriptions = {
    reports: 'Insights, Visualizations, Analytics & Reporting',
    presentations: 'Pitch Decks, Thesis Building & Presentation Cleanup',
    applications: 'Websites, Web Apps & Maintenance'
  };

  return (
    <motion.div
      className="relative"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div
        onClick={onClick}
        className={`relative aspect-[2/3] w-80 rounded-2xl bg-neutral-900/80 border border-neutral-800 overflow-hidden transition-all duration-300 cursor-pointer ${
          isActive ? 'ring-2 ring-emerald-400 shadow-2xl' : 'hover:bg-neutral-900/90'
        }`}
      >
        {/* View button in top right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewClick();
          }}
          className="absolute top-3 right-3 z-20 px-3 py-1 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white text-xs font-medium transition-all hover:scale-105"
        >
          View
        </button>
        {/* Bouquet effect */}
        <div className="absolute inset-4">
          {covers.map((project: Project, idx: number) => {
            const angle = (8 + 4 * openness) * (idx - 2);
            const x = (14 + 6 * openness) * (idx - 2);
            const y = Math.abs(idx - 2) * (3 + 2 * openness) * (1 - openness);
            
            return (
              <div
                key={project.id}
                className="absolute w-32 h-48 rounded-lg overflow-hidden shadow-lg transition-all duration-500"
                style={{
                  transform: `translate(${x}px, ${y}px) rotate(${angle}deg)`,
                  left: '50%',
                  top: '50%',
                  marginLeft: '-64px',
                  marginTop: '-96px',
                  zIndex: 5 - Math.abs(idx - 2)
                }}
              >
                <img
                  src={project.cover}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Subtle category chip on first image */}
                {idx === 2 && (
                  <div className="absolute top-2 left-2 bg-neutral-900/80 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
                    {categoryLabels[category]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Category description text */}
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white/90 text-sm font-medium text-center leading-relaxed">
            {categoryDescriptions[category]}
          </p>
        </div>

        {/* Transparent overlay for better click target */}
        <div className="absolute inset-0 bg-transparent" />
      </div>
    </motion.div>
  );
};

export default CategoryCard;