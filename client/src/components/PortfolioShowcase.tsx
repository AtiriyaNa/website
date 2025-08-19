// components/PortfolioShowcase.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Category = "reports" | "presentations" | "applications";

type PortfolioItem = {
  id: string;
  title: string;
  category: Category;
  cover: string;         // cover image
  pages: string[];       // additional images for viewer
  tags?: string[];
};

const DATA: PortfolioItem[] = [
  // ==== Reports ====
  { 
    id: "saudi-sports-report", 
    title: "Saudi Arabia Sports Business & Tech Report", 
    category: "reports", 
    cover: "/images/reports/report-1_page-0001_1755601315981.jpg", 
    pages: [
      "/images/reports/report-1_page-0008_1755601315992.jpg",
      "/images/reports/report-1_page-0010_1755601315992.jpg",
      "/images/reports/report-1_page-0011_1755601315993.jpg"
    ],
    tags: ["Sports Business", "Saudi Arabia", "Market Analysis"]
  },
  { 
    id: "global-sportstech", 
    title: "Global SportsTech Ecosystem Report 2025", 
    category: "reports", 
    cover: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", 
    pages: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ],
    tags: ["SportsTech", "Global Market", "Investment Trends"]
  },
  { 
    id: "india-sports-report", 
    title: "India Sports Business & Tech Report 2025", 
    category: "reports", 
    cover: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&sat=-100&hue=30", 
    pages: [
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&sat=-100&hue=30",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&sat=-100&hue=30"
    ],
    tags: ["India Market", "SportsTech", "Investment Analysis"]
  },

  // ==== Presentations ====
  { 
    id: "investor-pitch", 
    title: "SportsTech Investment Pitch", 
    category: "presentations", 
    cover: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", 
    pages: [
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ],
    tags: ["Pitch Deck", "Investment", "Strategy"]
  },
  { 
    id: "market-overview", 
    title: "Sports Market Overview Deck", 
    category: "presentations", 
    cover: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", 
    pages: [
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ],
    tags: ["Market Analysis", "Sports Business", "Trends"]
  },

  // ==== Applications ====
  { 
    id: "fintech-dashboard", 
    title: "FinTech Analytics Dashboard", 
    category: "applications", 
    cover: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", 
    pages: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ],
    tags: ["Dashboard", "Analytics", "FinTech"]
  },
  { 
    id: "data-viz-platform", 
    title: "Data Visualization Platform", 
    category: "applications", 
    cover: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", 
    pages: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ],
    tags: ["Data Viz", "Business Intelligence", "Analytics"]
  },
];

// ——— small hook: map vertical scroll → a 0..1 "openness" factor
function useSectionOpen(ref: React.RefObject<HTMLElement>) {
  const [open, setOpen] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const r = el.getBoundingClientRect();
      // progress while section is in viewport
      const vh = window.innerHeight || 1;
      const visible = Math.min(vh, Math.max(0, vh - Math.max(0, r.top) - Math.max(0, r.bottom - vh)));
      const progress = Math.min(1, Math.max(0, visible / Math.min(vh, r.height || vh)));
      // ease it a touch and clamp (slight opening)
      setOpen(Number((0.15 + 0.65 * progress).toFixed(3))); // 0.15..0.8
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
  return open; // 0.15 … 0.8
}

export default function PortfolioShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const open = useSectionOpen(sectionRef);

  const groups = useMemo(() => {
    const byCat: Record<Category, PortfolioItem[]> = {
      reports: [],
      presentations: [],
      applications: [],
    };
    DATA.forEach((it) => byCat[it.category].push(it));
    return byCat;
  }, []);

  const [activeCat, setActiveCat] = useState<Category>("reports");
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  // detect which card is centered to highlight
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-cat]"));
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best: { cat: Category; dist: number } | null = null;
      
      for (const card of cards) {
        const box = card.getBoundingClientRect();
        const left = card.offsetLeft;
        const center = left + box.width / 2;
        const dist = Math.abs(center - mid);
        const catData = card.dataset.cat;
        
        if (catData && (catData === "reports" || catData === "presentations" || catData === "applications")) {
          const cat: Category = catData;
          if (!best || dist < best.dist) {
            best = { cat, dist };
          }
        }
      }
      
      if (best) setActiveCat(best.cat);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const categoryOrder: Category[] = ["reports", "presentations", "applications"];

  // Navigation functions for jumping between categories
  const jumpToNext = () => {
    const currentIndex = categoryOrder.indexOf(activeCat);
    const nextIndex = (currentIndex + 1) % categoryOrder.length;
    const nextCat = categoryOrder[nextIndex];
    setActiveCat(nextCat);
    
    // Scroll to the target category card
    const targetCard = trackRef.current?.querySelector(`[data-cat="${nextCat}"]`) as HTMLElement;
    if (targetCard && trackRef.current) {
      targetCard.scrollIntoView({ behavior: 'smooth', inline: 'center' });
    }
  };

  const jumpToPrev = () => {
    const currentIndex = categoryOrder.indexOf(activeCat);
    const prevIndex = (currentIndex - 1 + categoryOrder.length) % categoryOrder.length;
    const prevCat = categoryOrder[prevIndex];
    setActiveCat(prevCat);
    
    // Scroll to the target category card
    const targetCard = trackRef.current?.querySelector(`[data-cat="${prevCat}"]`) as HTMLElement;
    if (targetCard && trackRef.current) {
      targetCard.scrollIntoView({ behavior: 'smooth', inline: 'center' });
    }
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative z-0 py-16 md:py-20 bg-[#76dd85]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Title with subtle parallax */}
        <h2
          className="text-4xl md:text-5xl font-bold text-white mb-8 md:mb-10 will-change-transform"
          style={{ transform: `translateY(${(-8 * open).toFixed(2)}px)` }}
        >
          Portfolio
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_420px] gap-8 md:gap-10 items-start">
          {/* LEFT: Category carousel */}
          <div className="space-y-6">
            <div
              ref={trackRef}
              className="relative overflow-x-auto snap-x snap-mandatory flex gap-6 pb-4 -mx-4 px-4"
            >
              {categoryOrder.map((cat) => (
                <CategoryCard
                  key={cat}
                  cat={cat}
                  items={groups[cat]}
                  open={open}
                  active={activeCat === cat}
                  onPickItem={(it) => setSelected(it)}
                />
              ))}
            </div>
            
            {/* Navigation arrows */}
            <div className="flex justify-center items-center gap-4">
              <button
                onClick={jumpToPrev}
                className="w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                title="Previous category"
              >
                <ChevronLeft className="w-6 h-6 text-neutral-800" strokeWidth={2} />
              </button>
              
              <div className="flex gap-2">
                {categoryOrder.map((cat) => (
                  <div
                    key={cat}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      activeCat === cat ? 'bg-white' : 'bg-white/40'
                    }`}
                  />
                ))}
              </div>
              
              <button
                onClick={jumpToNext}
                className="w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                title="Next category"
              >
                <ChevronRight className="w-6 h-6 text-neutral-800" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* RIGHT: Viewer */}
          <aside className="relative rounded-2xl border border-neutral-800/40 bg-neutral-900/80 text-neutral-100 shadow-lg min-h-[360px] md:min-h-[520px] overflow-hidden">
            {selected ? (
              <Viewer item={selected} />
            ) : (
              <div className="h-full grid place-items-center p-8 text-center text-neutral-300">
                <div>
                  <div className="text-lg font-medium mb-2">Select an item</div>
                  <p className="text-sm opacity-80">
                    Click a cover from the left. The images will appear here with controls.
                  </p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

function CategoryCard({
  cat,
  items,
  open,
  active,
  onPickItem,
}: {
  cat: Category;
  items: PortfolioItem[];
  open: number; // 0..1
  active: boolean;
  onPickItem: (it: PortfolioItem) => void;
}) {
  const label =
    cat === "reports" ? "Reports" : cat === "presentations" ? "Presentations" : "Applications";

  // Limit bouquet to 5 most relevant covers (still clickable)
  const bouquet = items.slice(0, 5);

  return (
    <div
      data-cat={cat}
      className={`snap-center shrink-0 rounded-2xl p-5 md:p-6 min-w-[280px] md:min-w-[360px] transition-colors duration-300
      border ${active ? "bg-neutral-900/60 border-neutral-700/50 shadow-xl" : "bg-neutral-900/40 border-neutral-800/40"}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">{label}</h3>
      </div>

      <div className="relative h-[220px] md:h-[260px]">
        {/* Bouquet stack */}
        {bouquet.map((it, i) => {
          // symmetric angles/offsets around center; multiply by "open"
          const idx = i - (bouquet.length - 1) / 2; // -2..+2
          const baseAngle = 10; // degrees
          const baseSpread = 18; // px
          const r = idx * baseAngle * open;
          const x = idx * baseSpread * open * 1.2;
          const y = Math.abs(idx) * 4 * (1 - open); // slight arc
          const z = 100 + i;
          return (
            <button
              key={it.id}
              onClick={() => onPickItem(it)}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg"
              style={{ zIndex: z }}
              title={it.title}
            >
              <img
                src={it.cover}
                alt={it.title}
                draggable={false}
                loading="lazy"
                decoding="async"
                className={`h-[150px] md:h-[180px] w-auto rounded-lg shadow-xl border
                ${active ? "border-neutral-700/50" : "border-neutral-800/50 opacity-80"}`}
                style={{
                  transform: `translate(${x}px, ${y}px) rotate(${r}deg)`,
                  transition: "transform 300ms ease, opacity 300ms ease",
                }}
              />
            </button>
          );
        })}
        {/* subtle vignette when active */}
        {active && (
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-neutral-700/30 shadow-[inset_0_0_120px_rgba(0,0,0,0.15)]" />
        )}
      </div>

      <p className="text-sm text-neutral-300 mt-4">
        Click a cover to preview on the right.
      </p>
    </div>
  );
}

function Viewer({ item }: { item: PortfolioItem }) {
  const [page, setPage] = useState(0);
  const pages = item.pages.length ? [item.cover, ...item.pages] : [item.cover];

  const next = () => setPage((p) => (p + 1) % pages.length);
  const prev = () => setPage((p) => (p - 1 + pages.length) % pages.length);

  useEffect(() => setPage(0), [item.id]);

  return (
    <div className="h-full flex flex-col">
      <header className="px-5 py-4 border-b border-neutral-800/60 flex items-center justify-between">
        <div>
          <div className="text-base font-medium text-white">{item.title}</div>
          <div className="text-xs text-neutral-400 capitalize">{item.category}</div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={prev}
            className="px-3 py-1.5 rounded-md bg-neutral-800 hover:bg-neutral-700 text-sm"
          >
            Prev
          </button>
          <button
            onClick={next}
            className="px-3 py-1.5 rounded-md bg-neutral-800 hover:bg-neutral-700 text-sm"
          >
            Next
          </button>
        </div>
      </header>

      <div className="flex-1 relative bg-neutral-950/40 grid place-items-center">
        <img
          key={pages[page]}
          src={pages[page]}
          alt={`${item.title} page ${page + 1}`}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain transition-opacity duration-300"
        />
      </div>

      <footer className="px-5 py-3 border-t border-neutral-800/60 flex items-center gap-2 overflow-x-auto">
        {pages.map((src, i) => (
          <button
            key={src}
            onClick={() => setPage(i)}
            className={`h-14 w-20 rounded-md overflow-hidden border ${i === page ? "border-emerald-400" : "border-neutral-800"}`}
            title={`Page ${i + 1}`}
          >
            <img src={src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </footer>
    </div>
  );
}