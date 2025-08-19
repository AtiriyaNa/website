import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('portfolio');

  const navItems = [
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#services', label: 'Services' },
    { href: '#hero', label: 'Contact' }
  ];

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const updateActiveNav = () => {
      const scrollY = window.pageYOffset;
      
      sections.forEach(section => {
        const htmlElement = section as HTMLElement;
        const sectionTop = htmlElement.offsetTop - 100;
        const sectionHeight = htmlElement.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          setActiveSection(sectionId || '');
        }
      });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
    
    return () => window.removeEventListener('scroll', updateActiveNav);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    
    if (target) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      if (!prefersReducedMotion && window.gsap) {
        window.gsap.to(window, {
          scrollTo: { y: target, offsetY: 80 },
          duration: 0.8,
          ease: "power2.out"
        });
      } else {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
      
      // If Contact is clicked, show arrow pointing to button
      if (targetId === 'hero') {
        setTimeout(() => {
          try {
            const arrow = document.getElementById('contact-arrow');
            if (arrow) {
              arrow.classList.remove('hidden');
              arrow.classList.add('animate-bounce');
              // Hide arrow after 3 seconds
              setTimeout(() => {
                try {
                  if (arrow) {
                    arrow.classList.add('hidden');
                    arrow.classList.remove('animate-bounce');
                  }
                } catch (err) {
                  console.log('Error hiding arrow:', err);
                }
              }, 3000);
            }
          } catch (err) {
            console.log('Error showing arrow:', err);
          }
        }, 1200);
      }
    }
    
    setIsMobileMenuOpen(false);
  };

  return (
    <nav id="nav" className="nav-sticky fixed top-0 left-0 right-0 z-50">
      <div className="max-w-[1040px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="font-bold text-lg">Atiriya Narayan</div>
          
          <div className="hidden md:flex space-x-8">
            {navItems.map(item => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href.substring(1))}
                className={`link-underline focus-ring transition-colors duration-200 ${
                  activeSection === item.href.substring(1) ? 'nav-link-active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden focus-ring p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-border">
            <div className="space-y-2">
              {navItems.map(item => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href.substring(1))}
                  className={`block py-2 link-underline focus-ring transition-colors duration-200 ${
                    activeSection === item.href.substring(1) ? 'nav-link-active' : ''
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
