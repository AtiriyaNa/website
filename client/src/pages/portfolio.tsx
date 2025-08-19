import { useEffect } from "react";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Services from "@/components/services";
import PortfolioSection from "@/components/portfolio-section";
import Process from "@/components/process";
import About from "@/components/about";
import Contact from "@/components/contact";
import { useGSAP } from "@/hooks/use-gsap";
import { usePortfolio } from "@/hooks/use-portfolio";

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
      <Hero />
      <Services />
      <PortfolioSection />
      <Process />
      <About />
      <Contact />
      
      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-[1040px] mx-auto text-center text-muted-foreground text-sm">
          <p>&copy; 2024 Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
