import menuItems from '@/data/menuItems.json';

/**
 * Get time segment based on current hour
 */
function getTimeSegment() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 15) return 'midday';
  if (hour >= 15 && hour < 19) return 'evening';
  return 'night';
}

/**
 * Time-based suggestion config
 */
const TIME_CONFIG = {
  morning: {
    title: 'Good Morning! ☀️',
    subtitle: 'Wake up with our fresh brews',
    categories: ['hot_coffee', 'snacks'],
    preferredItems: ['hc-001', 'hc-002', 'hc-003', 'hc-005', 'sn-001', 'sn-002']
  },
  midday: {
    title: 'Afternoon Fuel ⚡',
    subtitle: 'Cool down and recharge',
    categories: ['cold_coffee', 'snacks'],
    preferredItems: ['cc-001', 'cc-002', 'cc-004', 'sn-003', 'sn-004']
  },
  evening: {
    title: 'Unwind Time 🌅',
    subtitle: 'Sweet treats & iced drinks',
    categories: ['cold_coffee', 'desserts'],
    preferredItems: ['cc-003', 'cc-004', 'ds-001', 'ds-002', 'ds-005']
  },
  night: {
    title: 'Wind Down 🌙',
    subtitle: 'Comfort drinks & desserts',
    categories: ['hot_coffee', 'desserts'],
    preferredItems: ['hc-006', 'hc-005', 'ds-003', 'ds-004', 'ds-002']
  }
};

/**
 * Get time-based suggestions
 */
export function getTimeSuggestions() {
  const segment = getTimeSegment();
  const config = TIME_CONFIG[segment];

  const items = config.preferredItems
    .map(id => menuItems.find(item => item.id === id))
    .filter(item => item && item.available);

  return {
    title: config.title,
    subtitle: config.subtitle,
    items: items.slice(0, 5),
    segment
  };
}

/**
 * Get trending items (highest orderCount)
 */
export function getTrendingItems(count = 5) {
  return [...menuItems]
    .filter(item => item.available)
    .sort((a, b) => b.orderCount - a.orderCount)
    .slice(0, count);
}

/**
 * Get recommended items (highest rated)
 */
export function getRecommendedItems(count = 5) {
  return [...menuItems]
    .filter(item => item.available)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, count);
}

/**
 * Get items by category
 */
export function getItemsByCategory(category) {
  if (category === 'all') return menuItems.filter(item => item.available);
  return menuItems.filter(item => item.category === category && item.available);
}

/**
 * Get all available categories with counts
 */
export function getCategories() {
  const categories = [
    { id: 'all', label: 'All Items', icon: '✨' },
    { id: 'hot_coffee', label: 'Hot Coffee', icon: '☕' },
    { id: 'cold_coffee', label: 'Cold Coffee', icon: '🧊' },
    { id: 'snacks', label: 'Snacks', icon: '🥐' },
    { id: 'desserts', label: 'Desserts', icon: '🍰' },
    { id: 'specials', label: 'Specials', icon: '⭐' }
  ];

  return categories.map(cat => ({
    ...cat,
    count: cat.id === 'all'
      ? menuItems.filter(i => i.available).length
      : menuItems.filter(i => i.category === cat.id && i.available).length
  }));
}

/**
 * Search menu items
 */
export function searchItems(query) {
  const q = query.toLowerCase();
  return menuItems.filter(item =>
    item.available && (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.dietaryTags.some(tag => tag.toLowerCase().includes(q))
    )
  );
}
