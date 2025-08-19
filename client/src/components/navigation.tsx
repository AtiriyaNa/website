"use client";

import { useState, useEffect } from "react";
import type { MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { SiLinkedin } from "react-icons/si";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("portfolio");

  const navItems = [
    { href: "#hero-services", label: "Services" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#hero-services-contact", label: "Contact" },
  ];

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    const sections = document.querySelectorAll<HTMLElement>("section[id]");

    const updateActiveNav = () => {
      try {
        const scrollY = window.scrollY;
        sections.forEach((section) => {
          const sectionTop = section.offsetTop - 100;
          const sectionHeight = section.offsetHeight;
          const sectionId = section.getAttribute("id") || "";
          if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            setActiveSection(sectionId);
          }
        });
      } catch (err) {
        // Helps expose the real error in Replit’s console
        console.error("updateActiveNav failed:", err);
      }
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
    return () => window.removeEventListener("scroll", updateActiveNav);
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (typeof window === "undefined" || typeof document === "undefined") return;

    // Handle contact special case
    if (targetId === "hero-services-contact") {
      const target = document.getElementById("hero-services");
      if (!target) return;
      
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      
      try {
        const y = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({
          top: y,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      } catch (err) {
        console.error("scroll failed:", err);
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      }
      
      // Trigger arrow display after scroll
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('showBookingArrow'));
      }, 800); // Wait for scroll to complete
      
      setIsMobileMenuOpen(false);
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    try {
      const y =
        target.getBoundingClientRect().top + window.scrollY - 80; // offset for sticky nav
      window.scrollTo({
        top: y,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    } catch (err) {
      console.error("scroll failed:", err);
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    }

    setIsMobileMenuOpen(false);
  };

  return (
    <nav id="nav" className="nav-sticky fixed top-0 left-0 right-0 z-50">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="font-bold text-base sm:text-lg">Atiriya Narayan</div>
            <a 
              href="https://www.linkedin.com/in/atiriyanarayan/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="focus-ring p-1 text-muted-foreground hover:text-accent transition-colors duration-200 touch-manipulation"
              aria-label="LinkedIn Profile"
            >
              <SiLinkedin className="w-4 sm:w-5 h-4 sm:h-5" />
            </a>
          </div>

          <div className="hidden md:flex space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href.substring(1))}
                className={`link-underline focus-ring transition-colors duration-200 ${
                  activeSection === item.href.substring(1) ? "nav-link-active" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="md:hidden focus-ring p-2 touch-manipulation"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-border">
            <div className="space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href.substring(1))}
                  className={`block py-2 link-underline focus-ring transition-colors duration-200 ${
                    activeSection === item.href.substring(1) ? "nav-link-active" : ""
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
