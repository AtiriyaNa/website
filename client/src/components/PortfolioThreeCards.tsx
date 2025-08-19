"use client";

import { useMemo, useState } from "react";

type Cat = "reports" | "presentations" | "applications";

type BouquetItem = {
  cover: string; // portrait image (2:3 or 3:4)
};

const DATA: Record<Cat, BouquetItem[]> = {
  reports: [
    { cover: "/images/reports/r1.webp" },
    { cover: "/images/reports/r2.webp" },
    { cover: "/images/reports/r3.webp" },
  ],
  presentations: [
    { cover: "/images/presentations/p1.webp" },
    { cover: "/images/presentations/p2.webp" },
    { cover: "/images/presentations/p3.webp" },
  ],
  applications: [
    { cover: "/images/apps/a1.webp" },
    { cover: "/images/apps/a2.webp" },
    { cover: "/images/apps/a3.webp" },
  ],
};

const LABEL: Record<Cat, string> = {
  reports: "Reports",
  presentations: "Presentations",
  applications: "Applications",
};

export default function PortfolioThreeCards() {
  const [active, setActive] = useState<Cat>("presentations"); // center by default

  // Reorder so the active card is always in the middle [left, active, right]
  const order = useMemo<Cat[]>(() => {
    const base: Cat[] = ["reports", "presentations", "applications"];
    if (active === "presentations") return base;
    if (active === "reports") return ["presentations", "reports", "applications"];
    return ["reports", "applications", "presentations"]; // active = applications
  }, [active]);

  return (
    <section id="portfolio" className="bg-[#76dd85] py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="text-5xl font-bold text-white mb-10">Portfolio</h2>

        {/* Three fixed columns; active card animates via CSS transitions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 items-start">
          {order.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={[
                "group relative w-full rounded-3xl border overflow-hidden",
                "transition-all duration-300 ease-out",
                active === cat
                  ? "bg-neutral-900 border-neutral-800 shadow-2xl scale-[1.03]"
                  : "bg-neutral-900/70 border-neutral-800/60 opacity-80 hover:opacity-100",
              ].join(" ")}
              style={{ aspectRatio: "2 / 3" }} // portrait
              aria-label={LABEL[cat]}
            >
              {/* Bouquet stack */}
              <div className="absolute inset-0">
                <Bouquet
                  items={DATA[cat].slice(0, 5)}
                  open={active === cat ? 0.75 : 0.35} // "open" more when active
                  dim={active !== cat}
                  chip={cat === "reports" ? "Rpt" : cat === "presentations" ? "Pres" : "App"}
                />
              </div>

              {/* Under-card header (this is where the labels go) */}
              <div className="absolute -bottom-10 left-0 right-0">
                <div className="mx-auto w-[80%] translate-y-1/2 select-none">
                  <div
                    className={[
                      "rounded-2xl px-5 py-3 text-center text-base font-semibold",
                      "transition-colors duration-300",
                      active === cat
                        ? "bg-white text-neutral-900"
                        : "bg-white/90 text-neutral-900/80",
                    ].join(" ")}
                  >
                    {LABEL[cat]}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bouquet({
  items,
  open,
  dim,
  chip,
}: {
  items: BouquetItem[];
  open: number; // 0..1
  dim?: boolean;
  chip?: string;
}) {
  const n = items.length;
  return (
    <div className="relative h-full w-full">
      {items.map((it, i) => {
        const idx = i - (n - 1) / 2; // center around 0
        const angle = 10 * open * idx; // deg
        const x = 18 * open * idx; // px
        const y = Math.abs(idx) * 4 * (1 - open); // px
        const z = 100 + i;

        return (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ zIndex: z, transform: `translate(${x}px, ${y}px) rotate(${angle}deg)` }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-xl transition-all duration-300">
              <img
                src={it.cover}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                className={[
                  "h-[72%] md:h-[76%] w-auto object-cover rounded-2xl",
                  dim ? "opacity-85" : "opacity-100",
                ].join(" ")}
                style={{ aspectRatio: "2 / 3" }}
              />
              {/* subtle frame to make portraits feel taller */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/5" />
              {/* tiny corner chip (optional) */}
              {chip && (
                <span className="absolute left-2 top-2 rounded-full bg-neutral-800/90 text-white text-[10px] px-2 py-0.5">
                  {chip}
                </span>
              )}
            </div>
          </div>
        );
      })}
      {/* vignette when active */}
      {!dim && (
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.4)] rounded-3xl" />
      )}
    </div>
  );
}