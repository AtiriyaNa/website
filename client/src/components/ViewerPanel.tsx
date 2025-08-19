import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Project } from '../data/portfolio';

interface ViewerPanelProps {
  project: Project | null;
  onClose: () => void;
}

const ViewerPanel = ({ project, onClose }: ViewerPanelProps) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!project) return;
      
      if (event.key === 'ArrowLeft') {
        setActiveImageIndex(prev => 
          prev > 0 ? prev - 1 : project.images.length - 1
        );
      } else if (event.key === 'ArrowRight') {
        setActiveImageIndex(prev => 
          prev < project.images.length - 1 ? prev + 1 : 0
        );
      } else if (event.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const categoryLabels = {
    reports: 'Reports',
    presentations: 'Presentations', 
    applications: 'Applications'
  };

  const nextImage = () => {
    if (!project) return;
    setActiveImageIndex(prev => 
      prev < project.images.length - 1 ? prev + 1 : 0
    );
  };

  const prevImage = () => {
    if (!project) return;
    setActiveImageIndex(prev => 
      prev > 0 ? prev - 1 : project.images.length - 1
    );
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: '0%', opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-2/5 bg-neutral-900/90 border border-neutral-800 rounded-2xl shadow-2xl min-h-[520px] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-neutral-800">
            <h3 className="text-sm text-neutral-400 font-medium">
              {categoryLabels[project.category as keyof typeof categoryLabels]}
            </h3>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center text-neutral-400 hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Main viewer */}
          <div className="flex-1 relative p-4">
            <div className="relative h-96 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIndex}
                  src={project.images[activeImageIndex]}
                  alt=""
                  className="max-h-full max-w-full object-contain rounded-lg"
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              </AnimatePresence>

              {/* Navigation buttons */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-neutral-800/80 hover:bg-neutral-700/80 flex items-center justify-center text-white transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-neutral-800/80 hover:bg-neutral-700/80 flex items-center justify-center text-white transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Filmstrip */}
          {project.images.length > 1 && (
            <div className="p-4 border-t border-neutral-800">
              <div className="flex space-x-2 overflow-x-auto">
                {project.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-24 rounded-md overflow-hidden transition-all ${
                      index === activeImageIndex 
                        ? 'ring-2 ring-emerald-400' 
                        : 'opacity-60 hover:opacity-80'
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ViewerPanel;