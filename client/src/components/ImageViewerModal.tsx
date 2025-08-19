import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Project } from '../data/portfolio';

interface ImageViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  category: string;
}

const ImageViewerModal = ({ isOpen, onClose, projects, category }: ImageViewerModalProps) => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Get all images from all projects
  const allImages = projects.flatMap(project => project.images);
  const currentProject = projects[activeProjectIndex];

  useEffect(() => {
    setActiveProjectIndex(0);
    setActiveImageIndex(0);
  }, [projects]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (event.key === 'ArrowLeft') {
        prevImage();
      } else if (event.key === 'ArrowRight') {
        nextImage();
      } else if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, activeProjectIndex, activeImageIndex]);

  const nextImage = () => {
    if (activeImageIndex < currentProject.images.length - 1) {
      setActiveImageIndex(prev => prev + 1);
    } else if (activeProjectIndex < projects.length - 1) {
      setActiveProjectIndex(prev => prev + 1);
      setActiveImageIndex(0);
    } else {
      // Loop back to first project, first image
      setActiveProjectIndex(0);
      setActiveImageIndex(0);
    }
  };

  const prevImage = () => {
    if (activeImageIndex > 0) {
      setActiveImageIndex(prev => prev - 1);
    } else if (activeProjectIndex > 0) {
      setActiveProjectIndex(prev => prev - 1);
      setActiveImageIndex(projects[activeProjectIndex - 1].images.length - 1);
    } else {
      // Loop back to last project, last image
      setActiveProjectIndex(projects.length - 1);
      setActiveImageIndex(projects[projects.length - 1].images.length - 1);
    }
  };

  const categoryLabels = {
    reports: 'Reports',
    presentations: 'Presentations', 
    applications: 'Applications'
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-auto flex flex-col max-w-4xl max-h-[85vh] mx-4 my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 text-white">
            <div>
              <h2 className="text-2xl font-bold">
                {categoryLabels[category as keyof typeof categoryLabels]}
              </h2>
              <p className="text-white/60 mt-1">
                Project {activeProjectIndex + 1} of {projects.length} • Image {activeImageIndex + 1} of {currentProject.images.length}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main image viewer */}
          <div className="flex-1 relative flex items-center justify-center px-6 pb-6">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${activeProjectIndex}-${activeImageIndex}`}
                src={currentProject.images[activeImageIndex]}
                alt=""
                className="max-h-[80vh] max-w-[90%] object-contain rounded-lg"
                loading="lazy"
                decoding="async"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>

            {/* Navigation buttons */}
            <button
              onClick={prevImage}
              className="absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </div>

          {/* Thumbnail strip */}
          <div className="px-6 pb-6">
            <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
              {projects.map((project, projectIndex) => 
                project.images.map((image, imageIndex) => {
                  const isActive = projectIndex === activeProjectIndex && imageIndex === activeImageIndex;
                  return (
                    <button
                      key={`${project.id}-${imageIndex}`}
                      onClick={() => {
                        setActiveProjectIndex(projectIndex);
                        setActiveImageIndex(imageIndex);
                      }}
                      className={`flex-shrink-0 w-16 h-24 rounded-md overflow-hidden transition-all ${
                        isActive 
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
                  );
                })
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ImageViewerModal;