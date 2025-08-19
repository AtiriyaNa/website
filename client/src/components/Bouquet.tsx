import type { HighlightSet } from '../data/portfolio';

interface BouquetProps {
  items: HighlightSet[];
  open: number;
  onPick: (item: HighlightSet) => void;
}

export function Bouquet({ items, open, onPick }: BouquetProps) {
  // Limit to 5 items max for the bouquet
  const bouquet = items.slice(0, 5);
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const transitionStyle = prefersReducedMotion ? 'none' : 'transform 300ms ease';

  return (
    <div className="relative h-[280px] w-full flex items-center justify-center">
      {bouquet.map((item, i) => {
        // Calculate position for fan layout
        const idx = i - (bouquet.length - 1) / 2; // Center around 0
        const angle = 10 * open * idx; // degrees
        const x = 18 * open * idx * 1.2; // px horizontal spread
        const y = Math.abs(idx) * 4 * (1 - open); // px vertical arc
        const z = 100 + i; // z-index stacking

        return (
          <button
            key={item.id}
            onClick={() => onPick(item)}
            className="absolute focus:outline-none focus:ring-2 focus:ring-emerald-400 rounded-lg group"
            style={{ zIndex: z }}
            title={item.title}
          >
            <div 
              className="relative group-hover:translate-y-[-4px] transition-transform duration-200"
              style={{
                transform: `translate(${x}px, ${y}px) rotate(${angle}deg)`,
                transition: transitionStyle
              }}
            >
              <img
                src={item.cover}
                alt={item.title || 'Portfolio item'}
                draggable={false}
                loading="lazy"
                decoding="async"
                className="h-[200px] w-auto rounded-lg shadow-xl border border-neutral-700/50 group-hover:shadow-2xl transition-shadow duration-200"
                style={{
                  aspectRatio: '4/5'
                }}
              />
              
              {/* Slide count badge */}
              {item.slides.length > 1 && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-neutral-800 text-white text-xs rounded-full flex items-center justify-center border border-neutral-600 shadow-lg">
                  {item.slides.length}
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}