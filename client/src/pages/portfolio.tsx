import { useEffect } from "react";
import { scroll, animate } from "motion";
import Navigation from "@/components/navigation";
import PortfolioSection from "@/components/PortfolioSection";
import HeroServices from "@/components/hero-services";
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
      <HeroServices />
      <PortfolioSection />
      
    </div>
  );
}
