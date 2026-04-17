'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/cartContext';
import { assignBadge } from '@/lib/badgeEngine';

export default function ItemDetailModal({ item, onClose }) {
  const { addItem } = useCart();

  if (!item) return null;

  const badge = assignBadge(item);

  const categoryEmojis = {
    hot_coffee: '☕',
    cold_coffee: '🧊',
    snacks: '🥐',
    desserts: '🍰',
    specials: '⭐',
  };
  
  const categoryColors = {
    hot_coffee: 'from-amber-800 via-amber-700 to-amber-900',
    cold_coffee: 'from-sky-700 via-sky-600 to-blue-800',
    snacks: 'from-orange-600 via-amber-500 to-yellow-700',
    desserts: 'from-pink-700 via-rose-600 to-pink-800',
    specials: 'from-purple-700 via-violet-600 to-indigo-800',
  };

  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-[480px] sm:max-h-[85vh] bg-white rounded-2xl z-50 overflow-hidden shadow-2xl flex flex-col"
            id="item-detail-modal"
          >
            <div className="relative h-[220px] bg-primary/10 overflow-hidden flex-shrink-0">
              <img 
                src={item.imageUrl} 
                alt={item.name}
                className="w-full h-full object-cover"
              />
              
              {badge && (
                <div className="absolute top-4 left-4">
                  <span className={`${badge.className} px-3 py-1.5 rounded-full text-xs font-bold shadow-lg`} style={{ fontFamily: 'var(--font-accent)' }}>
                    {badge.label}
                  </span>
                </div>
              )}

              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 bg-black/30 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/50 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto flex-1">
              <h2
                className="text-2xl font-bold text-primary mb-1"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {item.name}
              </h2>

              <p
                className="text-2xl font-bold text-accent mb-4"
                style={{ fontFamily: 'var(--font-accent)' }}
              >
                ₹{item.price.toFixed(2)}
              </p>

              <p
                className="text-sm text-text-muted leading-relaxed mb-6"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {item.description}
              </p>

              {/* Rating & Orders */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <span className="text-amber-500">★</span>
                  <span className="font-semibold text-sm text-primary">{item.rating}</span>
                </div>
                <span className="text-text-muted text-sm">{item.orderCount}+ orders</span>
              </div>

              {/* Dietary Tags */}
              {item.dietaryTags && item.dietaryTags.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-primary/60 uppercase tracking-wider mb-2" style={{ fontFamily: 'var(--font-accent)' }}>
                    Dietary Info
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.dietaryTags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Add to Cart */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  addItem(item);
                  onClose();
                }}
                className="w-full py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-base transition-colors shadow-lg cursor-pointer"
                style={{ fontFamily: 'var(--font-accent)' }}
                id="add-to-cart-modal-btn"
              >
                Add to Cart — ₹{item.price.toFixed(2)}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
