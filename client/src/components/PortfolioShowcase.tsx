import { useState, useRef, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CategoryTabs } from './CategoryTabs';
import { Bouquet } from './Bouquet';
import { ViewerPanel } from './ViewerPanel';
import { useSectionOpen } from '../lib/useSectionOpen';
import { PORTFOLIO_DATA, type Category, type HighlightSet } from '../data/portfolio';

const categoryOrder: Category[] = ['reports', 'presentations', 'applications'];

export function PortfolioShowcase() {
  console.log('🎯 PortfolioShowcase component loaded!');
  
  return (
    <section 
      id="portfolio"
      className="relative py-20 bg-[#76dd85] min-h-screen"
      style={{ scrollMarginTop: '4rem' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            🚧 New Portfolio Section
          </h2>
          <p className="text-black/70 text-lg max-w-2xl mx-auto">
            Testing - can you see this green section? If yes, the issue is with the complex components.
          </p>
        </div>

        {/* Simple test content */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-black/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <button className="bg-black text-white px-4 py-2 rounded">
              Reports
            </button>
            <button className="bg-black/70 text-white px-4 py-2 rounded">
              Presentations  
            </button>
            <button className="bg-black/70 text-white px-4 py-2 rounded">
              Applications
            </button>
          </div>
          
          <div className="bg-white/20 rounded-xl p-6 h-64 flex items-center justify-center">
            <p className="text-black text-xl font-semibold">
              Portfolio content will go here
            </p>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-black text-sm">
            Portfolio data loaded: {PORTFOLIO_DATA.length} items
          </p>
        </div>
      </div>
    </section>
  );
}