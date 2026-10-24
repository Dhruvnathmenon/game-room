import type { RolecallCategory, RoleItem } from './types';

export const ROLECALL_CATEGORIES: RolecallCategory[] = [
  {
    "id": "kitchen-appliances",
    "name": "Kitchen Appliances",
    "prompt": "If our group was stuck in a kitchen, which appliance are you?",
    "roles": [
      {
        "id": "ka-1",
        "title": "The Air Fryer",
        "definition": "Loud, hyped up by everyone, pretends to do everything, actually just cooks things fast.",
        "emoji": "🍟"
      },
      {
        "id": "ka-2",
        "title": "The Microwave",
        "definition": "Chaotic energy, makes a lot of noise, heats things unevenly, turns off 1 second early for drama.",
        "emoji": "⏲️"
      },
      {
        "id": "ka-3",
        "title": "The Fancy Espresso Machine",
        "definition": "Extremely high maintenance, costs way too much to keep happy, but produces top-tier results when in a good mood.",
        "emoji": "☕"
      },
      {
        "id": "ka-4",
        "title": "The Cast-Iron Skillet",
        "definition": "Old school, refuses to use soap, indestructible, gets hotter the longer you argue with them.",
        "emoji": "🍳"
      },
      {
        "id": "ka-5",
        "title": "The Ice Cream Maker",
        "definition": "Sits in the closet 364 days a year; comes out once for a wild party and then immediately disappears again.",
        "emoji": "🍨"
      },
      {
        "id": "ka-6",
        "title": "The Junk Drawer",
        "definition": "Technically not an appliance, but holds all the random chaos, dead batteries, and secrets keeping the room together.",
        "emoji": "🗄️"
      },
      {
        "id": "ka-7",
        "title": "The Blender",
        "definition": "Takes three fine ideas, chops them at 10,000 RPM, and turns the entire conversation into smoothies.",
        "emoji": "🥤"
      },
      {
        "id": "ka-8",
        "title": "The Toaster",
        "definition": "Unpredictable. You set it to 2, nothing happens; you set it to 3, absolute scorched-earth chaos.",
        "emoji": "🍞"
      },
      {
        "id": "ka-9",
        "title": "The Slow Cooker",
        "definition": "Takes 8 hours to get the point across, but when they finally speak, it is an absolute masterpiece.",
        "emoji": "🍲"
      },
      {
        "id": "ka-10",
        "title": "The Dishwasher",
        "definition": "Quietly cleaning up everyone else’s emotional messes while making a low humming noise.",
        "emoji": "🧼"
      }
    ]
  },
  {
    "id": "fantasy-rpg",
    "name": "Fantasy RPG Party Members",
    "prompt": "Who are we when we enter the dungeon?",
    "roles": [
      {
        "id": "rpg-1",
        "title": "The AFK Wizard",
        "definition": "Has incredible power but spends half the battle looking up spell rules or distracted by their phone.",
        "emoji": "🧙"
      },
      {
        "id": "rpg-2",
        "title": "The Chaos-Gremlin Rogue",
        "definition": "Steals random items from NPCs, triggers every trap on purpose \"for the plot,\" and somehow survives.",
        "emoji": "🗡️"
      },
      {
        "id": "rpg-3",
        "title": "The Over-Prepared Paladin",
        "definition": "Has a 40-page backstory, lectures everyone on moral alignment, and brought 50 health potions nobody uses.",
        "emoji": "🛡️"
      },
      {
        "id": "rpg-4",
        "title": "The Bard Who Flirts with Traps",
        "definition": "Tries to talk their way out of physical combat, charm door locks, and reason with mimic chests.",
        "emoji": "🪕"
      },
      {
        "id": "rpg-5",
        "title": "The Tank Who Forgets Their Shield",
        "definition": "Runs headfirst into combat shouting, takes 90% of the group damage, and asks \"Wait, what are we doing?\"",
        "emoji": "⚔️"
      },
      {
        "id": "rpg-6",
        "title": "The Necromancer HR Rep",
        "definition": "Keeps bringing back old, dead arguments from three months ago just to win a minor dispute.",
        "emoji": "💀"
      },
      {
        "id": "rpg-7",
        "title": "The Loot Goblin",
        "definition": "Does not fight, does not heal, but somehow walks out of the dungeon with 4,000 gold and three shiny rocks.",
        "emoji": "💎"
      },
      {
        "id": "rpg-8",
        "title": "The Level 1 Villager",
        "definition": "How did they get here? No gear, no spells, just vibes and sheer panic.",
        "emoji": "🧑‍🌾"
      },
      {
        "id": "rpg-9",
        "title": "The Potion Hoarder",
        "definition": "Refuses to use healing items because \"they might need them later,\" dies with full inventory.",
        "emoji": "🧪"
      },
      {
        "id": "rpg-10",
        "title": "The Dungeon Master’s Pet",
        "definition": "Always rolls suspiciously well, gets the legendary loot, and nods politely at the lore.",
        "emoji": "👑"
      }
    ]
  },
  {
    "id": "airport-travelers",
    "name": "Airport & Airline Travelers",
    "prompt": "Who are you at Terminal 3 at 5:00 AM?",
    "roles": [
      {
        "id": "air-1",
        "title": "The 3-Hour-Early Gate Lurker",
        "definition": "Sitting at the gate before the plane from the previous flight has even landed.",
        "emoji": "💺"
      },
      {
        "id": "air-2",
        "title": "The TSA Barefoot Sprinter",
        "definition": "Packed 4 minutes before leaving for the airport, running through security holding up their pants.",
        "emoji": "🏃"
      },
      {
        "id": "air-3",
        "title": "The Duty-Free Perfume Hazard",
        "definition": "Tests 14 distinct colognes/perfumes in 5 minutes, leaves a lethal scent cloud behind them.",
        "emoji": "💨"
      },
      {
        "id": "air-4",
        "title": "The Mechanical Keyboard Flyer",
        "definition": "Pulls out a full setup at the airport bar, aggressively typing an email that could have been a text.",
        "emoji": "💻"
      },
      {
        "id": "air-5",
        "title": "The In-Flight Movie Cryer",
        "definition": "Sopping wet tears in seat 14B watching a G-rated animated movie about a lost puppy.",
        "emoji": "🥺"
      },
      {
        "id": "air-6",
        "title": "The Overhead Bin Dominator",
        "definition": "Brings two full-sized suitcases, a winter jacket, and a pizza box, then claims three entire bins.",
        "emoji": "🧳"
      },
      {
        "id": "air-7",
        "title": "The First-Class Curtain Peeper",
        "definition": "Stares longingly through the curtain at the free champagne while eating a squished granola bar.",
        "emoji": "👀"
      },
      {
        "id": "air-8",
        "title": "The Boarding Group 1 Imposter",
        "definition": "Holds a Group 6 ticket, but stands directly in front of the gate entrance when Group 1 is called.",
        "emoji": "🎫"
      },
      {
        "id": "air-9",
        "title": "The Neck Pillow Overachiever",
        "definition": "Already wearing the memory foam neck pillow, eye mask, and noise-canceling headphones in the parking garage.",
        "emoji": "😴"
      },
      {
        "id": "air-10",
        "title": "The Emergency Exit Hero",
        "definition": "Looks the flight attendant in the eye, nods with grave solemnity: \"I am ready for the responsibility.\"",
        "emoji": "🚪"
      }
    ]
  },
  {
    "id": "frankenstein-scifi-fastfood",
    "name": "Sci-Fi Space Ops × Fast Food",
    "prompt": "Which interstellar fast-food outpost are you commanding?",
    "isFrankenstein": true,
    "roles": [
      {
        "id": "ff-1",
        "title": "The Cyberpunk Taco Bell",
        "definition": "Fast, chaotic, delivers late-night solutions at lightspeed, but leaves long-term structural damage.",
        "emoji": "🌮"
      },
      {
        "id": "ff-2",
        "title": "The Orbital McDonald’s",
        "definition": "Classic, reliable, but the main equipment (ice cream machine/hyperdrive) is broken 80% of the time.",
        "emoji": "🍔"
      },
      {
        "id": "ff-3",
        "title": "The Gourmet Space-Bistro",
        "definition": "Over-explains every simple task, takes 45 minutes to answer a basic question, charges double for vibes.",
        "emoji": "🥂"
      },
      {
        "id": "ff-4",
        "title": "The Drive-Thru Fighter Pilot",
        "definition": "Always in a rush, cuts people off in traffic, yells orders through static, leaves immediately.",
        "emoji": "🚀"
      },
      {
        "id": "ff-5",
        "title": "The Deep-Fried Hyperdrive",
        "definition": "Nobody knows how it works or what grease is inside, but it shoots the crew across the galaxy instantly.",
        "emoji": "🍟"
      },
      {
        "id": "ff-6",
        "title": "The Secret Sauce Smuggler",
        "definition": "Hoards information and extra dipping cups like precious intergalactic contraband.",
        "emoji": "🥫"
      },
      {
        "id": "ff-7",
        "title": "The 3AM Space Drive-In",
        "definition": "Where all bad decisions in this universe originate, yet everyone ends up here anyway.",
        "emoji": "🌌"
      },
      {
        "id": "ff-8",
        "title": "The Freeze-Dried Milkshake",
        "definition": "Tastes like sweet nostalgia, completely devoid of nutritional value, but 100% essential for morale.",
        "emoji": "🥤"
      },
      {
        "id": "ff-9",
        "title": "The Cosmic Waffle House",
        "definition": "Open through meteor showers, supernova blasts, and alien invasions. Ready to throw hands with anyone.",
        "emoji": "🧇"
      },
      {
        "id": "ff-10",
        "title": "The Vending Machine on Mars",
        "definition": "Solitary, unbothered, takes your currency, drops your snack half an inch, leaves you staring in despair.",
        "emoji": "🤖"
      }
    ]
  },
  {
    "id": "frankenstein-villains-office",
    "name": "90s Cartoon Villains × Office Supplies",
    "prompt": "If evil cartoon villains were cursed to be corporate stationery:",
    "isFrankenstein": true,
    "roles": [
      {
        "id": "vo-1",
        "title": "The Shredder Stapler",
        "definition": "Jams intentionally at crucial moments, bites your fingers, laughs maniacally from the supply closet.",
        "emoji": "📎"
      },
      {
        "id": "vo-2",
        "title": "The Megalomaniac Whiteboard Marker",
        "definition": "Draws massive conquest diagrams in red; completely dried out 3 minutes into the presentation.",
        "emoji": "🖊️"
      },
      {
        "id": "vo-3",
        "title": "The Mojo Jojo Sticky Notes",
        "definition": "Repeats the exact same reminder three times using increasingly verbose evil monologues.",
        "emoji": "📝"
      },
      {
        "id": "vo-4",
        "title": "The Chaotic Paperclip",
        "definition": "Offers unhelpful advice, bends out of shape when under the slightest pressure, somehow everywhere.",
        "emoji": "🧷"
      },
      {
        "id": "vo-5",
        "title": "The Dark Lord Hole Punch",
        "definition": "Leaves tiny circles of confetti all over the floor as evidence of its terrifying destructive powers.",
        "emoji": "🕳️"
      },
      {
        "id": "vo-6",
        "title": "The Evil Ergonomic Mouse",
        "definition": "Claims to prevent wrist pain, but actually manipulates your clicks toward forbidden spreadsheets.",
        "emoji": "🖱️"
      },
      {
        "id": "vo-7",
        "title": "The Phantom Label Maker",
        "definition": "Labels everything in the kitchen with sinister warnings like \"DO NOT TOUCH, PROPERTY OF DOOM\".",
        "emoji": "🏷️"
      },
      {
        "id": "vo-8",
        "title": "The Vengeful Coffee Mug",
        "definition": "Hiding in the sink for 3 weeks growing a toxic green sentient mold army.",
        "emoji": "☕"
      },
      {
        "id": "vo-9",
        "title": "The Lamination Overlord",
        "definition": "Seals completely unnecessary documents in impenetrable plastic sheets for eternity.",
        "emoji": "📄"
      },
      {
        "id": "vo-10",
        "title": "The Malicious Swivel Chair",
        "definition": "Slowly sinks three inches every hour so you constantly question your own posture and sanity.",
        "emoji": "🪑"
      }
    ]
  },
  {
    "id": "frankenstein-wildlife-highschool",
    "name": "High School × Wildlife Documentary",
    "prompt": "Narrated by David Attenborough: which creature of the hallway are you?",
    "isFrankenstein": true,
    "roles": [
      {
        "id": "wh-1",
        "title": "The Apex Predator Hall Monitor",
        "definition": "Stalks the corridors with clipboard in hand, sensing a tardy pass from 200 yards away.",
        "emoji": "🦅"
      },
      {
        "id": "wh-2",
        "title": "The Hibernating Back-Row Sloth",
        "definition": "Awakens only when the bell chimes or when food is detected within arm’s reach.",
        "emoji": "🦥"
      },
      {
        "id": "wh-3",
        "title": "The Pack-Leader Jock",
        "definition": "Communicates exclusively through shoulder bumps, high-fives, and mysterious guttural grunts.",
        "emoji": "🦁"
      },
      {
        "id": "wh-4",
        "title": "The Migratory Drama Kid",
        "definition": "Travels in loud, theatrical flocks, displaying bright plumage and spontaneous vocal warm-ups.",
        "emoji": "🦚"
      },
      {
        "id": "wh-5",
        "title": "The Territorial Desk Defender",
        "definition": "Marks their desk with 18 highlighters, a water bottle, and a look that says \"Step back.\"",
        "emoji": "🐻"
      },
      {
        "id": "wh-6",
        "title": "The Nocturnal Crammer",
        "definition": "Possesses bloodshot eyes, powered entirely by 400mg of caffeine and sheer adrenaline.",
        "emoji": "🦉"
      },
      {
        "id": "wh-7",
        "title": "The Camouflaged Wallflower",
        "definition": "Blends into lockers seamlessly; was present for every major dramatic event, spoke to no one.",
        "emoji": "🦎"
      },
      {
        "id": "wh-8",
        "title": "The Foraging Snack Bandit",
        "definition": "Can smell open chips from across the cafeteria and appears within 3 seconds asking \"Can I have one?\"",
        "emoji": "🦝"
      },
      {
        "id": "wh-9",
        "title": "The Symbiotic Gossip Duo",
        "definition": "Two organisms sharing a single braincell, whispering secrets in the hallway corner.",
        "emoji": "🦜"
      },
      {
        "id": "wh-10",
        "title": "The Alpha Band Captain",
        "definition": "Commands legions with a tiny baton; commands more respect than the principal.",
        "emoji": "🎺"
      }
    ]
  },
  {
    "id": "streaming-binge",
    "name": "Movie & TV Streaming Habits",
    "prompt": "When the group sits down for movie night, who are you on the couch?",
    "roles": [
      {
        "id": "sb-1",
        "title": "The Subtitle Purist",
        "definition": "Refuses to let anyone breathe unless English subtitles are on at 100% opacity.",
        "emoji": "💬"
      },
      {
        "id": "sb-2",
        "title": "The 45-Minute Menu Scroller",
        "definition": "Watches 20 trailers, reads 15 synopses, and by the time a movie is picked, everyone is asleep.",
        "emoji": "📜"
      },
      {
        "id": "sb-3",
        "title": "The Phone-Screen Zombie",
        "definition": "Looks down at TikTok during the climax, then asks \"Wait, why did he shoot his own brother?\"",
        "emoji": "📱"
      },
      {
        "id": "sb-4",
        "title": "The \"I Read the Book\" Scholar",
        "definition": "Audibly groans whenever a minor side character from chapter 14 is omitted from the script.",
        "emoji": "📚"
      },
      {
        "id": "sb-5",
        "title": "The Sudden Sleep Asphyxiator",
        "definition": "Begged everyone to watch this specific film, fell unconscious precisely 6 minutes in.",
        "emoji": "💤"
      },
      {
        "id": "sb-6",
        "title": "The Volume Juggler",
        "definition": "Turns volume up to 80 for whispers, frantically slams it down to 12 when an explosion happens.",
        "emoji": "🔊"
      },
      {
        "id": "sb-7",
        "title": "The Snack Dictator",
        "definition": "Finishes half the communal popcorn during the production logos before the opening scene.",
        "emoji": "🍿"
      },
      {
        "id": "sb-8",
        "title": "The Mid-Scene Human IMDb",
        "definition": "Whispers \"You know that guy was the third stormtrooper on the left in The Mandalorian?\"",
        "emoji": "🧠"
      },
      {
        "id": "sb-9",
        "title": "The Plot Prophet",
        "definition": "Predicts the villain 2 minutes in; acts insufferably proud for the next two hours.",
        "emoji": "🔮"
      },
      {
        "id": "sb-10",
        "title": "The Post-Credits Hostage Taker",
        "definition": "Forces everyone to sit in silence through 9 minutes of catering credits for a 3-second gag.",
        "emoji": "🎬"
      }
    ]
  },
  {
    "id": "gym-fitness",
    "name": "Gym & Fitness Personalities",
    "prompt": "If we all signed up for the gym together, who are you on the fitness floor?",
    "roles": [
      {
        "id": "gf-1",
        "title": "The Water Jug Crusader",
        "definition": "Carries a gallon jug covered in motivational time-markers like a holy religious artifact.",
        "emoji": "🚰"
      },
      {
        "id": "gf-2",
        "title": "The Pre-Workout Overdoser",
        "definition": "Took two scoops on an empty stomach; can hear colors and vibrations through the walls.",
        "emoji": "⚡"
      },
      {
        "id": "gf-3",
        "title": "The Mirror Selfie Connoisseur",
        "definition": "Did one set of bicep curls, took 42 photos under overhead fluorescent lighting, left immediately.",
        "emoji": "📸"
      },
      {
        "id": "gf-4",
        "title": "The Unsolicited Form Police",
        "definition": "Approaches strangers mid-squat to lecture them on knee alignment and lumbar spine torque.",
        "emoji": "👮"
      },
      {
        "id": "gf-5",
        "title": "The Equipment Squatter",
        "definition": "Drapes a towel over the leg press, scrolls Instagram for 20 minutes between sets of zero.",
        "emoji": "⛺"
      },
      {
        "id": "gf-6",
        "title": "The 90s Headphone Grunter",
        "definition": "Wears wired over-ear cans, drops 15-pound dumbbells with the roar of a wounded grizzly bear.",
        "emoji": "🦍"
      },
      {
        "id": "gf-7",
        "title": "The Treadmill Reality-TV Walker",
        "definition": "Walking 2.1 MPH while completely glued to 4 consecutive episodes of Love Island.",
        "emoji": "📺"
      },
      {
        "id": "gf-8",
        "title": "The Chalk Cloud Monster",
        "definition": "Covers entire hands, forearms, and half the facility in white gymnastics chalk before lifting 30 lbs.",
        "emoji": "☁️"
      },
      {
        "id": "gf-9",
        "title": "The Foam Roller Agony Model",
        "definition": "Spends entire 60-minute gym session rolling back and forth making quiet sounds of suffering.",
        "emoji": "🪵"
      },
      {
        "id": "gf-10",
        "title": "The Sauna Philosopher",
        "definition": "Sitting silently in 190°F heat for 45 minutes making unnerving eye contact with newcomers.",
        "emoji": "🧖"
      }
    ]
  },
  {
    "id": "supermarket-shopper",
    "name": "Supermarket Survivors",
    "prompt": "Who are you when you step into the grocery store at 6:00 PM on a Sunday?",
    "roles": [
      {
        "id": "ss-1",
        "title": "The Free Sample Stalker",
        "definition": "Circles aisle 4 seven times in a fake trench coat to get extra toothpicks of artisanal cheese.",
        "emoji": "🧀"
      },
      {
        "id": "ss-2",
        "title": "The Cart Drag Racer",
        "definition": "Drives the grocery cart with both hands on the bumper, drifting around the bakery corner.",
        "emoji": "🏎️"
      },
      {
        "id": "ss-3",
        "title": "The Avocado Squeeze Inspector",
        "definition": "Gently tests 37 individual avocados for 15 minutes before giving up and buying bananas.",
        "emoji": "🥑"
      },
      {
        "id": "ss-4",
        "title": "The Middle-Aisle Daydreamer",
        "definition": "Parks their cart horizontally across the busiest aisle while staring blankly at canned beans.",
        "emoji": "🥫"
      },
      {
        "id": "ss-5",
        "title": "The Self-Checkout Debater",
        "definition": "Arguing aggressively with the machine after hearing \"Unexpected item in the bagging area\" for the 4th time.",
        "emoji": "🤖"
      },
      {
        "id": "ss-6",
        "title": "The Grape Taster",
        "definition": "Casually eats 12 grapes straight from the bag while pretending to inspect the bunch.",
        "emoji": "🍇"
      },
      {
        "id": "ss-7",
        "title": "The Forgotten List Wingman",
        "definition": "Sent to buy garlic and milk; returns with a 3-pack of patio chairs, sriracha almonds, and no milk.",
        "emoji": "🛒"
      },
      {
        "id": "ss-8",
        "title": "The Impulse Checkout Snacker",
        "definition": "Resisted junk food for 40 minutes, caved instantly at the register for a king-size candy bar and gossip mag.",
        "emoji": "🍫"
      },
      {
        "id": "ss-9",
        "title": "The Bagging Architect",
        "definition": "Re-arranges the cashier's bagging job to ensure weight distribution matches the laws of physics.",
        "emoji": "📐"
      },
      {
        "id": "ss-10",
        "title": "The One-Trip Parking Lot Hero",
        "definition": "Refuses to use a cart; carries 8 bags and a watermelon in both arms to prove their dignity.",
        "emoji": "💪"
      }
    ]
  },
  {
    "id": "road-trip-crew",
    "name": "Road Trip Highway Survivors",
    "prompt": "We are 6 hours into a 14-hour drive. Who are you inside the minivan?",
    "roles": [
      {
        "id": "rt-1",
        "title": "The Auxiliary Cord Tyrant",
        "definition": "Skips songs 45 seconds in; insists everyone needs to hear their obscure 9-minute prog-rock ballad.",
        "emoji": "🎵"
      },
      {
        "id": "rt-2",
        "title": "The Human GPS Doubter",
        "definition": "Stares at Google Maps and whispers \"I know a shortcut through this cornfield that saves 4 minutes.\"",
        "emoji": "🗺️"
      },
      {
        "id": "rt-3",
        "title": "The Gas Station Gourmet",
        "definition": "Emerges from a Shell station with pickled eggs, energy jerky, a slushie, and hot dogs of dubious origin.",
        "emoji": "🌭"
      },
      {
        "id": "rt-4",
        "title": "The 30-Minute Bladder Alarm",
        "definition": "Drank a 32oz iced tea right before departure; requests an emergency rest stop every 22 miles.",
        "emoji": "⛽"
      },
      {
        "id": "rt-5",
        "title": "The Instant Knockout Passenger",
        "definition": "Fastens seatbelt, puts on neck pillow, falls unconscious before the car leaves the driveway.",
        "emoji": "😴"
      },
      {
        "id": "rt-6",
        "title": "The Backseat Driving Coach",
        "definition": "Pushes their imaginary brake pedal through the passenger floorboard whenever a brake light turns red.",
        "emoji": "🛑"
      },
      {
        "id": "rt-7",
        "title": "The Armrest Imperialist",
        "definition": "Slowly inches their elbow over the middle divider until they occupy 85% of your personal territory.",
        "emoji": "💪"
      },
      {
        "id": "rt-8",
        "title": "The Speed Trap Spotter",
        "definition": "Constantly shouting \"COP!\" at highway maintenance trucks and billboards.",
        "emoji": "🚨"
      },
      {
        "id": "rt-9",
        "title": "The Trash Bag Overlord",
        "definition": "Shoves an empty plastic grocery bag into your face whenever you take one bite of food.",
        "emoji": "🛍️"
      },
      {
        "id": "rt-10",
        "title": "The Scenic Detour Fanatic",
        "definition": "Wants to add 3 hours to the trip to visit the World's Largest Concrete Ball of Twine.",
        "emoji": "🧶"
      }
    ]
  },
  {
    "id": "unhinged-group-chat",
    "name": "The 24/7 Unhinged Group Chat",
    "prompt": "When notifications explode at 2:00 AM, who are you in the group chat?",
    "roles": [
      {
        "id": "gc-1",
        "title": "The Voice Note Podcaster",
        "definition": "Sends a 6-minute audio message walking down the street with heavy wind noise to say \"I agree.\"",
        "emoji": "🎙️"
      },
      {
        "id": "gc-2",
        "title": "The 3:00 AM Meme Bomber",
        "definition": "Silent for 6 days straight, then drops 18 nonsensical TikToks in the middle of the night.",
        "emoji": "💣"
      },
      {
        "id": "gc-3",
        "title": "The Read-Receipt Ghost",
        "definition": "Reads every message within 12 seconds; has not contributed a typed word since August 2021.",
        "emoji": "👻"
      },
      {
        "id": "gc-4",
        "title": "The Typing Bubble Teaser",
        "definition": "Shows three bouncing dots for 7 continuous minutes, then sends: \"k\".",
        "emoji": "💬"
      },
      {
        "id": "gc-5",
        "title": "The Drama Screenshot Leaker",
        "definition": "Drops a cropped screenshot of an ex with zero context and says \"I can't believe this\".",
        "emoji": "📸"
      },
      {
        "id": "gc-6",
        "title": "The ALL-CAPS Panicker",
        "definition": "TYPES EVERY REACTION LIKE A HOUSE IS ACTIVELY BURNING DOWN AROUND THEM.",
        "emoji": "🚨"
      },
      {
        "id": "gc-7",
        "title": "The Accidental FaceTime Caller",
        "definition": "Taps the video icon while cleaning their phone; shows their double chin ceiling view to 12 people.",
        "emoji": "🤳"
      },
      {
        "id": "gc-8",
        "title": "The Plan Initiator Who Cancels",
        "definition": "Spends 3 hours getting everyone hyped for Saturday brunch, backs out Saturday at 8:00 AM.",
        "emoji": "🗓️"
      },
      {
        "id": "gc-9",
        "title": "The Chat Archaeologist",
        "definition": "Scrolls back 9 months to find an exact receipt or quote just to win a meaningless debate.",
        "emoji": "⛏️"
      },
      {
        "id": "gc-10",
        "title": "The Reaction GIF Purist",
        "definition": "Only communicates via vintage GIFs of Steve Carell, Judge Judy, or dancing babies.",
        "emoji": "🖼️"
      }
    ]
  },
  {
    "id": "house-party-ecology",
    "name": "House Party Ecosystem",
    "prompt": "Who are you at a crowded house party full of strangers?",
    "roles": [
      {
        "id": "hp-1",
        "title": "The Host's Dog's Best Friend",
        "definition": "Has ignored all 40 human guests; currently on the rug giving tummy rubs to the golden retriever.",
        "emoji": "🐕"
      },
      {
        "id": "hp-2",
        "title": "The Kitchen Island Squatter",
        "definition": "Has stood within 18 inches of the tortilla chip bowl for 4 consecutive hours.",
        "emoji": "🥣"
      },
      {
        "id": "hp-3",
        "title": "The AUX Cord Pirate",
        "definition": "Unplugs a crowd-pleasing dance track to play their cousin's Soundcloud rap demo.",
        "emoji": "🔌"
      },
      {
        "id": "hp-4",
        "title": "The Irish Exit Phantom",
        "definition": "Disappears without a single goodbye wave; already in bed wearing pajamas by 10:45 PM.",
        "emoji": "🥷"
      },
      {
        "id": "hp-5",
        "title": "The Deep Bathroom Philosopher",
        "definition": "Traps people washing their hands to explain the cyclical nature of human trauma.",
        "emoji": "🪞"
      },
      {
        "id": "hp-6",
        "title": "The Coat Bed Napper",
        "definition": "Discovered the guest bedroom full of winter coats; currently sleeping soundly beneath 14 parkas.",
        "emoji": "🧥"
      },
      {
        "id": "hp-7",
        "title": "The Uninvited Sommelier",
        "definition": "Inspects everyone's cheap boxed wine and gives unprompted lectures on oak barrel tannins.",
        "emoji": "🍷"
      },
      {
        "id": "hp-8",
        "title": "The Beer Pong Tryhard",
        "definition": "Brought their own custom ping pong balls; elbows on the table cause immediate verbal disputes.",
        "emoji": "🏓"
      },
      {
        "id": "hp-9",
        "title": "The Porch Vibe Master",
        "definition": "Never steps inside the house; lives entirely on the freezing back porch meeting strangers.",
        "emoji": "🪵"
      },
      {
        "id": "hp-10",
        "title": "The Cleanup Early-Bird",
        "definition": "Starts picking up red Solo cups and wiping counters at 11:15 PM while the party is still raging.",
        "emoji": "🧹"
      }
    ]
  },
  {
    "id": "wilderness-camping",
    "name": "Survival Camping Outing",
    "prompt": "We are pitched in the woods with zero cell service. Who are you at the campsite?",
    "roles": [
      {
        "id": "wc-1",
        "title": "The Pyromaniac Firetender",
        "definition": "Cannot stop poking the embers with a 6-foot stick; adds giant logs until flames reach the ozone.",
        "emoji": "🔥"
      },
      {
        "id": "wc-2",
        "title": "The 100% DEET Chemical Cloud",
        "definition": "Sprays insect repellant directly into their eyes and food; insects within 50 miles drop dead.",
        "emoji": "🦟"
      },
      {
        "id": "wc-3",
        "title": "The S'mores Architect",
        "definition": "Spends 25 minutes achieving a mathematically golden-brown marshmallow without a single singe.",
        "emoji": "🍫"
      },
      {
        "id": "wc-4",
        "title": "The 3:00 AM Bear Siren",
        "definition": "Wakes the entire campsite screaming because a leaf gently brushed against their tent wall.",
        "emoji": "🐻"
      },
      {
        "id": "wc-5",
        "title": "The Ultralight Gear Snob",
        "definition": "Brought a titanium spork weighing 0.4 grams; lectures everyone on base pack weight.",
        "emoji": "🎒"
      },
      {
        "id": "wc-6",
        "title": "The Tent Pole Puzzle Casualty",
        "definition": "Has been wrestling with two fiberglass poles and a rainfly for 90 minutes in tears.",
        "emoji": "⛺"
      },
      {
        "id": "wc-7",
        "title": "The Campfire French Press Barista",
        "definition": "Refuses to drink water until hand-ground Ethiopian beans are steeped at 200°F over charcoal.",
        "emoji": "☕"
      },
      {
        "id": "wc-8",
        "title": "The Headlamp Blinder",
        "definition": "Walks around with 1,200 lumens strapped to their forehead, searing everyone's retinas during conversation.",
        "emoji": "🔦"
      },
      {
        "id": "wc-9",
        "title": "The Hammock Sloth",
        "definition": "Secured their parachute hammock between two birch trees at noon; has not touched soil since.",
        "emoji": "🦥"
      },
      {
        "id": "wc-10",
        "title": "The Wilderness Chef",
        "definition": "Cooks a 4-course beef bourguignon inside a cast-iron Dutch oven over open embers.",
        "emoji": "🍳"
      }
    ]
  },
  {
    "id": "board-game-night",
    "name": "Board Game Night Demons",
    "prompt": "The cardboard comes out and tokens are dealt. Who are you across the table?",
    "roles": [
      {
        "id": "bg-1",
        "title": "The Rulebook Supreme Court Justice",
        "definition": "Pulls out the FAQ appendix PDF on page 38 to clarify whether wheat trading is an instantaneous action.",
        "emoji": "📖"
      },
      {
        "id": "bg-2",
        "title": "The Spite-Fueled Kingmaker",
        "definition": "Knows they cannot win; burns their entire empire to the ground solely to ruin one friend's night.",
        "emoji": "👑"
      },
      {
        "id": "bg-3",
        "title": "The Analysis Paralysis Statue",
        "definition": "Takes a 14-minute turn in a game designed for ages 8 and up.",
        "emoji": "🗿"
      },
      {
        "id": "bg-4",
        "title": "The Greasy Finger Offender",
        "definition": "Reaches directly from a bowl of hot Cheetos to pick up a limited-edition collectible game card.",
        "emoji": "🖐️"
      },
      {
        "id": "bg-5",
        "title": "The Dice Floor Diver",
        "definition": "Throws dice with the velocity of an Olympic shotputter; spends 80% of the game under the couch.",
        "emoji": "🎲"
      },
      {
        "id": "bg-6",
        "title": "The \"Wait, Whose Turn Is It?\" Gamer",
        "definition": "Snaps out of a daydream every single round and asks what happened.",
        "emoji": "🤷"
      },
      {
        "id": "bg-7",
        "title": "The Turn-One Betrayer",
        "definition": "Forms an ironclad alliance at 7:00 PM; stabs their ally in the back at 7:04 PM with a smile.",
        "emoji": "🗡️"
      },
      {
        "id": "bg-8",
        "title": "The Over-Zealous Box Packer",
        "definition": "Gets furious if wooden tokens are not stored in their designated zip-top bags in numerical order.",
        "emoji": "📦"
      },
      {
        "id": "bg-9",
        "title": "The Sore Winner",
        "definition": "Wins by 2 points and brings up their tactical genius during casual brunch two weeks later.",
        "emoji": "🏆"
      },
      {
        "id": "bg-10",
        "title": "The Peaceful Vegetable Farmer",
        "definition": "Refuses to participate in combat; happily accumulates 4 sheep while everyone else nukes each other.",
        "emoji": "🐑"
      }
    ]
  },
  {
    "id": "coffee-shop-dwellers",
    "name": "Indie Coffee Shop Dwellers",
    "prompt": "Who are you at the indie coffee house with $8 matcha and minimalist concrete stools?",
    "roles": [
      {
        "id": "cs-1",
        "title": "The 6-Hour Single Espresso Squatter",
        "definition": "Paid $3.50 at 9:00 AM; has conducted four client Zoom meetings and eaten lunch from their backpack.",
        "emoji": "☕"
      },
      {
        "id": "cs-2",
        "title": "The 12-Step Custom Milk Requester",
        "definition": "Orders half-oat, half-macadamia milk steamed to precisely 148°F with two drops of agave.",
        "emoji": "🥛"
      },
      {
        "id": "cs-3",
        "title": "The Outlet Camper",
        "definition": "Sitting awkwardly on the floor behind an armchair just to keep their MacBook at 100%.",
        "emoji": "🔌"
      },
      {
        "id": "cs-4",
        "title": "The Screenplay Typist",
        "definition": "Typing on a clicky mechanical keyboard so everyone knows they are writing Act II of an indie thriller.",
        "emoji": "⌨️"
      },
      {
        "id": "cs-5",
        "title": "The Pastry Case Hypnotist",
        "definition": "Stares into the glass case for 6 minutes before asking \"Is this croissant flakey?\"",
        "emoji": "🥐"
      },
      {
        "id": "cs-6",
        "title": "The Acoustic Playlist Critic",
        "definition": "Shazams every song and loudly remarks that the barista's lo-fi jazz playlist is derivative.",
        "emoji": "🎧"
      },
      {
        "id": "cs-7",
        "title": "The Cold Brew IV Dependent",
        "definition": "Drinking a 24oz nitro brew; hands are trembling with the vibrational energy of a hummingbird.",
        "emoji": "⚡"
      },
      {
        "id": "cs-8",
        "title": "The Laptop Sticker Exhibitionist",
        "definition": "Back of laptop contains 45 overlapping indie stickers, none of which are remotely straight.",
        "emoji": "💻"
      },
      {
        "id": "cs-9",
        "title": "The Barista's Unwanted Soulmate",
        "definition": "Knows every employee's schedule, favorite bands, and childhood pets through sheer small talk.",
        "emoji": "🫂"
      },
      {
        "id": "cs-10",
        "title": "The Concrete Bench Sufferer",
        "definition": "Sitting on an unpadded wooden block for aesthetics while their lower spine completely disintegrates.",
        "emoji": "🪑"
      }
    ]
  },
  {
    "id": "escape-room-detainees",
    "name": "Escape Room Detainees",
    "prompt": "We have 28 minutes left to crack the code and escape the room. Who are you?",
    "roles": [
      {
        "id": "er-1",
        "title": "The Flashlight Hoarder",
        "definition": "Somehow holding all three UV flashlights while everyone else searches in pitch-black misery.",
        "emoji": "🔦"
      },
      {
        "id": "er-2",
        "title": "The Combination Brute-Forcer",
        "definition": "Ignored the riddles; is spinning the 4-digit padlock from 0000 to 9999 by hand.",
        "emoji": "🔢"
      },
      {
        "id": "er-3",
        "title": "The Walkie-Talkie Beggar",
        "definition": "Pushes the hint button 4 minutes in: \"Excuse me, does this rug mean something?\"",
        "emoji": "📻"
      },
      {
        "id": "er-4",
        "title": "The Clue Pocket Bandit",
        "definition": "Found a brass key and a slip of paper 20 minutes ago; forgot they were in their coat pocket.",
        "emoji": "🔑"
      },
      {
        "id": "er-5",
        "title": "The Broken Prop Apologizer",
        "definition": "Pulled a decorative radiator cover off the drywall thinking it was a secret compartment.",
        "emoji": "🔨"
      },
      {
        "id": "er-6",
        "title": "The Locked Box Shaker",
        "definition": "Holds every wooden box up to their ear and shakes it violently like a Christmas present.",
        "emoji": "📦"
      },
      {
        "id": "er-7",
        "title": "The Solitary Cypher Hermit",
        "definition": "Sitting in the corner with a notebook solving a substitution alphabet while sirens blare.",
        "emoji": "📝"
      },
      {
        "id": "er-8",
        "title": "The Countdown Screamer",
        "definition": "Announces the clock every 30 seconds: \"FIVE MINUTES LEFT! WE ARE GOING TO DIE IN HERE!\"",
        "emoji": "⏳"
      },
      {
        "id": "er-9",
        "title": "The Decorative Skull Investigator",
        "definition": "Convinced the cheap plastic skeleton holds the secret to life itself.",
        "emoji": "💀"
      },
      {
        "id": "er-10",
        "title": "The \"I Solved It in My Head\" Bragger",
        "definition": "Contributed nothing to physical puzzles, but claims they knew the answer 10 minutes ago.",
        "emoji": "🧠"
      }
    ]
  },
  {
    "id": "frankenstein-medieval-hr",
    "name": "Medieval Fantasy RPG × Corporate HR",
    "prompt": "The dungeon raid has been logged as an enterprise ticket. Which adventurer-employee are you?",
    "isFrankenstein": true,
    "roles": [
      {
        "id": "mhr-1",
        "title": "The Dragon Slayer Exit Interviewer",
        "definition": "Demands constructive feedback from the dying dragon regarding workplace safety protocols.",
        "emoji": "🐉"
      },
      {
        "id": "mhr-2",
        "title": "The Synergistic Necromancer",
        "definition": "Keeps reviving long-dead quarterly OKRs that the team voted to cancel six months ago.",
        "emoji": "💀"
      },
      {
        "id": "mhr-3",
        "title": "The PTO Goblin",
        "definition": "Hoards 140 days of accrued vacation time in a cave; refuses to take an afternoon off.",
        "emoji": "👺"
      },
      {
        "id": "mhr-4",
        "title": "The Performance Review Paladin",
        "definition": "Smites underperforming squires with holy light while maintaining a neutral, constructive tone.",
        "emoji": "🛡️"
      },
      {
        "id": "mhr-5",
        "title": "The Office Morale Bard",
        "definition": "Plays inspirational lute ballads during mandatory Monday standup meetings.",
        "emoji": "🪕"
      },
      {
        "id": "mhr-6",
        "title": "The Compliance Rogue",
        "definition": "Sneaks silently into desks after hours to ensure nobody left confidential parchment out.",
        "emoji": "🗡️"
      },
      {
        "id": "mhr-7",
        "title": "The Fireable Warlock",
        "definition": "Signed a pact with an Eldritch demon because the onboarding documentation was unclear.",
        "emoji": "📜"
      },
      {
        "id": "mhr-8",
        "title": "The Health Insurance Cleric",
        "definition": "Refuses to cast healing spells until the injured warrior meets their 500 gold deductible.",
        "emoji": "✨"
      },
      {
        "id": "mhr-9",
        "title": "The Middle-Management Alchemist",
        "definition": "Transmutes team panic into colorful PowerPoint slides and herbal tea.",
        "emoji": "⚗️"
      },
      {
        "id": "mhr-10",
        "title": "The Level 1 Intern Peasant",
        "definition": "Armed with a broom; sent to fetch iced lattes from the goblin fortress.",
        "emoji": "🧹"
      }
    ]
  },
  {
    "id": "frankenstein-pirate-startup",
    "name": "Pirate Crew × Tech Startup",
    "prompt": "We are sailing the stormy seas of Series A funding. Who are you on this galleon?",
    "isFrankenstein": true,
    "roles": [
      {
        "id": "ps-1",
        "title": "The Disruptive Quartermaster",
        "definition": "Pitches web3 tokenization for stolen doubloons during weekly agile sprint reviews.",
        "emoji": "🪙"
      },
      {
        "id": "ps-2",
        "title": "The Peg-Leg Scrum Master",
        "definition": "Enforces 15-minute standing meetings on the deck even during Category 5 typhoons.",
        "emoji": "🪵"
      },
      {
        "id": "ps-3",
        "title": "The Plank-Walking Founder",
        "definition": "Calls budget cuts \"restructuring the crew's nautical horizon\" while pushing sailors overboard.",
        "emoji": "🏴‍☠️"
      },
      {
        "id": "ps-4",
        "title": "The Parroted PR Specialist",
        "definition": "Shoulder-mounted bird that repeats buzzwords: \"Synergy! Scalability! Avast!\"",
        "emoji": "🦜"
      },
      {
        "id": "ps-5",
        "title": "The Venture Booty Capitalist",
        "definition": "Gives the crew 3 barrels of grog in exchange for 40% equity in all future plunder.",
        "emoji": "💎"
      },
      {
        "id": "ps-6",
        "title": "The Scurvy-Driven Intern",
        "definition": "Paid exclusively in \"valuable high-seas exposure\" and half a moldy lime.",
        "emoji": "🍋"
      },
      {
        "id": "ps-7",
        "title": "The Cannonball Growth Hacker",
        "definition": "Fires experimental artillery at rival merchant ships without running A/B testing first.",
        "emoji": "💣"
      },
      {
        "id": "ps-8",
        "title": "The Mutinous CTO",
        "definition": "Threatens to maroon the captain on a desert island if they don't migrate to microservices.",
        "emoji": "💻"
      },
      {
        "id": "ps-9",
        "title": "The Treasure Map UX Designer",
        "definition": "Complains that the giant red \"X\" marking the treasure lacks sufficient visual contrast.",
        "emoji": "🗺️"
      },
      {
        "id": "ps-10",
        "title": "The Black Spot KPI Auditor",
        "definition": "Hands you a burnt piece of paper indicating your quarterly plunder goals were missed.",
        "emoji": "📄"
      }
    ]
  },
  {
    "id": "frankenstein-alien-dating",
    "name": "Reality Dating Show × Area 51 Aliens",
    "prompt": "The cameras are rolling in Roswell: will you find true intergalactic love or state secrets?",
    "isFrankenstein": true,
    "roles": [
      {
        "id": "ad-1",
        "title": "The Roswell Rose Master",
        "definition": "Hands out glowing green radioactive roses at the dramatic weekly elimination ceremony.",
        "emoji": "🌹"
      },
      {
        "id": "ad-2",
        "title": "The Tin-Foil Heartthrob",
        "definition": "Wears a bespoke metallic suit; claims they are only here \"for the right reasons and signals.\"",
        "emoji": "🛸"
      },
      {
        "id": "ad-3",
        "title": "The Confessional Booth Telepath",
        "definition": "Doesn't speak to camera; beams 4K emotional breakdowns directly into the producer's cortex.",
        "emoji": "🧠"
      },
      {
        "id": "ad-4",
        "title": "The Tractor-Beam Flirter",
        "definition": "Pulls contestants across the cocktail lounge using localized anti-gravity fields.",
        "emoji": "✨"
      },
      {
        "id": "ad-5",
        "title": "The Secret Reptilian Bachelor",
        "definition": "Sweating under human latex skin; accidentally catches a housefly with a 3-foot tongue on tape.",
        "emoji": "🦎"
      },
      {
        "id": "ad-6",
        "title": "The Dramatic Saucer Departure",
        "definition": "Gets rejected on episode 3; beams up into the stratosphere leaving a scorched heart-shaped crop circle.",
        "emoji": "🚀"
      },
      {
        "id": "ad-7",
        "title": "The Area 51 Influencer",
        "definition": "Tagging classified hangar locations in their bikini thirst traps on Space-Gram.",
        "emoji": "📸"
      },
      {
        "id": "ad-8",
        "title": "The Probe-Curious Romantic",
        "definition": "Asks deeply personal questions on the first date that feel suspiciously like a biological medical exam.",
        "emoji": "🧪"
      },
      {
        "id": "ad-9",
        "title": "The Deep-State Host",
        "definition": "Wears dark sunglasses indoors; flashes a memory-eraser neuralyzer whenever a scene gets boring.",
        "emoji": "🕶️"
      },
      {
        "id": "ad-10",
        "title": "The Weather Balloon Gaslighter",
        "definition": "Whenever caught flirting with another contestant: \"That was simply swamp gas reflecting moonlight.\"",
        "emoji": "🎈"
      }
    ]
  },
  {
    "id": "frankenstein-heist-grandma",
    "name": "Ocean's Eleven Heist × Grandma's Dinner",
    "prompt": "We are cracking the family vault to liberate the secret pie recipe. Who is in the crew?",
    "isFrankenstein": true,
    "roles": [
      {
        "id": "hg-1",
        "title": "The Safe-Cracking Matriarch",
        "definition": "Has a stethoscope up to the pantry padlock while muttering about proper yeast proofing.",
        "emoji": "👵"
      },
      {
        "id": "hg-2",
        "title": "The Tupperware Smuggler",
        "definition": "Brought 18 mismatched burp-seal containers in a trench coat to extract contraband brisket.",
        "emoji": "🥡"
      },
      {
        "id": "hg-3",
        "title": "The Cheek-Pinch Distraction Agent",
        "definition": "Subdues security guards by aggressively complimenting how big and strong they have grown.",
        "emoji": "🤏"
      },
      {
        "id": "hg-4",
        "title": "The Butter-Bribed Mastermind",
        "definition": "Runs the whole operation from a plastic-covered floral sofa while knitting a ski mask.",
        "emoji": "🧶"
      },
      {
        "id": "hg-5",
        "title": "The Hard-Candy Getaway Driver",
        "definition": "Driving a 1997 Buick LeSabre at 18 MPH with strawberry wrappers coating the dashboard.",
        "emoji": "🚗"
      },
      {
        "id": "hg-6",
        "title": "The Second-Helpings Extortionist",
        "definition": "Refuses to decrypt the vault blueprints until everyone finishes their mashed potatoes.",
        "emoji": "🥔"
      },
      {
        "id": "hg-7",
        "title": "The Cookie-Tin Wiretap Bug",
        "definition": "Planting audio listening devices inside Royal Dansk Danish butter cookie tins that hold sewing supplies.",
        "emoji": "🍪"
      },
      {
        "id": "hg-8",
        "title": "The Gravy Infiltration Specialist",
        "definition": "Can rappel from the ceiling into a roasting pan without dropping a single speck of flour.",
        "emoji": "🪢"
      },
      {
        "id": "hg-9",
        "title": "The Passive-Aggressive Guilt Master",
        "definition": "Says \"No, it's fine, I didn't want any help robbing the diamond vault anyway...\"",
        "emoji": "🥺"
      },
      {
        "id": "hg-10",
        "title": "The Plastic Furniture Fence",
        "definition": "Launders stolen family heirlooms through local Sunday church rummage sales.",
        "emoji": "🛋️"
      }
    ]
  },
  {
    "id": "frankenstein-zombie-ikea",
    "name": "Zombie Apocalypse × IKEA Showroom",
    "prompt": "The undead swarm outside, but we are fortified in Swedish furniture. Who are you?",
    "isFrankenstein": true,
    "roles": [
      {
        "id": "zi-1",
        "title": "The Allen Wrench Samurai",
        "definition": "Dual-wielding 4mm hex keys; has fortified 8 barricades without using a single power drill.",
        "emoji": "🔧"
      },
      {
        "id": "zi-2",
        "title": "The Swedish Meatball Quartermaster",
        "definition": "Guards the cafeteria freezer with a lingonberry spoon; rations 3 meatballs per survivor daily.",
        "emoji": "🧆"
      },
      {
        "id": "zi-3",
        "title": "The BILLY Bookcase Fortifier",
        "definition": "Stacks flat-pack particle board 14 feet high to create an impenetrable, minimalist defensive wall.",
        "emoji": "📚"
      },
      {
        "id": "zi-4",
        "title": "The Showroom Living-Room Warlord",
        "definition": "Claimed the KIVIK sectional couch and fake TV setup; commands the apocalypse in cozy comfort.",
        "emoji": "🛋️"
      },
      {
        "id": "zi-5",
        "title": "The Floor Arrow Scout",
        "definition": "Only navigates by following the glowing arrows projected on the floor; refuses to take shortcuts.",
        "emoji": "➡️"
      },
      {
        "id": "zi-6",
        "title": "The Småland Ball-Pit Trapper",
        "definition": "Lured 40 zombies into the plastic ball pit; none of them can get their footing to escape.",
        "emoji": "🟣"
      },
      {
        "id": "zi-7",
        "title": "The Assembled-Backwards Casualty",
        "definition": "Built a defensive catapult, but step 14 was upside down so it shoots the survivor backwards.",
        "emoji": "📦"
      },
      {
        "id": "zi-8",
        "title": "The Blue FRAKTA Bag Hoarder",
        "definition": "Wearing 4 reinforced blue plastic bags like waterproof medieval chainmail armor.",
        "emoji": "🛍️"
      },
      {
        "id": "zi-9",
        "title": "The Display-Bed Deserter",
        "definition": "Sleeping peacefully under a display duvet while the horde bangs violently on the plate-glass doors.",
        "emoji": "🛏️"
      },
      {
        "id": "zi-10",
        "title": "The Pronunciation Martyr",
        "definition": "Refuses to hand over survival weapons unless survivors pronounce \"FJÄLLBO\" correctly.",
        "emoji": "🇸🇪"
      }
    ]
  },
  {
    "id": "morning-after-18",
    "name": "The Morning After & Walk of Shame (18+)",
    "prompt": "It's 8:00 AM on Sunday after a chaotic party night. Which archetype are you?",
    "is18Plus": true,
    "roles": [
      {
        "id": "ma-1",
        "title": "The Sunglasses Indoors",
        "definition": "Wearing dark designer shades at breakfast pretending the kitchen lights aren't searing their retinas.",
        "emoji": "🕶️"
      },
      {
        "id": "ma-2",
        "title": "The Text Log Archeologist",
        "definition": "Waking up in a cold sweat, furiously scrolling through sent texts, voice memos, and call logs with one eye closed.",
        "emoji": "📱"
      },
      {
        "id": "ma-3",
        "title": "The Floor Sleep Diplomat",
        "definition": "Somehow ended up sleeping under a coat rack wrapped in a shower curtain, claiming it was 'surprisingly ergonomic'.",
        "emoji": "🧥"
      },
      {
        "id": "ma-4",
        "title": "The Uber Confessor",
        "definition": "Spent the entire 20-minute ride home telling the driver their deepest childhood trauma and relationship regrets.",
        "emoji": "🚕"
      },
      {
        "id": "ma-5",
        "title": "The Mismatched Sock Nomad",
        "definition": "Wearing one sneaker, one slip-on sandal, someone else's oversized hoodie, and supreme unearned confidence.",
        "emoji": "🧦"
      },
      {
        "id": "ma-6",
        "title": "The 4 AM Gourmet Chef",
        "definition": "Left a charred quesadilla in the microwave, three open jars of salsa on the rug, and zero regrets.",
        "emoji": "🌮"
      },
      {
        "id": "ma-7",
        "title": "The French Exit Phantom",
        "definition": "Vanished without saying goodbye at 11:30 PM; currently sipping iced matcha at home while everyone thinks they were kidnapped.",
        "emoji": "👻"
      },
      {
        "id": "ma-8",
        "title": "The Gatorade Evangelist",
        "definition": "Chugged two blue sports drinks, three Ibuprofens, and is now lecturing everyone on cellular hydration.",
        "emoji": "⚡"
      },
      {
        "id": "ma-9",
        "title": "The Memory Keeper",
        "definition": "The only sober one who remembers every single embarrassing confession, drunken dance battle, and bad decision made by the room.",
        "emoji": "🧠"
      },
      {
        "id": "ma-10",
        "title": "The Optimistic Stumbler",
        "definition": "Wakes up still humming the club bassline, claiming 'Honestly, I feel completely fine' before immediately lying back down.",
        "emoji": "💃"
      }
    ]
  },
  {
    "id": "dating-app-flags-18",
    "name": "Dating App Red & Green Flags (18+)",
    "prompt": "If your dating habits and romance history were put on trial, which archetype are you?",
    "is18Plus": true,
    "roles": [
      {
        "id": "df-1",
        "title": "The 'Fluent in Sarcasm'",
        "definition": "Bio says 'love to laugh, tacos, and travel'; sends messages consisting entirely of reaction GIFs and cryptic cynicism.",
        "emoji": "🚩"
      },
      {
        "id": "df-2",
        "title": "The Accidental Ghost",
        "definition": "Has 47 unread matches, stared at a message for three days trying to craft the perfect reply, then forgot forever.",
        "emoji": "👻"
      },
      {
        "id": "df-3",
        "title": "The Profile Detective",
        "definition": "Knows your ex's middle name, your high school mascot, and your LinkedIn endorsements within 6 minutes of matching.",
        "emoji": "🕵️"
      },
      {
        "id": "df-4",
        "title": "The Golden Retriever Dater",
        "definition": "Enthusiastic about literally everything; plans a 4-course dinner and an axe-throwing tournament for date #1.",
        "emoji": "🐶"
      },
      {
        "id": "df-5",
        "title": "The Situationship Veteran",
        "definition": "Has been 'just seeing where things go' for 14 consecutive months with three different people.",
        "emoji": "🔄"
      },
      {
        "id": "df-6",
        "title": "The Over-Sharer on Drink Two",
        "definition": "Drops their entire astrological birth chart, family drama, and credit score before the appetizers arrive.",
        "emoji": "🍷"
      },
      {
        "id": "df-7",
        "title": "The 'Must Love Dogs' Extremist",
        "definition": "Has four photos holding someone else's golden retriever; secretly allergic to dogs.",
        "emoji": "🐕"
      },
      {
        "id": "df-8",
        "title": "The Voice Note Novelist",
        "definition": "Sends an 8-minute uninterrupted podcast episode instead of typing 'sounds good'.",
        "emoji": "🎙️"
      },
      {
        "id": "df-9",
        "title": "The 45-Minute Playlist Romantic",
        "definition": "Curates a 45-song Spotify mixtape for someone they matched with 45 minutes ago.",
        "emoji": "🎵"
      },
      {
        "id": "df-10",
        "title": "The 'Check Please' Speedrunner",
        "definition": "Spots one mild political disagreement or chewing quirk and immediately fakes an emergency work call.",
        "emoji": "🏃"
      }
    ]
  },
  {
    "id": "bedroom-disasters-18",
    "name": "Bedroom Roleplay Disasters (18+)",
    "prompt": "When things get spicy in the bedroom, what's your ultimate disaster archetype?",
    "is18Plus": true,
    "roles": [
      {
        "id": "rd-1",
        "title": "The Traffic Cop Who Cites Codes",
        "definition": "Starts frisking, pauses to lecture you on brake light violations and city ordinances.",
        "emoji": "👮"
      },
      {
        "id": "rd-2",
        "title": "The Giggle Attack Saboteur",
        "definition": "Tries to whisper something sultry, makes eye contact, and bursts into uncontrollable hysterical snorting.",
        "emoji": "🤭"
      },
      {
        "id": "rd-3",
        "title": "The Over-Ambitious Acrobat",
        "definition": "Saw a gymnastic pose in a magazine; pulls a hamstring and needs ice wrapped in a tea towel within 90 seconds.",
        "emoji": "🤸"
      },
      {
        "id": "rd-4",
        "title": "The Background Music Critic",
        "definition": "Stops everything because the shuffle playlist transitioned from smooth R&B to the Shrek soundtrack.",
        "emoji": "🎶"
      },
      {
        "id": "rd-5",
        "title": "The French Accent Failure",
        "definition": "Attempts a mysterious European whisper, ends up sounding like an angry cartoon chef from Ratatouille.",
        "emoji": "🥖"
      },
      {
        "id": "rd-6",
        "title": "The Pillow Fort Architect",
        "definition": "Takes 35 minutes optimizing the pillow ergonomic incline and lighting angles before anything even starts.",
        "emoji": "🏰"
      },
      {
        "id": "rd-7",
        "title": "The Scented Candle Hazard",
        "definition": "Lit six lavender soy candles for mood; sets a sleeve on fire while reaching for water.",
        "emoji": "🕯️"
      },
      {
        "id": "rd-8",
        "title": "The 'Did You Lock the Front Door?'",
        "definition": "Suddenly freezes mid-passion with wide eyes, convinced someone is breaking in or the oven is on.",
        "emoji": "🚪"
      },
      {
        "id": "rd-9",
        "title": "The Tickle-Triggered Defender",
        "definition": "Has one hyper-sensitive spot on their ribs; will reflexively elbow you into the headboard if grazed.",
        "emoji": "⚡"
      },
      {
        "id": "rd-10",
        "title": "The Sheet Thread-Count Snob",
        "definition": "Spends the post-game cuddle critiquing the polyester blend and asking if these are Egyptian cotton.",
        "emoji": "🛏️"
      }
    ]
  },
  {
    "id": "dirty-secrets-18",
    "name": "Dirty Little Secrets in the Room (18+)",
    "prompt": "Which slightly scandalous, shameless secret describes your inner soul?",
    "is18Plus": true,
    "roles": [
      {
        "id": "ds-1",
        "title": "The Ex's Vacation Stalker",
        "definition": "Has monitored an ex's new partner's vacation stories from an alternate account without leaving a single trace.",
        "emoji": "🔍"
      },
      {
        "id": "ds-2",
        "title": "The Bathroom Mirror Pop Star",
        "definition": "Performs full Coachella headline choreography with hairbrush microphone while the shower warms up.",
        "emoji": "🎤"
      },
      {
        "id": "ds-3",
        "title": "The Regifted Luxury Scandal",
        "definition": "Took an expensive gift from someone they disliked and regifted it to their best friend with genuine tears.",
        "emoji": "🎁"
      },
      {
        "id": "ds-4",
        "title": "The Fake Emergency Fabricator",
        "definition": "Has invented a dying goldfish or leaking radiator to escape a terrible first date within 15 minutes.",
        "emoji": "🐟"
      },
      {
        "id": "ds-5",
        "title": "The Fridge Sneak at 3 AM",
        "definition": "Eats leftover shredded cheese straight out of the bag in the dark like a feral goblin.",
        "emoji": "🧀"
      },
      {
        "id": "ds-6",
        "title": "The Online Cart Hoarder",
        "definition": "Has $4,000 worth of leather jackets and designer boots in carts across 12 tabs with zero intention of buying.",
        "emoji": "🛒"
      },
      {
        "id": "ds-7",
        "title": "The Secret Drama Instigator",
        "definition": "Whispers 'OMG did you hear about...' knowing full well they invented the rumor 5 minutes ago for drama.",
        "emoji": "🤫"
      },
      {
        "id": "ds-8",
        "title": "The Towel Reuse Extremist",
        "definition": "Believes bath towels are permanently clean because 'I'm clean when I use it'; hasn't washed it since June.",
        "emoji": "🧼"
      },
      {
        "id": "ds-9",
        "title": "The Movie Lie Expert",
        "definition": "Nodded vigorously through a 30-minute discussion of The Godfather having never seen a single scene.",
        "emoji": "🎬"
      },
      {
        "id": "ds-10",
        "title": "The Accidental Thirst Trap Poster",
        "definition": "Posts a photo 'showing off my new bookshelf' where the bookshelf is out of focus in the top 5% of the frame.",
        "emoji": "📸"
      }
    ]
  }
];

/** Selects exactly N roles for N players from the given category */
export function selectRolesForN(category: RolecallCategory, n: number): RoleItem[] {
  const shuffled = [...category.roles].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(n, shuffled.length));
}
