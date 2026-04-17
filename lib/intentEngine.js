import chatbotConfig from '@/data/chatbotConfig.json';
import menuItems from '@/data/menuItems.json';

// Filler words to strip from user input
const FILLER_WORDS = [
  'please', 'can', 'you', 'i', 'want', 'would', 'like', 'me', 'the', 
  'a', 'an', 'is', 'are', 'do', 'does', 'tell', 'show', 'give', 
  'get', 'some', 'any', 'about', 'for', 'to', 'of', 'in', 'my',
  'your', 'have', 'has', 'what', 'which', 'could', 'should'
];

/**
 * Normalize user input: lowercase, strip punctuation, remove filler words
 */
function normalizeInput(input) {
  let normalized = input.toLowerCase().replace(/[^\w\s]/g, ' ').trim();
  return normalized;
}

/**
 * Tokenize input and extract meaningful keywords
 */
function extractTokens(input) {
  const normalized = normalizeInput(input);
  const tokens = normalized.split(/\s+/).filter(t => t.length > 1);
  return tokens;
}

/**
 * Score each intent based on keyword matches
 */
function scoreIntents(tokens, fullInput) {
  const scores = {};
  const normalizedFull = normalizeInput(fullInput);

  chatbotConfig.intents.forEach(intent => {
    let score = 0;
    intent.keywords.forEach(keyword => {
      // Check for multi-word keyword matches in full input
      if (keyword.includes(' ')) {
        if (normalizedFull.includes(keyword)) {
          score += 3; // Multi-word matches are weighted higher
        }
      } else {
        // Single word matches
        tokens.forEach(token => {
          if (token === keyword || token.includes(keyword) || keyword.includes(token)) {
            score += 1;
          }
        });
      }
    });
    if (score > 0) {
      scores[intent.name] = { score, intent };
    }
  });

  return scores;
}

/**
 * Get top items from menu sorted by orderCount
 */
function getTopItems(count = 3) {
  return [...menuItems]
    .filter(item => item.available)
    .sort((a, b) => b.orderCount - a.orderCount)
    .slice(0, count);
}

/**
 * Get bestseller item
 */
function getBestseller() {
  return [...menuItems]
    .filter(item => item.available)
    .sort((a, b) => b.orderCount - a.orderCount)[0];
}

/**
 * Inject dynamic data into response templates
 */
function injectDynamicData(template, intentName) {
  let response = template;

  if (intentName === 'menu.recommend' || intentName === 'menu.bestseller') {
    const topItems = getTopItems(3);
    if (intentName === 'menu.recommend') {
      response = response
        .replace('{item1}', topItems[0]?.name || 'Cappuccino')
        .replace('{price1}', topItems[0]?.price || '180')
        .replace('{item2}', topItems[1]?.name || 'Croissant')
        .replace('{price2}', topItems[1]?.price || '110')
        .replace('{item3}', topItems[2]?.name || 'Cold Brew')
        .replace('{price3}', topItems[2]?.price || '200');
    } else {
      const best = getBestseller();
      response = response
        .replace('{item}', best?.name || 'Cappuccino')
        .replace('{price}', best?.price || '180');
    }
  }

  return response;
}

/**
 * Determine which chip set to show after a response
 */
function getChipSet(intentName) {
  const chipMapping = {
    'menu.browse': 'postMenu',
    'menu.recommend': 'postRecommendation',
    'menu.bestseller': 'postRecommendation',
    'menu.cold': 'postRecommendation',
    'menu.hot': 'postRecommendation',
    'menu.budget': 'postMenu',
    'menu.dietary': 'postMenu',
    'menu.specials': 'postAction',
    'order.combo': 'postAction',
    'cafe.timings': 'postMenu',
    'greeting': 'initial',
    'thanks': 'initial'
  };

  const chipSetKey = chipMapping[intentName] || 'initial';
  return chatbotConfig.chipSets[chipSetKey] || chatbotConfig.chipSets.initial;
}

/**
 * Process a user message and return a response
 */
export function processMessage(userMessage) {
  const tokens = extractTokens(userMessage);
  const scores = scoreIntents(tokens, userMessage);

  // Find the winning intent
  let winningIntent = null;
  let maxScore = 0;

  Object.values(scores).forEach(({ score, intent }) => {
    if (score > maxScore) {
      maxScore = score;
      winningIntent = intent;
    }
  });

  // Check threshold
  if (!winningIntent || maxScore < 1) {
    return {
      text: chatbotConfig.fallbackResponse,
      chips: chatbotConfig.chipSets.initial,
      intent: 'fallback',
      items: []
    };
  }

  // Generate response
  const responseText = injectDynamicData(winningIntent.responseTemplate, winningIntent.name);
  const chips = winningIntent.followUpChips 
    ? winningIntent.followUpChips.map(label => ({ label, triggerText: label }))
    : getChipSet(winningIntent.name);

  // Attach relevant menu items for certain intents
  let items = [];
  if (['menu.recommend', 'menu.bestseller'].includes(winningIntent.name)) {
    items = getTopItems(3);
  } else if (winningIntent.name === 'menu.cold') {
    items = menuItems.filter(i => i.category === 'cold_coffee' && i.available).slice(0, 3);
  } else if (winningIntent.name === 'menu.hot') {
    items = menuItems.filter(i => i.category === 'hot_coffee' && i.available).slice(0, 3);
  } else if (winningIntent.name === 'menu.specials') {
    items = menuItems.filter(i => i.category === 'specials' && i.available).slice(0, 3);
  }

  return {
    text: responseText,
    chips,
    intent: winningIntent.name,
    items
  };
}

/**
 * Get initial chips for the chatbot
 */
export function getInitialChips() {
  return chatbotConfig.chipSets.initial;
}

/**
 * Get welcome message
 */
export function getWelcomeMessage() {
  return chatbotConfig.welcomeMessage;
}
