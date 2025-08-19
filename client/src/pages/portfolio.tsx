import { useEffect } from "react";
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
  }, []);

  return (
    <div className="font-inter antialiased text-black bg-white">
      <Navigation />
      <PortfolioSection />
      <Hero />
      <Services />
      
      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-[1040px] mx-auto text-center text-muted-foreground text-sm">
          <div className="flex items-center justify-center space-x-4 mb-4">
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
