import { useEffect } from "react";

export function usePortfolio() {
  useEffect(() => {
    // SMOOTH SCROLLING FOR ANCHOR LINKS DISABLED FOR DEBUGGING
    console.log('Smooth scrolling disabled for scroll debugging');
    
    // Let browser handle default anchor link behavior
    return () => {
      // No cleanup needed
    };
  }, []);
}
