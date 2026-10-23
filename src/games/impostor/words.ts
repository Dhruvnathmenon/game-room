import type { WordPair } from './types';

export const WORD_PAIRS: WordPair[] = [
  // Pop Culture & Entertainment
  { id: 'pc-1', category: 'Pop Culture', wordA: 'Superman', wordB: 'Batman' },
  { id: 'pc-2', category: 'Pop Culture', wordA: 'Harry Potter', wordB: 'Lord of the Rings' },
  { id: 'pc-3', category: 'Pop Culture', wordA: 'Netflix', wordB: 'YouTube' },
  { id: 'pc-4', category: 'Pop Culture', wordA: 'Uno', wordB: 'Ludo' },
  { id: 'pc-5', category: 'Pop Culture', wordA: 'Marvel', wordB: 'DC' },
  { id: 'pc-6', category: 'Pop Culture', wordA: 'Instagram', wordB: 'TikTok' },
  { id: 'pc-7', category: 'Pop Culture', wordA: 'Minecraft', wordB: 'Roblox' },
  { id: 'pc-8', category: 'Pop Culture', wordA: 'Spider-Man', wordB: 'Iron Man' },
  { id: 'pc-9', category: 'Pop Culture', wordA: 'PlayStation', wordB: 'Xbox' },
  { id: 'pc-10', category: 'Pop Culture', wordA: 'Chess', wordB: 'Checkers' },

  // Food & Drinks
  { id: 'fd-1', category: 'Food & Drink', wordA: 'Coffee', wordB: 'Tea' },
  { id: 'fd-2', category: 'Food & Drink', wordA: 'Burger', wordB: 'Sandwich' },
  { id: 'fd-3', category: 'Food & Drink', wordA: 'Pizza', wordB: 'Pasta' },
  { id: 'fd-4', category: 'Food & Drink', wordA: 'Apple', wordB: 'Orange' },
  { id: 'fd-5', category: 'Food & Drink', wordA: 'Cake', wordB: 'Ice Cream' },
  { id: 'fd-6', category: 'Food & Drink', wordA: 'Butter', wordB: 'Cheese' },
  { id: 'fd-7', category: 'Food & Drink', wordA: 'Pancake', wordB: 'Waffle' },
  { id: 'fd-8', category: 'Food & Drink', wordA: 'Pepsi', wordB: 'Coca-Cola' },
  { id: 'fd-9', category: 'Food & Drink', wordA: 'Chocolate', wordB: 'Candy' },
  { id: 'fd-10', category: 'Food & Drink', wordA: 'Juice', wordB: 'Smoothie' },
  { id: 'fd-11', category: 'Food & Drink', wordA: 'Ketchup', wordB: 'Mayonnaise' },
  { id: 'fd-12', category: 'Food & Drink', wordA: 'Beer', wordB: 'Wine' },

  // Places & Travel
  { id: 'pl-1', category: 'Places', wordA: 'China', wordB: 'Japan' },
  { id: 'pl-2', category: 'Places', wordA: 'Beach', wordB: 'Desert' },
  { id: 'pl-3', category: 'Places', wordA: 'Hospital', wordB: 'Clinic' },
  { id: 'pl-4', category: 'Places', wordA: 'Library', wordB: 'Bookstore' },
  { id: 'pl-5', category: 'Places', wordA: 'Hotel', wordB: 'Resort' },
  { id: 'pl-6', category: 'Places', wordA: 'Airport', wordB: 'Train Station' },
  { id: 'pl-7', category: 'Places', wordA: 'Cinema', wordB: 'Theater' },
  { id: 'pl-8', category: 'Places', wordA: 'Paris', wordB: 'Rome' },
  { id: 'pl-9', category: 'Places', wordA: 'Gym', wordB: 'Stadium' },
  { id: 'pl-10', category: 'Places', wordA: 'School', wordB: 'College' },

  // Animals & Nature
  { id: 'an-1', category: 'Nature', wordA: 'Lion', wordB: 'Tiger' },
  { id: 'an-2', category: 'Nature', wordA: 'Cat', wordB: 'Dog' },
  { id: 'an-3', category: 'Nature', wordA: 'Sun', wordB: 'Moon' },
  { id: 'an-4', category: 'Nature', wordA: 'Ocean', wordB: 'River' },
  { id: 'an-5', category: 'Nature', wordA: 'Rain', wordB: 'Snow' },
  { id: 'an-6', category: 'Nature', wordA: 'Mountain', wordB: 'Hill' },
  { id: 'an-7', category: 'Nature', wordA: 'Dolphin', wordB: 'Whale' },
  { id: 'an-8', category: 'Nature', wordA: 'Horse', wordB: 'Donkey' },
  { id: 'an-9', category: 'Nature', wordA: 'Eagle', wordB: 'Hawk' },
  { id: 'an-10', category: 'Nature', wordA: 'Forest', wordB: 'Jungle' },

  // Everyday Objects & Tools
  { id: 'ob-1', category: 'Objects', wordA: 'Pen', wordB: 'Pencil' },
  { id: 'ob-2', category: 'Objects', wordA: 'Guitar', wordB: 'Violin' },
  { id: 'ob-3', category: 'Objects', wordA: 'Gold', wordB: 'Silver' },
  { id: 'ob-4', category: 'Objects', wordA: 'Blanket', wordB: 'Pillow' },
  { id: 'ob-5', category: 'Objects', wordA: 'Sunglasses', wordB: 'Glasses' },
  { id: 'ob-6', category: 'Objects', wordA: 'Knife', wordB: 'Scissors' },
  { id: 'ob-7', category: 'Objects', wordA: 'Watch', wordB: 'Clock' },
  { id: 'ob-8', category: 'Objects', wordA: 'Mirror', wordB: 'Window' },
  { id: 'ob-9', category: 'Objects', wordA: 'Soap', wordB: 'Shampoo' },
  { id: 'ob-10', category: 'Objects', wordA: 'Fork', wordB: 'Spoon' },
  { id: 'ob-11', category: 'Objects', wordA: 'Candle', wordB: 'Flashlight' },
  { id: 'ob-12', category: 'Objects', wordA: 'Ring', wordB: 'Necklace' },

  // Transport
  { id: 'tr-1', category: 'Transport', wordA: 'Airplane', wordB: 'Helicopter' },
  { id: 'tr-2', category: 'Transport', wordA: 'Train', wordB: 'Subway' },
  { id: 'tr-3', category: 'Transport', wordA: 'Bicycle', wordB: 'Motorcycle' },
  { id: 'tr-4', category: 'Transport', wordA: 'Ship', wordB: 'Boat' },
  { id: 'tr-5', category: 'Transport', wordA: 'Taxi', wordB: 'Bus' }
];

export const CATEGORIES = [
  'All',
  'Food & Drink',
  'Pop Culture',
  'Places',
  'Nature',
  'Objects',
  'Transport'
];

export function getRandomWordPair(category?: string, excludeIds: string[] = []): WordPair {
  let pool = WORD_PAIRS.filter((p) => !excludeIds.includes(p.id));
  if (category && category !== 'All') {
    const filtered = pool.filter((p) => p.category === category);
    if (filtered.length > 0) pool = filtered;
  }
  if (pool.length === 0) pool = WORD_PAIRS;
  return pool[Math.floor(Math.random() * pool.length)];
}
