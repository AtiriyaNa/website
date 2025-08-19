import { motion } from 'framer-motion';
import type { Category } from '../data/portfolio';

interface CategoryTabsProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const categoryLabels = {
  reports: 'Reports',
  presentations: 'Presentations', 
  applications: 'Applications'
} as const;

const categoryOrder: Category[] = ['reports', 'presentations', 'applications'];

export function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="relative flex gap-1 p-1 bg-neutral-900/20 rounded-lg border border-neutral-800/30">
      {categoryOrder.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`relative px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 z-10 ${
            activeCategory === category
              ? 'text-white'
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          {categoryLabels[category]}
          {activeCategory === category && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-neutral-800/80 rounded-md border border-neutral-700/60 shadow-lg"
              style={{ zIndex: -1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}