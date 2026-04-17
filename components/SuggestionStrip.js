'use client';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '@/lib/cartContext';
import { assignBadge } from '@/lib/badgeEngine';

function MiniCard({ item }) {
  const { addItem } = useCart();
  const badge = assignBadge(item);

  const categoryColors = {
    hot_coffee: 'from-amber-800 to-amber-900',
    cold_coffee: 'from-sky-700 to-blue-800',
    snacks: 'from-orange-600 to-yellow-700',
    desserts: 'from-pink-700 to-pink-800',
    specials: 'from-purple-700 to-indigo-800',
  };

  const categoryEmojis = {
    hot_coffee: '☕',
    cold_coffee: '🧊',
    snacks: '🥐',
    desserts: '🍰',
    specials: '⭐',
  };

  return (
    <div className="flex-shrink-0 w-[200px] bg-white rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg" style={{ boxShadow: 'var(--shadow-card)' }}>
      <div className="relative h-[120px] bg-primary/10 overflow-hidden">
        <img 
          src={item.imageUrl} 
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {badge && (
          <span className={`absolute top-2 left-2 ${badge.className} px-2 py-0.5 rounded-full text-[10px] font-bold`}>
            {badge.label}
          </span>
        )}
      </div>
      <div className="p-3">
        <h4 className="text-sm font-bold text-primary truncate" style={{ fontFamily: 'var(--font-display)' }}>
          {item.name}
        </h4>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-sm font-bold text-accent" style={{ fontFamily: 'var(--font-accent)' }}>
            ₹{item.price}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); addItem(item); }}
            className="w-7 h-7 bg-primary/10 hover:bg-accent text-primary hover:text-white rounded-full flex items-center justify-center transition-all duration-200 text-lg cursor-pointer"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SuggestionStrip({ title, subtitle, items, icon = '✨' }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction * 220,
        behavior: 'smooth',
      });
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-2">
              <motion.span
                animate={{ opacity: [1, 0.5, 1], scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-lg"
              >
                {icon}
              </motion.span>
              <h3
                className="text-xl sm:text-2xl font-bold text-primary"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {title}
              </h3>
            </div>
            {subtitle && (
              <p className="text-sm text-text-muted mt-0.5" style={{ fontFamily: 'var(--font-body)' }}>
                {subtitle}
              </p>
            )}
          </div>

          {/* Desktop Navigation Arrows */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll(-1)}
              className="w-9 h-9 rounded-full bg-white border border-primary/10 flex items-center justify-center hover:bg-secondary transition-colors text-primary/60 hover:text-primary cursor-pointer"
              aria-label="Scroll left"
            >
              ←
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-9 h-9 rounded-full bg-white border border-primary/10 flex items-center justify-center hover:bg-secondary transition-colors text-primary/60 hover:text-primary cursor-pointer"
              aria-label="Scroll right"
            >
              →
            </button>
          </div>
        </div>

        {/* Scrollable Cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {items.map((item) => (
            <div key={item.id} className="snap-start">
              <MiniCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
