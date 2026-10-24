import type { RolecallCategory, RoleItem } from './types';

export const ROLECALL_CATEGORIES: RolecallCategory[] = [
  // --- Category 1: Kitchen Appliances ---
  {
    id: 'kitchen-appliances',
    name: 'Kitchen Appliances',
    prompt: 'If our group was stuck in a kitchen, which appliance are you?',
    roles: [
      {
        id: 'ka-1',
        title: 'The Air Fryer',
        definition: 'Loud, hyped up by everyone, pretends to do everything, actually just cooks things fast.',
        emoji: '🍟'
      },
      {
        id: 'ka-2',
        title: 'The Microwave',
        definition: 'Chaotic energy, makes a lot of noise, heats things unevenly, turns off 1 second early for drama.',
        emoji: '⏲️'
      },
      {
        id: 'ka-3',
        title: 'The Fancy Espresso Machine',
        definition: 'Extremely high maintenance, costs way too much to keep happy, but produces top-tier results when in a good mood.',
        emoji: '☕'
      },
      {
        id: 'ka-4',
        title: 'The Cast-Iron Skillet',
        definition: 'Old school, refuses to use soap, indestructible, gets hotter the longer you argue with them.',
        emoji: '🍳'
      },
      {
        id: 'ka-5',
        title: 'The Ice Cream Maker',
        definition: 'Sits in the closet 364 days a year; comes out once for a wild party and then immediately disappears again.',
        emoji: '🍨'
      },
      {
        id: 'ka-6',
        title: 'The Junk Drawer',
        definition: 'Technically not an appliance, but holds all the random chaos, dead batteries, and secrets keeping the room together.',
        emoji: '🗄️'
      },
      {
        id: 'ka-7',
        title: 'The Blender',
        definition: 'Takes three fine ideas, chops them at 10,000 RPM, and turns the entire conversation into smoothies.',
        emoji: '🥤'
      },
      {
        id: 'ka-8',
        title: 'The Toaster',
        definition: 'Unpredictable. You set it to 2, nothing happens; you set it to 3, absolute scorched-earth chaos.',
        emoji: '🍞'
      },
      {
        id: 'ka-9',
        title: 'The Slow Cooker',
        definition: 'Takes 8 hours to get the point across, but when they finally speak, it is an absolute masterpiece.',
        emoji: '🍲'
      },
      {
        id: 'ka-10',
        title: 'The Dishwasher',
        definition: 'Quietly cleaning up everyone else’s emotional messes while making a low humming noise.',
        emoji: '🧼'
      }
    ]
  },

  // --- Category 2: Fantasy RPG Party Members ---
  {
    id: 'fantasy-rpg',
    name: 'Fantasy RPG Party Members',
    prompt: 'Who are we when we enter the dungeon?',
    roles: [
      {
        id: 'rpg-1',
        title: 'The AFK Wizard',
        definition: 'Has incredible power but spends half the battle looking up spell rules or distracted by their phone.',
        emoji: '🧙'
      },
      {
        id: 'rpg-2',
        title: 'The Chaos-Gremlin Rogue',
        definition: 'Steals random items from NPCs, triggers every trap on purpose "for the plot," and somehow survives.',
        emoji: '🗡️'
      },
      {
        id: 'rpg-3',
        title: 'The Over-Prepared Paladin',
        definition: 'Has a 40-page backstory, lectures everyone on moral alignment, and brought 50 health potions nobody uses.',
        emoji: '🛡️'
      },
      {
        id: 'rpg-4',
        title: 'The Bard Who Flirts with Traps',
        definition: 'Tries to talk their way out of physical combat, charm door locks, and reason with mimic chests.',
        emoji: '🪕'
      },
      {
        id: 'rpg-5',
        title: 'The Tank Who Forgets Their Shield',
        definition: 'Runs headfirst into combat shouting, takes 90% of the group damage, and asks "Wait, what are we doing?"',
        emoji: '⚔️'
      },
      {
        id: 'rpg-6',
        title: 'The Necromancer HR Rep',
        definition: 'Keeps bringing back old, dead arguments from three months ago just to win a minor dispute.',
        emoji: '💀'
      },
      {
        id: 'rpg-7',
        title: 'The Loot Goblin',
        definition: 'Does not fight, does not heal, but somehow walks out of the dungeon with 4,000 gold and three shiny rocks.',
        emoji: '💎'
      },
      {
        id: 'rpg-8',
        title: 'The Level 1 Villager',
        definition: 'How did they get here? No gear, no spells, just vibes and sheer panic.',
        emoji: '🧑‍🌾'
      },
      {
        id: 'rpg-9',
        title: 'The Potion Hoarder',
        definition: 'Refuses to use healing items because "they might need them later," dies with full inventory.',
        emoji: '🧪'
      },
      {
        id: 'rpg-10',
        title: 'The Dungeon Master’s Pet',
        definition: 'Always rolls suspiciously well, gets the legendary loot, and nods politely at the lore.',
        emoji: '👑'
      }
    ]
  },

  // --- Category 3: Airport & Airline Travelers ---
  {
    id: 'airport-travelers',
    name: 'Airport & Airline Travelers',
    prompt: 'Who are you at Terminal 3 at 5:00 AM?',
    roles: [
      {
        id: 'air-1',
        title: 'The 3-Hour-Early Gate Lurker',
        definition: 'Sitting at the gate before the plane from the previous flight has even landed.',
        emoji: '💺'
      },
      {
        id: 'air-2',
        title: 'The TSA Barefoot Sprinter',
        definition: 'Packed 4 minutes before leaving for the airport, running through security holding up their pants.',
        emoji: '🏃'
      },
      {
        id: 'air-3',
        title: 'The Duty-Free Perfume Hazard',
        definition: 'Tests 14 distinct colognes/perfumes in 5 minutes, leaves a lethal scent cloud behind them.',
        emoji: '💨'
      },
      {
        id: 'air-4',
        title: 'The Mechanical Keyboard Flyer',
        definition: 'Pulls out a full setup at the airport bar, aggressively typing an email that could have been a text.',
        emoji: '💻'
      },
      {
        id: 'air-5',
        title: 'The In-Flight Movie Cryer',
        definition: 'Sopping wet tears in seat 14B watching a G-rated animated movie about a lost puppy.',
        emoji: '🥺'
      },
      {
        id: 'air-6',
        title: 'The Overhead Bin Dominator',
        definition: 'Brings two full-sized suitcases, a winter jacket, and a pizza box, then claims three entire bins.',
        emoji: '🧳'
      },
      {
        id: 'air-7',
        title: 'The First-Class Curtain Peeper',
        definition: 'Stares longingly through the curtain at the free champagne while eating a squished granola bar.',
        emoji: '👀'
      },
      {
        id: 'air-8',
        title: 'The Boarding Group 1 Imposter',
        definition: 'Holds a Group 6 ticket, but stands directly in front of the gate entrance when Group 1 is called.',
        emoji: '🎫'
      },
      {
        id: 'air-9',
        title: 'The Neck Pillow Overachiever',
        definition: 'Already wearing the memory foam neck pillow, eye mask, and noise-canceling headphones in the parking garage.',
        emoji: '😴'
      },
      {
        id: 'air-10',
        title: 'The Emergency Exit Hero',
        definition: 'Looks the flight attendant in the eye, nods with grave solemnity: "I am ready for the responsibility."',
        emoji: '🚪'
      }
    ]
  },

  // --- Frankenstein Hybrid 1: Sci-Fi Space Operations + Fast Food Chains ---
  {
    id: 'frankenstein-scifi-fastfood',
    name: 'Sci-Fi Space Ops × Fast Food',
    prompt: 'Which interstellar fast-food outpost are you commanding?',
    isFrankenstein: true,
    roles: [
      {
        id: 'ff-1',
        title: 'The Cyberpunk Taco Bell',
        definition: 'Fast, chaotic, delivers late-night solutions at lightspeed, but leaves long-term structural damage.',
        emoji: '🌮'
      },
      {
        id: 'ff-2',
        title: 'The Orbital McDonald’s',
        definition: 'Classic, reliable, but the main equipment (ice cream machine/hyperdrive) is broken 80% of the time.',
        emoji: '🍔'
      },
      {
        id: 'ff-3',
        title: 'The Gourmet Space-Bistro',
        definition: 'Over-explains every simple task, takes 45 minutes to answer a basic question, charges double for vibes.',
        emoji: '🥂'
      },
      {
        id: 'ff-4',
        title: 'The Drive-Thru Fighter Pilot',
        definition: 'Always in a rush, cuts people off in traffic, yells orders through static, leaves immediately.',
        emoji: '🚀'
      },
      {
        id: 'ff-5',
        title: 'The Deep-Fried Hyperdrive',
        definition: 'Nobody knows how it works or what grease is inside, but it shoots the crew across the galaxy instantly.',
        emoji: '🍟'
      },
      {
        id: 'ff-6',
        title: 'The Secret Sauce Smuggler',
        definition: 'Hoards information and extra dipping cups like precious intergalactic contraband.',
        emoji: '🥫'
      },
      {
        id: 'ff-7',
        title: 'The 3AM Space Drive-In',
        definition: 'Where all bad decisions in this universe originate, yet everyone ends up here anyway.',
        emoji: '🌌'
      },
      {
        id: 'ff-8',
        title: 'The Freeze-Dried Milkshake',
        definition: 'Tastes like sweet nostalgia, completely devoid of nutritional value, but 100% essential for morale.',
        emoji: '🥤'
      },
      {
        id: 'ff-9',
        title: 'The Cosmic Waffle House',
        definition: 'Open through meteor showers, supernova blasts, and alien invasions. Ready to throw hands with anyone.',
        emoji: '🧇'
      },
      {
        id: 'ff-10',
        title: 'The Vending Machine on Mars',
        definition: 'Solitary, unbothered, takes your currency, drops your snack half an inch, leaves you staring in despair.',
        emoji: '🤖'
      }
    ]
  },

  // --- Frankenstein Hybrid 2: 90s Cartoon Villains × Office Supplies ---
  {
    id: 'frankenstein-villains-office',
    name: '90s Cartoon Villains × Office Supplies',
    prompt: 'If evil cartoon villains were cursed to be corporate stationery:',
    isFrankenstein: true,
    roles: [
      {
        id: 'vo-1',
        title: 'The Shredder Stapler',
        definition: 'Jams intentionally at crucial moments, bites your fingers, laughs maniacally from the supply closet.',
        emoji: '📎'
      },
      {
        id: 'vo-2',
        title: 'The Megalomaniac Whiteboard Marker',
        definition: 'Draws massive conquest diagrams in red; completely dried out 3 minutes into the presentation.',
        emoji: '🖊️'
      },
      {
        id: 'vo-3',
        title: 'The Mojo Jojo Sticky Notes',
        definition: 'Repeats the exact same reminder three times using increasingly verbose evil monologues.',
        emoji: '📝'
      },
      {
        id: 'vo-4',
        title: 'The Chaotic Paperclip',
        definition: 'Offers unhelpful advice, bends out of shape when under the slightest pressure, somehow everywhere.',
        emoji: '🧷'
      },
      {
        id: 'vo-5',
        title: 'The Dark Lord Hole Punch',
        definition: 'Leaves tiny circles of confetti all over the floor as evidence of its terrifying destructive powers.',
        emoji: '🕳️'
      },
      {
        id: 'vo-6',
        title: 'The Evil Ergonomic Mouse',
        definition: 'Claims to prevent wrist pain, but actually manipulates your clicks toward forbidden spreadsheets.',
        emoji: '🖱️'
      },
      {
        id: 'vo-7',
        title: 'The Phantom Label Maker',
        definition: 'Labels everything in the kitchen with sinister warnings like "DO NOT TOUCH, PROPERTY OF DOOM".',
        emoji: '🏷️'
      },
      {
        id: 'vo-8',
        title: 'The Vengeful Coffee Mug',
        definition: 'Hiding in the sink for 3 weeks growing a toxic green sentient mold army.',
        emoji: '☕'
      },
      {
        id: 'vo-9',
        title: 'The Lamination Overlord',
        definition: 'Seals completely unnecessary documents in impenetrable plastic sheets for eternity.',
        emoji: '📄'
      },
      {
        id: 'vo-10',
        title: 'The Malicious Swivel Chair',
        definition: 'Slowly sinks three inches every hour so you constantly question your own posture and sanity.',
        emoji: '🪑'
      }
    ]
  },

  // --- Frankenstein Hybrid 3: High School Archetypes × Wildlife Documentary ---
  {
    id: 'frankenstein-wildlife-highschool',
    name: 'High School × Wildlife Documentary',
    prompt: 'Narrated by David Attenborough: which creature of the hallway are you?',
    isFrankenstein: true,
    roles: [
      {
        id: 'wh-1',
        title: 'The Apex Predator Hall Monitor',
        definition: 'Stalks the corridors with clipboard in hand, sensing a tardy pass from 200 yards away.',
        emoji: '🦅'
      },
      {
        id: 'wh-2',
        title: 'The Hibernating Back-Row Sloth',
        definition: 'Awakens only when the bell chimes or when food is detected within arm’s reach.',
        emoji: '🦥'
      },
      {
        id: 'wh-3',
        title: 'The Pack-Leader Jock',
        definition: 'Communicates exclusively through shoulder bumps, high-fives, and mysterious guttural grunts.',
        emoji: '🦁'
      },
      {
        id: 'wh-4',
        title: 'The Migratory Drama Kid',
        definition: 'Travels in loud, theatrical flocks, displaying bright plumage and spontaneous vocal warm-ups.',
        emoji: '🦚'
      },
      {
        id: 'wh-5',
        title: 'The Territorial Desk Defender',
        definition: 'Marks their desk with 18 highlighters, a water bottle, and a look that says "Step back."',
        emoji: '🐻'
      },
      {
        id: 'wh-6',
        title: 'The Nocturnal Crammer',
        definition: 'Possesses bloodshot eyes, powered entirely by 400mg of caffeine and sheer adrenaline.',
        emoji: '🦉'
      },
      {
        id: 'wh-7',
        title: 'The Camouflaged Wallflower',
        definition: 'Blends into lockers seamlessly; was present for every major dramatic event, spoke to no one.',
        emoji: '🦎'
      },
      {
        id: 'wh-8',
        title: 'The Foraging Snack Bandit',
        definition: 'Can smell open chips from across the cafeteria and appears within 3 seconds asking "Can I have one?"',
        emoji: '🦝'
      },
      {
        id: 'wh-9',
        title: 'The Symbiotic Gossip Duo',
        definition: 'Two organisms sharing a single braincell, whispering secrets in the hallway corner.',
        emoji: '🦜'
      },
      {
        id: 'wh-10',
        title: 'The Alpha Band Captain',
        definition: 'Commands legions with a tiny baton; commands more respect than the principal.',
        emoji: '🎺'
      }
    ]
  }
];

/** Selects exactly N roles for N players from the given category */
export function selectRolesForN(category: RolecallCategory, n: number): RoleItem[] {
  const shuffled = [...category.roles].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(n, shuffled.length));
}
