import { useEffect } from "react";
import { scroll, animate } from "motion";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import PortfolioSection from "@/components/portfolio-section";
import Services from "@/components/process";
import { useGSAP } from "@/hooks/use-gsap";
import { usePortfolio } from "@/hooks/use-portfolio";
import { SiLinkedin } from "react-icons/si";

export default function Portfolio() {
  useGSAP();
  usePortfolio();

  useEffect(() => {
    // Add loaded class to body for any CSS transitions
    document.body.classList.add('loaded');
    
    // Initialize scroll progress bar
    const progressBar = document.querySelector('.progress');
    if (progressBar) {
      // Progress bar representing page scroll
      scroll(animate(progressBar, { scaleX: [0, 1] }, { ease: "linear" }));
    }
  }, []);

  return (
    <div className="font-inter antialiased text-black bg-white">
      {/* Scroll Progress Bar */}
      <div className="progress"></div>
      <Navigation />
      <PortfolioSection />
      <Hero />
      <Services />
      
      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-[1040px] mx-auto text-center text-muted-foreground text-sm">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a 
              href="#contact" 
              className="btn-primary inline-flex items-center justify-center px-6 py-3 text-sm focus-ring"
            >
              Book a 20-min intro
            </a>
            <span className="text-muted-foreground hidden sm:block">|</span>
            <a 
              href="mailto:atiriyana@gmail.com" 
              className="btn-primary inline-flex items-center justify-center px-6 py-3 text-sm focus-ring"
            >
              atiriyana@gmail.com
            </a>
            <span className="text-muted-foreground hidden sm:block">|</span>
            <a 
              href="https://www.linkedin.com/in/atiriyanarayan/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="focus-ring p-2 text-muted-foreground hover:text-accent transition-colors duration-200"
              aria-label="LinkedIn Profile"
            >
              <SiLinkedin className="w-5 h-5" />
            </a>
          </div>
          <p>&copy; 2024 Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
