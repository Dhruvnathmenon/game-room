export interface BogusQuote {
  quote: string;
  author: string;
}

export const INITIAL_QUOTES: BogusQuote[] = [
  {
    quote: "Have you ever stopped to watch a bluebird drop from a tree, and take to the air? Me neither.",
    author: "Dhruv"
  },
  {
    quote: "It is what it is, until it isn't, and even then, it kind of still is.",
    author: "Dhruv"
  },
  {
    quote: "A river that forgets its bank is no longer water, but simply an ambitious puddle with momentum.",
    author: "A great man once said"
  },
  {
    quote: "If you stare into the microwave long enough, the microwave doesn't stare back. It just beeps aggressively at zero.",
    author: "Dhruv"
  },
  {
    quote: "Silence is the loudest sound in the universe, except for dropping a metal fork at 3:00 AM.",
    author: "Dhruv"
  },
  {
    quote: "Before you criticize someone, walk a mile in their shoes. That way, when you do criticize them, you're a mile away and you have their shoes.",
    author: "A great man once said"
  },
  {
    quote: "The door that is closed is merely a wall that had an identity crisis.",
    author: "Dhruv"
  },
  {
    quote: "Knowledge is knowing a tomato is a fruit. Wisdom is not putting it in a fruit salad. Philosophy is wondering if ketchup is a smoothie.",
    author: "A great man once said"
  },
  {
    quote: "Every passing second is a second that passed, unless you look at the clock backwards, in which case it is an illusion.",
    author: "Dhruv"
  },
  {
    quote: "Never put off until tomorrow what you can completely avoid doing altogether.",
    author: "Dhruv"
  },
  {
    quote: "When one door closes, another one opens. Your house is probably drafty or haunted.",
    author: "A great man once said"
  },
  {
    quote: "You cannot cross the ocean merely by staring at the water, but you can certainly get sunburned trying.",
    author: "Dhruv"
  },
  {
    quote: "The universe is under no obligation to make sense to you, and frankly, neither am I.",
    author: "Dhruv"
  },
  {
    quote: "If a tree falls in the forest and nobody is around to hear it, it still leaves a really inconvenient mess on the trail.",
    author: "A great man once said"
  },
  {
    quote: "To know that you know nothing is the beginning of wisdom. To admit that out loud in a trivia game is suicide.",
    author: "Dhruv"
  },
  {
    quote: "We don't see things as they are. We see things after opening our eyes and realizing our glasses are smudged.",
    author: "Dhruv"
  },
  {
    quote: "The journey of a thousand miles begins with a single step, followed immediately by regretting not taking an Uber.",
    author: "A great man once said"
  },
  {
    quote: "Do not follow where the path may lead. Go instead where there is no path and get poison ivy.",
    author: "Dhruv"
  },
  {
    quote: "Time is a flat circle, but a bagel is also a circle, and at least you can put cream cheese on a bagel.",
    author: "Dhruv"
  },
  {
    quote: "A bird in the hand is worth two in the bush, but neither of them knows how to fix a leaky faucet.",
    author: "A great man once said"
  }
];

const STORAGE_KEY = 'gamemates.quotes';

export function getCustomQuotes(): BogusQuote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function addCustomQuote(quote: string, author?: string): BogusQuote {
  const cleanQuote = quote.trim();
  const cleanAuthor = author?.trim() || (Math.random() < 0.6 ? "Dhruv" : "A great man once said");
  const newEntry: BogusQuote = { quote: cleanQuote, author: cleanAuthor };
  
  const existing = getCustomQuotes();
  const updated = [newEntry, ...existing];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    /* ignore */
  }
  return newEntry;
}

export function getAllQuotes(): BogusQuote[] {
  return [...getCustomQuotes(), ...INITIAL_QUOTES];
}
