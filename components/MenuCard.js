'use client';
import { motion } from 'framer-motion';
import { useCart } from '@/lib/cartContext';
import { assignBadge } from '@/lib/badgeEngine';

export default function MenuCard({ item, index, onItemClick }) {
  const { addItem } = useCart();
  const badge = assignBadge(item);

  // Generate a color gradient for the placeholder based on item category
  const categoryColors = {
    hot_coffee: 'from-amber-800 via-amber-700 to-amber-900',
    cold_coffee: 'from-sky-700 via-sky-600 to-blue-800',
    snacks: 'from-orange-600 via-amber-500 to-yellow-700',
    desserts: 'from-pink-700 via-rose-600 to-pink-800',
    specials: 'from-purple-700 via-violet-600 to-indigo-800',
  };

  const categoryEmojis = {
    hot_coffee: '☕',
    cold_coffee: '🧊',
    snacks: '🥐',
    desserts: '🍰',
    specials: '⭐',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-white rounded-[16px] overflow-hidden cursor-pointer"
      style={{ boxShadow: 'var(--shadow-card)' }}
      onClick={() => onItemClick?.(item)}
      id={`menu-card-${item.id}`}
    >
      {/* Image Area */}
      <div className="relative h-[200px] overflow-hidden">
        <div className="absolute inset-0 bg-primary/10">
          <img 
            src={item.imageUrl} 
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        
        {/* Badge */}
        {badge && (
          <div className="absolute top-3 left-3 z-10">
            <span
              className={`${badge.className} px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-lg`}
              style={{ fontFamily: 'var(--font-accent)' }}
            >
              {badge.label}
            </span>
          </div>
        )}

        {/* Dietary tags */}
        {item.dietaryTags && item.dietaryTags.length > 0 && (
          <div className="absolute top-3 right-3 z-10 flex gap-1">
            {item.dietaryTags.slice(0, 2).map(tag => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-white/90 backdrop-blur-sm text-primary/70 text-[10px] font-medium rounded-full uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Hover overlay with Add to Cart */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-4">
          <motion.button
            initial={{ y: 10, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              addItem(item);
            }}
            className="px-5 py-2.5 bg-accent hover:bg-accent-light text-white rounded-full text-sm font-semibold shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 cursor-pointer"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            Add to Cart +
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Name */}
        <h3
          className="text-lg font-bold text-primary leading-tight line-clamp-2 mb-1"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {item.name}
        </h3>

        {/* Price */}
        <p
          className="text-base font-bold text-accent mb-2"
          style={{ fontFamily: 'var(--font-accent)' }}
        >
          ₹{item.price.toFixed(2)}
        </p>

        {/* Description */}
        <p
          className="text-[13px] text-text-muted leading-relaxed line-clamp-2"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {item.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-3">
          <span className="text-amber-500 text-sm">★</span>
          <span className="text-xs font-medium text-primary/60" style={{ fontFamily: 'var(--font-accent)' }}>
            {item.rating}
          </span>
          <span className="text-xs text-text-muted ml-1">
            ({item.orderCount}+ orders)
          </span>
        </div>
      </div>

      {/* Hover glow effect */}
      <div
        className="absolute inset-0 rounded-[16px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: 'var(--shadow-card-hover)' }}
      />
    </motion.div>
  );
}
