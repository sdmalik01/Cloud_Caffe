'use client';
import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import MenuCard from './MenuCard';
import CategoryFilter from './CategoryFilter';
import ItemDetailModal from './ItemDetailModal';
import { getCategories, getItemsByCategory } from '@/lib/suggestionEngine';

export default function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const categories = getCategories();

  const filteredItems = useMemo(() => {
    return getItemsByCategory(activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu-section" className="py-16 px-4 sm:px-6">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-2"
        >
          <span
            className="text-sm font-medium text-accent tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            Our Menu
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mt-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Crafted with Passion
          </h2>
          <p
            className="text-text-muted mt-3 max-w-lg mx-auto"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Every item on our menu is handcrafted with premium ingredients and a whole lot of love.
          </p>
        </motion.div>
      </div>

      {/* Category Filter */}
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto mt-8">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <MenuCard
                key={item.id}
                item={item}
                index={index}
                onItemClick={setSelectedItem}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <span className="text-5xl mb-4 block">🔍</span>
            <p className="text-text-muted text-lg">No items found in this category</p>
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}
