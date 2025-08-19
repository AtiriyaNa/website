import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Project } from '../data/portfolio';

interface MiniGridPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onProjectSelect: (project: Project) => void;
  anchorElement: HTMLElement | null;
  position: 'left' | 'right';
}

const MiniGridPopover = ({ 
  isOpen, 
  onClose, 
  projects, 
  onProjectSelect, 
  anchorElement,
  position 
}: MiniGridPopoverProps) => {
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!anchorElement) return null;

  const rect = anchorElement.getBoundingClientRect();
  const popoverLeft = position === 'right' 
    ? rect.right + 16 
    : rect.left - 280 - 16;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={popoverRef}
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed z-50 w-72"
          style={{
            left: `${popoverLeft}px`,
            top: `${rect.top}px`
          }}
        >
          <div className="grid grid-cols-3 gap-2 p-3 bg-neutral-900 rounded-xl border border-neutral-800 shadow-2xl max-h-80 overflow-y-auto">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => {
                  onProjectSelect(project);
                  onClose();
                }}
                className="aspect-square w-16 rounded-md overflow-hidden hover:scale-[1.03] transition-transform focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <img
                  src={project.cover}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MiniGridPopover;