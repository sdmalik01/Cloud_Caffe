import menuItems from '@/data/menuItems.json';

/**
 * AI Badge Assignment Rules:
 * Priority: New > Chef's Pick > Trending > Popular
 * Maximum 1 badge per item
 */

// Calculate the top 10% threshold by orderCount
function getPopularThreshold() {
  const sorted = [...menuItems].sort((a, b) => b.orderCount - a.orderCount);
  const topIndex = Math.ceil(sorted.length * 0.1);
  return sorted[topIndex - 1]?.orderCount || 0;
}

/**
 * Assign a badge to a menu item
 * Returns: { type, label, className } or null
 */
export function assignBadge(item) {
  // Priority 1: New items (added within last 14 days)
  if (item.isNew) {
    return {
      type: 'new',
      label: 'New ✨',
      className: 'badge-new'
    };
  }

  // Priority 2: Chef's Pick (manually assigned)
  if (item.isChefsPick) {
    return {
      type: 'chefs-pick',
      label: "Chef's Pick 👨‍🍳",
      className: 'badge-chefs-pick'
    };
  }

  // Priority 3: Trending (>20% increase in orderCount - simulated for MVP)
  // For MVP, we consider items with orderCount between 350-450 as trending
  if (item.orderCount >= 350 && item.orderCount <= 450) {
    return {
      type: 'trending',
      label: 'Trending 📈',
      className: 'badge-trending'
    };
  }

  // Priority 4: Popular (top 10% by orderCount)
  const threshold = getPopularThreshold();
  if (item.orderCount >= threshold) {
    return {
      type: 'popular',
      label: 'Popular 🔥',
      className: 'badge-popular'
    };
  }

  return null;
}

/**
 * Assign badges to all menu items
 */
export function assignAllBadges(items) {
  return items.map(item => ({
    ...item,
    badge: assignBadge(item)
  }));
}
