'use client';
import { motion } from 'framer-motion';

export default function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="sticky top-[56px] md:top-[64px] z-30 py-3 glass-light border-b border-primary/5" id="category-filter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              whileTap={{ scale: 0.95 }}
              className={`
                flex-shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium
                transition-all duration-200 cursor-pointer min-h-[44px]
                ${activeCategory === cat.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white/80 text-primary/70 hover:bg-secondary hover:text-primary border border-primary/10'
                }
              `}
              style={{ fontFamily: 'var(--font-accent)' }}
              id={`filter-${cat.id}`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.label}</span>
              <span className={`
                ml-1 text-xs px-1.5 py-0.5 rounded-full
                ${activeCategory === cat.id
                  ? 'bg-white/20 text-white'
                  : 'bg-primary/10 text-primary/60'
                }
              `}>
                {cat.count}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
