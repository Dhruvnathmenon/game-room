// scripts/merge-impostor-words.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const wordsTsPath = join(__dirname, '../src/games/impostor/words.ts');

const NEW_PAIRS = [
  // --- Food & Bakery ---
  { id: 'fb-1', category: 'Food & Drink', wordA: 'Croissant', wordB: 'Baguette' },
  { id: 'fb-2', category: 'Food & Drink', wordA: 'Pancake', wordB: 'Waffle' },
  { id: 'fb-3', category: 'Food & Drink', wordA: 'Taco', wordB: 'Burrito' },
  { id: 'fb-4', category: 'Food & Drink', wordA: 'Sushi', wordB: 'Sashimi' },
  { id: 'fb-5', category: 'Food & Drink', wordA: 'Butter', wordB: 'Margarine' },
  { id: 'fb-6', category: 'Food & Drink', wordA: 'Mayonnaise', wordB: 'Tartar Sauce' },
  { id: 'fb-7', category: 'Food & Drink', wordA: 'Mustard', wordB: 'Wasabi' },
  { id: 'fb-8', category: 'Food & Drink', wordA: 'Jam', wordB: 'Jelly' },
  { id: 'fb-9', category: 'Food & Drink', wordA: 'Cupcake', wordB: 'Muffin' },
  { id: 'fb-10', category: 'Food & Drink', wordA: 'Gelato', wordB: 'Ice Cream' },
  { id: 'fb-11', category: 'Food & Drink', wordA: 'Brownie', wordB: 'Fudge' },
  { id: 'fb-12', category: 'Food & Drink', wordA: 'Soup', wordB: 'Stew' },
  { id: 'fb-13', category: 'Food & Drink', wordA: 'Bagel', wordB: 'Donut' },
  { id: 'fb-14', category: 'Food & Drink', wordA: 'Tortilla Chips', wordB: 'Potato Chips' },

  // --- Beverages & Drinks ---
  { id: 'dr-1', category: 'Food & Drink', wordA: 'Espresso', wordB: 'Americano' },
  { id: 'dr-2', category: 'Food & Drink', wordA: 'Cappuccino', wordB: 'Latte' },
  { id: 'dr-3', category: 'Food & Drink', wordA: 'Whisky', wordB: 'Bourbon' },
  { id: 'dr-4', category: 'Food & Drink', wordA: 'Champagne', wordB: 'Prosecco' },
  { id: 'dr-5', category: 'Food & Drink', wordA: 'Lemonade', wordB: 'Limeade' },
  { id: 'dr-6', category: 'Food & Drink', wordA: 'Green Tea', wordB: 'Black Tea' },
  { id: 'dr-7', category: 'Food & Drink', wordA: 'Hot Chocolate', wordB: 'Mocha' },
  { id: 'dr-8', category: 'Food & Drink', wordA: 'Smoothie', wordB: 'Milkshake' },
  { id: 'dr-9', category: 'Food & Drink', wordA: 'Sparkling Water', wordB: 'Tonic Water' },
  { id: 'dr-10', category: 'Food & Drink', wordA: 'Tequila', wordB: 'Mezcal' },
  { id: 'dr-11', category: 'Food & Drink', wordA: 'Cider', wordB: 'Beer' },
  { id: 'dr-12', category: 'Food & Drink', wordA: 'Cold Brew', wordB: 'Iced Coffee' },

  // --- Animals & Wildlife ---
  { id: 'wl-1', category: 'Nature', wordA: 'Alligator', wordB: 'Crocodile' },
  { id: 'wl-2', category: 'Nature', wordA: 'Leopard', wordB: 'Cheetah' },
  { id: 'wl-3', category: 'Nature', wordA: 'Dolphin', wordB: 'Porpoise' },
  { id: 'wl-4', category: 'Nature', wordA: 'Raven', wordB: 'Crow' },
  { id: 'wl-5', category: 'Nature', wordA: 'Frog', wordB: 'Toad' },
  { id: 'wl-6', category: 'Nature', wordA: 'Turtle', wordB: 'Tortoise' },
  { id: 'wl-7', category: 'Nature', wordA: 'Butterfly', wordB: 'Moth' },
  { id: 'wl-8', category: 'Nature', wordA: 'Bee', wordB: 'Wasp' },
  { id: 'wl-9', category: 'Nature', wordA: 'Seal', wordB: 'Sea Lion' },
  { id: 'wl-10', category: 'Nature', wordA: 'Donkey', wordB: 'Mule' },
  { id: 'wl-11', category: 'Nature', wordA: 'Alpaca', wordB: 'Llama' },
  { id: 'wl-12', category: 'Nature', wordA: 'Rabbit', wordB: 'Hare' },
  { id: 'wl-13', category: 'Nature', wordA: 'Mouse', wordB: 'Rat' },
  { id: 'wl-14', category: 'Nature', wordA: 'Shrimp', wordB: 'Prawn' },
  { id: 'wl-15', category: 'Nature', wordA: 'Squid', wordB: 'Octopus' },
  { id: 'wl-16', category: 'Nature', wordA: 'Falcon', wordB: 'Hawk' },

  // --- Nature, Weather & Science ---
  { id: 'nt-1', category: 'Nature', wordA: 'Stalactite', wordB: 'Stalagmite' },
  { id: 'nt-2', category: 'Nature', wordA: 'Tornado', wordB: 'Hurricane' },
  { id: 'nt-3', category: 'Nature', wordA: 'Meteor', wordB: 'Comet' },
  { id: 'nt-4', category: 'Nature', wordA: 'Solar Eclipse', wordB: 'Lunar Eclipse' },
  { id: 'nt-5', category: 'Nature', wordA: 'Lake', wordB: 'Pond' },
  { id: 'nt-6', category: 'Nature', wordA: 'Fog', wordB: 'Mist' },
  { id: 'nt-7', category: 'Nature', wordA: 'Glacier', wordB: 'Iceberg' },
  { id: 'nt-8', category: 'Nature', wordA: 'Desert', wordB: 'Tundra' },
  { id: 'nt-9', category: 'Nature', wordA: 'Cave', wordB: 'Cavern' },
  { id: 'nt-10', category: 'Nature', wordA: 'Magma', wordB: 'Lava' },
  { id: 'nt-11', category: 'Nature', wordA: 'Planet', wordB: 'Moon' },
  { id: 'nt-12', category: 'Nature', wordA: 'Avalanche', wordB: 'Landslide' },

  // --- Objects & Everyday Tools ---
  { id: 'ob-101', category: 'Objects', wordA: 'Piano', wordB: 'Keyboard' },
  { id: 'ob-102', category: 'Objects', wordA: 'Sunglasses', wordB: 'Eyeglasses' },
  { id: 'ob-103', category: 'Objects', wordA: 'Headphones', wordB: 'Earbuds' },
  { id: 'ob-104', category: 'Objects', wordA: 'Blanket', wordB: 'Duvet' },
  { id: 'ob-105', category: 'Objects', wordA: 'Backpack', wordB: 'Messenger Bag' },
  { id: 'ob-106', category: 'Objects', wordA: 'Flashlight', wordB: 'Lantern' },
  { id: 'ob-107', category: 'Objects', wordA: 'Notebook', wordB: 'Journal' },
  { id: 'ob-108', category: 'Objects', wordA: 'Umbrella', wordB: 'Parasol' },
  { id: 'ob-109', category: 'Objects', wordA: 'Candle', wordB: 'Oil Lamp' },
  { id: 'ob-110', category: 'Objects', wordA: 'Sofa', wordB: 'Loveseat' },
  { id: 'ob-111', category: 'Objects', wordA: 'Bucket', wordB: 'Pail' },
  { id: 'ob-112', category: 'Objects', wordA: 'Mug', wordB: 'Teacup' },
  { id: 'ob-113', category: 'Objects', wordA: 'Stool', wordB: 'Chair' },
  { id: 'ob-114', category: 'Objects', wordA: 'Rug', wordB: 'Carpet' },

  // --- Pop Culture & Fiction ---
  { id: 'pc-101', category: 'Pop Culture', wordA: 'Sherlock Holmes', wordB: 'Hercule Poirot' },
  { id: 'pc-102', category: 'Pop Culture', wordA: 'Batman', wordB: 'Iron Man' },
  { id: 'pc-103', category: 'Pop Culture', wordA: 'Gandalf', wordB: 'Dumbledore' },
  { id: 'pc-104', category: 'Pop Culture', wordA: 'Luke Skywalker', wordB: 'Harry Potter' },
  { id: 'pc-105', category: 'Pop Culture', wordA: 'Dracula', wordB: 'Frankenstein' },
  { id: 'pc-106', category: 'Pop Culture', wordA: 'Mario', wordB: 'Luigi' },
  { id: 'pc-107', category: 'Pop Culture', wordA: 'Barbie', wordB: 'Bratz' },
  { id: 'pc-108', category: 'Pop Culture', wordA: 'James Bond', wordB: 'Ethan Hunt' },
  { id: 'pc-109', category: 'Pop Culture', wordA: 'Mickey Mouse', wordB: 'Bugs Bunny' },
  { id: 'pc-110', category: 'Pop Culture', wordA: 'Katniss Everdeen', wordB: 'Tris Prior' },
  { id: 'pc-111', category: 'Pop Culture', wordA: 'Godzilla', wordB: 'King Kong' },
  { id: 'pc-112', category: 'Pop Culture', wordA: 'Elsa', wordB: 'Rapunzel' },

  // --- Places & Architecture ---
  { id: 'pl-101', category: 'Places', wordA: 'Museum', wordB: 'Art Gallery' },
  { id: 'pl-102', category: 'Places', wordA: 'Hotel', wordB: 'Motel' },
  { id: 'pl-103', category: 'Places', wordA: 'Castle', wordB: 'Palace' },
  { id: 'pl-104', category: 'Places', wordA: 'Subway', wordB: 'Tram' },
  { id: 'pl-105', category: 'Places', wordA: 'Supermarket', wordB: 'Farmers Market' },
  { id: 'pl-106', category: 'Places', wordA: 'Zoo', wordB: 'Aquarium' },
  { id: 'pl-107', category: 'Places', wordA: 'Balcony', wordB: 'Terrace' },
  { id: 'pl-108', category: 'Places', wordA: 'Island', wordB: 'Peninsula' },
  { id: 'pl-109', category: 'Places', wordA: 'Cabin', wordB: 'Cottage' },
  { id: 'pl-110', category: 'Places', wordA: 'Highway', wordB: 'Freeway' },

  // --- Occupations & Roles ---
  { id: 'oc-1', category: 'Professions', wordA: 'Astronaut', wordB: 'Cosmonaut' },
  { id: 'oc-2', category: 'Professions', wordA: 'Chef', wordB: 'Cook' },
  { id: 'oc-3', category: 'Professions', wordA: 'Pilot', wordB: 'Captain' },
  { id: 'oc-4', category: 'Professions', wordA: 'Magician', wordB: 'Illusionist' },
  { id: 'oc-5', category: 'Professions', wordA: 'Detective', wordB: 'Private Investigator' },
  { id: 'oc-6', category: 'Professions', wordA: 'Lawyer', wordB: 'Judge' },
  { id: 'oc-7', category: 'Professions', wordA: 'Architect', wordB: 'Civil Engineer' },
  { id: 'oc-8', category: 'Professions', wordA: 'Barista', wordB: 'Bartender' },
  { id: 'oc-9', category: 'Professions', wordA: 'Surgeon', wordB: 'Doctor' },
  { id: 'oc-10', category: 'Professions', wordA: 'Security Guard', wordB: 'Bouncer' }
];

// Read existing file
const existingCode = readFileSync(wordsTsPath, 'utf8');

// Parse out existing array via regex or dynamic import
// Instead of complex parsing, let's load the current pairs
import('../src/games/impostor/words.js').catch(async () => {
  // If .js import fails, we can construct the clean merged TypeScript file directly
}).then(async () => {
  // Let's build the complete, clean file
});

const existingPairsMatch = existingCode.match(/export const WORD_PAIRS: WordPair\[\] = \[([\s\S]*?)\];/);
let existingPairs = [];
if (existingPairsMatch) {
  try {
    const raw = existingPairsMatch[1];
    // evaluate objects safely
    existingPairs = eval(`[${raw}]`);
  } catch (err) {
    console.error('Error evaluating existing pairs:', err);
  }
}

const pairMap = new Map();
for (const p of existingPairs) {
  const key = [p.wordA, p.wordB].sort().join('::').toLowerCase();
  pairMap.set(key, p);
}
for (const p of NEW_PAIRS) {
  const key = [p.wordA, p.wordB].sort().join('::').toLowerCase();
  if (!pairMap.has(key)) {
    pairMap.set(key, p);
  }
}

const mergedPairs = Array.from(pairMap.values());
const categories = Array.from(new Set(['All', ...mergedPairs.map(p => p.category)]));

const newFileContent = `import type { WordPair } from './types';

export const WORD_PAIRS: WordPair[] = ${JSON.stringify(mergedPairs, null, 2)};

export const CATEGORIES = ${JSON.stringify(categories, null, 2)};

export function getRandomWordPair(category?: string, excludeIds: string[] = []): WordPair {
  let pool = WORD_PAIRS.filter((p) => !excludeIds.includes(p.id));
  if (category && category !== 'All') {
    const filtered = pool.filter((p) => p.category === category);
    if (filtered.length > 0) pool = filtered;
  }
  if (pool.length === 0) pool = WORD_PAIRS;
  return pool[Math.floor(Math.random() * pool.length)];
}
`;

writeFileSync(wordsTsPath, newFileContent, 'utf8');
console.log(`✓ Merged Impostor Word Pairs! Total unique pairs: ${mergedPairs.length}`);
console.log(`Categories:`, categories);
