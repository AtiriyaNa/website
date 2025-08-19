import { useEffect, useRef } from "react";
import { scroll, animate } from "motion";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current || !headlineRef.current || !buttonsRef.current) return;

    // Parallax effect on hero headline - moves slower than scroll
    const headlineAnimation = animate(
      headlineRef.current,
      { transform: ["translateY(0px)", "translateY(-50px)"] },
      { ease: "linear" }
    );

    // Parallax effect on buttons - moves even slower
    const buttonsAnimation = animate(
      buttonsRef.current,
      { transform: ["translateY(0px)", "translateY(-30px)"] },
      { ease: "linear" }
    );

    // Track hero section scroll progress
    const cancelHeadline = scroll(headlineAnimation, {
      target: heroRef.current,
      offset: ["start end", "end start"]
    });

    const cancelButtons = scroll(buttonsAnimation, {
      target: heroRef.current,
      offset: ["start end", "end start"]
    });

    return () => {
      cancelHeadline();
      cancelButtons();
    };
  }, []);

  return (
    <section ref={heroRef} id="hero" className="pt-24 pb-20 px-6">
      <div className="max-w-[1040px] mx-auto">
        <div className="max-w-4xl">
          <h1 
            ref={headlineRef}
            id="hero-headline"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 fade-up leading-tight tracking-tight"
          >
            From chaos to on-brand—<span style={{color: '#76dd85'}} className="font-semibold">fast.</span>
            Crisp decks. Clean data. Clear sites.
            Trusted by founders, investors, and C-suite leaders.
          </h1>
          
          <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center gap-4 fade-up relative">
            <div className="relative">
              <a 
                href="#contact" 
                className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
              >
                Book a 20-min intro
              </a>
            </div>
            <span className="text-muted-foreground hidden sm:block">|</span>
            <a 
              href="mailto:atiriyana@gmail.com" 
              className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
            >
              atiriyana@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
