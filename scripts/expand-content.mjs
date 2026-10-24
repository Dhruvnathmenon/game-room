// scripts/expand-content.mjs
// Comprehensive content generator and updater for Game Room
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const seedPath = join(__dirname, '../src/data/seed.json');
const seed = JSON.parse(readFileSync(seedPath, 'utf8'));

// -------------------------------------------------------------
// 1. EXPANDED PSYCH DECKS
// -------------------------------------------------------------

const wildFacts = [
  // Existing
  { prompt: "A group of flamingos is called a ____.", answer: "flamboyance" },
  { prompt: "Honey never spoils. Archaeologists have found edible honey in ancient ____ tombs.", answer: "Egyptian" },
  { prompt: "Octopuses have this many hearts: ____.", answer: "three" },
  { prompt: "The shortest war in recorded history, between Britain and Zanzibar in 1896, lasted about ____ minutes.", answer: "38" },
  { prompt: "Bananas are technically classified as a type of ____.", answer: "berry" },
  { prompt: "Wombat poop is famously shaped like ____.", answer: "cubes" },
  { prompt: "The only letter that does not appear in any US state name is ____.", answer: "Q" },
  { prompt: "A day on Venus is longer than its ____.", answer: "year" },
  { prompt: "Sea otters hold hands while sleeping so they do not ____.", answer: "drift apart" },
  { prompt: "The Eiffel Tower can grow up to 15 cm taller in summer because of ____.", answer: "thermal expansion of the iron" },
  { prompt: "A shrimp's heart is located in its ____.", answer: "head" },
  { prompt: "Scotland's national animal is the ____.", answer: "unicorn" },
  { prompt: "Cows have best friends and get stressed when they are ____.", answer: "separated from them" },
  { prompt: "The inventor of the Pringles can, Fredric Baur, had his ashes buried in a ____.", answer: "Pringles can" },
  { prompt: "Oxford University is older than the ____ Empire.", answer: "Aztec" },

  // New curated additions
  { prompt: "In 2008, Norway officially knighted a king penguin named ____.", answer: "Nils Olav" },
  { prompt: "Before modern toilet paper was invented, Americans commonly used dried ____ in outhouses.", answer: "corn cobs" },
  { prompt: "In 1923, jockey Frank Hayes won a horse race at Belmont Park despite being ____ when crossing the finish line.", answer: "dead" },
  { prompt: "The tiny plastic sheath at the end of a shoelace is called an ____.", answer: "aglet" },
  { prompt: "In Switzerland, it is illegal to own just one ____ because they get lonely.", answer: "guinea pig" },
  { prompt: "During World War II, the British government invented the myth that carrots give pilots ____ to hide radar technology.", answer: "night vision" },
  { prompt: "The founder of Match.com, Gary Kremen, famously lost his girlfriend to a man she met on ____.", answer: "Match.com" },
  { prompt: "An 1808 duel between two Frenchmen was fought while floating in ____.", answer: "hot air balloons" },
  { prompt: "In 16th-century Europe, wealthy aristocrats rented ____ to carry under their arms as status symbols.", answer: "pineapples" },
  { prompt: "Hawaiian pizza with ham and pineapple was actually invented in ____.", answer: "Canada" },
  { prompt: "A single average cumulus cloud weighs roughly 1.1 million ____.", answer: "pounds" },
  { prompt: "Nintendo was originally founded in 1889 as a manufacturer of ____.", answer: "handmade playing cards" },
  { prompt: "In 1998, Sony accidentally released 700,000 camcorders with a night-vision filter that could see through ____.", answer: "dark clothing" },
  { prompt: "Nutella was created during World War II when an Italian baker added ____ to chocolate to stretch short cocoa rations.", answer: "hazelnuts" },
  { prompt: "Ancient Romans used bottled Portuguese ____ as mouthwash to whiten teeth.", answer: "urine" },
  { prompt: "The medical term for the fear of long words is ____.", answer: "hippopotomonstrosesquippedaliophobia" },
  { prompt: "Before the color orange had a name in English, people simply called it ____.", answer: "yellow-red" },
  { prompt: "In 1834, ketchup was sold and patented across America as medicine to treat ____.", answer: "indigestion" },
  { prompt: "The chemical friction match was invented several years after the ____.", answer: "cigarette lighter" },
  { prompt: "Sea otters have a specialized skin pouch under their arms used to store their favorite ____.", answer: "rock" },
  { prompt: "Sloths can slow their heart rate and hold their breath underwater for up to ____ minutes, longer than dolphins.", answer: "40" },
  { prompt: "The copper-rich blood of horseshoe crabs is naturally colored ____.", answer: "bright blue" },
  { prompt: "The inventor of the Frisbee, Walter Morrison, was cremated and his ashes were molded into a ____.", answer: "Frisbee" },
  { prompt: "Crows can recognize human faces and will teach their children to hold a grudge and dive-bomb specific ____.", answer: "people" },
  { prompt: "In 1896, the first driver in the world to be arrested for speeding was driving at ____ miles per hour.", answer: "8" },
  { prompt: "A group of pugs is formally known in English as a ____.", answer: "grumble" },
  { prompt: "The dot placed over the lowercase letters 'i' and 'j' is called a ____.", answer: "tittle" },
  { prompt: "The world's oldest surviving written recipe is a 3,900-year-old Sumerian poem honoring the goddess of ____.", answer: "beer" },
  { prompt: "In 19th-century Britain, 'knocker-uppers' were hired to wake sleeping factory workers by shooting ____ at their windows.", answer: "dried peas" },
  { prompt: "Astronauts on the Apollo missions could not burp in space because gravity does not separate liquid from ____ in their stomachs.", answer: "gas" },
  { prompt: "A snail can sleep continuously for up to ____ years when the weather is too dry.", answer: "three" },
  { prompt: "The national flag of Mozambique features an image of a hoe and an ____ rifle.", answer: "AK-47" },
  { prompt: "Male koalas have two ____.", answer: "penises" },
  { prompt: "The inventor of the telephone, Alexander Graham Bell, proposed answering calls with the word '____' instead of 'Hello'.", answer: "Ahoy" },
  { prompt: "Before eraser rubber was discovered, artists commonly erased pencil marks using rolled-up balls of ____.", answer: "white bread" },
  { prompt: "Bees have been observed in laboratories playing with tiny wooden ____ just for fun.", answer: "balls" },
  { prompt: "A jiffy is an actual scientific unit of time equal to approximately 1/100th of a ____.", answer: "second" },
  { prompt: "The first webcam was set up at Cambridge University in 1991 exclusively to monitor the status of a ____.", answer: "coffee pot" },
  { prompt: "Butterflies taste food using chemical receptors located on their ____.", answer: "feet" },
  { prompt: "The plastic ring left under a bottle cap after you open it is called a ____.", answer: "coracle" },
  { prompt: "Because metal shrinks in extreme cold, the Eiffel Tower shrinks by about 6 inches during the ____.", answer: "winter" },
  { prompt: "Pineapples take almost ____ years to grow a single fruit from a plant.", answer: "three" },
  { prompt: "Turtles are able to absorb oxygen and breathe through their ____ while hibernating in winter.", answer: "butt" }
];

const oddWords = [
  // Existing
  { prompt: "What does the word GONGOOZLER mean?", answer: "A person who enjoys watching canal boats" },
  { prompt: "What does the word PETRICHOR mean?", answer: "The smell of rain on dry earth" },
  { prompt: "What does the word DEFENESTRATE mean?", answer: "To throw someone out of a window" },
  { prompt: "What does the word ULTRACREPIDARIAN mean?", answer: "Someone who gives opinions on things they know nothing about" },
  { prompt: "What does the word ABSQUATULATE mean?", answer: "To leave abruptly" },
  { prompt: "What does the word COLLYWOBBLES mean?", answer: "A stomach ache or sudden nervousness" },
  { prompt: "What does the word SNOLLYGOSTER mean?", answer: "A shrewd, unprincipled person" },
  { prompt: "What does the word BORBORYGMUS mean?", answer: "A rumbling noise in the stomach" },
  { prompt: "What does the word QUOCKERWODGER mean?", answer: "A wooden puppet, or a politician controlled by others" },
  { prompt: "What does the word TITTYNOPE mean?", answer: "A small amount of something left over" },
  { prompt: "What does the word LIMERENCE mean?", answer: "The state of being intensely infatuated with someone" },
  { prompt: "What does the word PETTIFOGGER mean?", answer: "A lawyer who engages in petty quibbling" },
  { prompt: "What does the word SONDER mean?", answer: "Realizing that every stranger has a life as complex as your own" },
  { prompt: "What does the word FLUMMOX mean?", answer: "To bewilder or confuse" },

  // New curated additions
  { prompt: "What does the word CALLIPYGIAN mean?", answer: "Having beautifully shaped buttocks" },
  { prompt: "What does the word TSUNDOKU mean?", answer: "The habit of buying books and piling them up unread" },
  { prompt: "What does the word OVERMORROW mean?", answer: "The day after tomorrow" },
  { prompt: "What does the word EREESTERDAY mean?", answer: "The day before yesterday" },
  { prompt: "What does the word PHILTRUM mean?", answer: "The vertical groove between the nose and upper lip" },
  { prompt: "What does the word JENTACULAR mean?", answer: "Pertaining to breakfast" },
  { prompt: "What does the word SPANGHEW mean?", answer: "To launch a frog or toad violently into the air" },
  { prompt: "What does the word GASTROMANCY mean?", answer: "Divination or fortune-telling through stomach rumblings" },
  { prompt: "What does the word SLUBBERDEGULLION mean?", answer: "A slovenly, worthless scoundrel" },
  { prompt: "What does the word FARTLEK mean?", answer: "A Swedish athletic training technique alternating fast and slow running" },
  { prompt: "What does the word GIGGLEMUG mean?", answer: "A person whose face is habitually smiling" },
  { prompt: "What does the word PANJANDRUM mean?", answer: "A pompous, self-important official" },
  { prompt: "What does the word BUMBERSHOOT mean?", answer: "An umbrella" },
  { prompt: "What does the word MUGWUMP mean?", answer: "A person who remains aloof or politically neutral" },
  { prompt: "What does the word AGNOSTOLOGY mean?", answer: "The academic study of ignorance and its cultural production" },
  { prompt: "What does the word COCKALORUM mean?", answer: "A small man with a ridiculously high opinion of himself" },
  { prompt: "What does the word POGONOTROPHY mean?", answer: "The act of cultivating and growing a beard" },
  { prompt: "What does the word TARADIDDLE mean?", answer: "A small fib or pretentious nonsense" },
  { prompt: "What does the word GROK mean?", answer: "To understand something deeply and intuitively" },
  { prompt: "What does the word NOCTAMBULIST mean?", answer: "A sleepwalker" },
  { prompt: "What does the word CRAPULENCE mean?", answer: "Sickness caused by excessive eating or drinking" },
  { prompt: "What does the word BIBLIOKLEPT mean?", answer: "A person who steals books" },
  { prompt: "What does the word OMPHALEPSIS mean?", answer: "Gazing intently at one's own navel as a form of meditation" },
  { prompt: "What does the word XEROPHAGY mean?", answer: "A diet consisting strictly of dried foods" },
  { prompt: "What does the word BATRACHOMYOMACHIA mean?", answer: "A silly, petty altercation over nothing (literally 'Battle of Frogs and Mice')" },
  { prompt: "What does the word BLATHERSKITE mean?", answer: "A person who talks constantly without making any sense" },
  { prompt: "What does the word DEIPNOSOPHIST mean?", answer: "A person skilled in witty dinner conversation" },
  { prompt: "What does the word ERGOPHOBIA mean?", answer: "An abnormal or irrational fear of work" },
  { prompt: "What does the word FOOZLE mean?", answer: "To bungle, mishandle, or play a sports stroke clumsily" },
  { prompt: "What does the word GABERLUNZIE mean?", answer: "A wandering beggar or mendicant" },
  { prompt: "What does the word HIRCOSERVUS mean?", answer: "A mythical creature that is half-goat and half-stag" },
  { prompt: "What does the word INGLUVIEST mean?", answer: "Gluttonous or voracious" },
  { prompt: "What does the word JUGULATE mean?", answer: "To cut the throat of, or to silence decisively" },
  { prompt: "What does the word KAKORRHAPHIOPHOBIA mean?", answer: "An abnormal, intense fear of failure" },
  { prompt: "What does the word LANT mean?", answer: "Stale urine historically stored and used for washing wool" },
  { prompt: "What does the word MUMBLECRUST mean?", answer: "A toothless old beggar from medieval theater" },
  { prompt: "What does the word NUDNIK mean?", answer: "A pestering, nagging, or irritating nuisance of a person" },
  { prompt: "What does the word OBFUSCATE mean?", answer: "To make obscure, unclear, or unintelligible" },
  { prompt: "What does the word PANTOPHOBIA mean?", answer: "A persistent, irrational fear of absolutely everything" },
  { prompt: "What does the word QUISQUILIOUS mean?", answer: "Made of trash or rubbish" },
  { prompt: "What does the word RAMSHACKLE mean?", answer: "In a state of severe disrepair or likely to collapse" }
];

const standsFor = [
  // Existing
  { prompt: "SCUBA stands for ____.", answer: "Self-Contained Underwater Breathing Apparatus" },
  { prompt: "RADAR stands for ____.", answer: "Radio Detection And Ranging" },
  { prompt: "LASER stands for ____.", answer: "Light Amplification by Stimulated Emission of Radiation" },
  { prompt: "SONAR stands for ____.", answer: "Sound Navigation And Ranging" },
  { prompt: "NASA stands for ____.", answer: "National Aeronautics and Space Administration" },
  { prompt: "SIM, as in SIM card, stands for ____.", answer: "Subscriber Identity Module" },
  { prompt: "PIN, as in PIN number, stands for ____.", answer: "Personal Identification Number" },
  { prompt: "ZIP, as in ZIP code, stands for ____.", answer: "Zone Improvement Plan" },
  { prompt: "AWOL stands for ____.", answer: "Absent Without Official Leave" },
  { prompt: "TASER stands for ____.", answer: "Thomas A. Swift's Electric Rifle" },
  { prompt: "CAPTCHA stands for ____.", answer: "Completely Automated Public Turing test to tell Computers and Humans Apart" },
  { prompt: "WiFi was not an acronym. The name was invented by a branding firm to sound like ____.", answer: "Hi-Fi" },

  // New curated additions
  { prompt: "GIF stands for ____.", answer: "Graphics Interchange Format" },
  { prompt: "JPEG stands for ____.", answer: "Joint Photographic Experts Group" },
  { prompt: "USB stands for ____.", answer: "Universal Serial Bus" },
  { prompt: "GPS stands for ____.", answer: "Global Positioning System" },
  { prompt: "HDMI stands for ____.", answer: "High-Definition Multimedia Interface" },
  { prompt: "PDF stands for ____.", answer: "Portable Document Format" },
  { prompt: "URL stands for ____.", answer: "Uniform Resource Locator" },
  { prompt: "LEGO is a contraction of the Danish phrase 'leg godt', which translates to '____'.", answer: "play well" },
  { prompt: "IKEA is an acronym formed from the founder's initials, his family farm, and his village: Ingvar Kamprad, ____, and Agunnaryd.", answer: "Elmtaryd" },
  { prompt: "SPAM canned meat was created as a portmanteau of the words 'spiced' and '____'.", answer: "ham" },
  { prompt: "ADIDAS was not an acronym for sports. It was named after its German founder, ____ Dassler.", answer: "Adolf (Adi)" },
  { prompt: "PEZ candy was named by taking letters from the German word for peppermint: ____.", answer: "PfeffErminZ" },
  { prompt: "WD-40 stands for 'Water Displacement, 40th ____'.", answer: "Formula" },
  { prompt: "3M company originally stood for Minnesota Mining and ____.", answer: "Manufacturing" },
  { prompt: "M&M's candies were named after the two founders, Forrest Mars and Bruce ____.", answer: "Murrie" },
  { prompt: "NERF, the toy brand, stands for Non-Expanding ____ Foam.", answer: "Recreational" },
  { prompt: "SWAT team stands for Special Weapons And ____.", answer: "Tactics" },
  { prompt: "OLED display technology stands for Organic Light-____ Diode.", answer: "Emitting" },
  { prompt: "SMS text messaging stands for Short ____ Service.", answer: "Message" },
  { prompt: "RAM in computers stands for Random ____ Memory.", answer: "Access" },
  { prompt: "VPN stands for Virtual ____ Network.", answer: "Private" },
  { prompt: "BLT sandwich stands for Bacon, Lettuce, and ____.", answer: "Tomato" },
  { prompt: "CCTV security camera stands for Closed-____ Television.", answer: "Circuit" },
  { prompt: "POTUS stands for President Of The ____.", answer: "United States" },
  { prompt: "FLOTUS stands for First Lady Of The ____.", answer: "United States" },
  { prompt: "SCOTUS stands for Supreme Court Of The ____.", answer: "United States" },
  { prompt: "EPCOT at Disney World stands for Experimental Prototype Community Of ____.", answer: "Tomorrow" },
  { prompt: "MODEM is a portmanteau of the words Modulator and ____.", answer: "Demodulator" },
  { prompt: "PIXEL is a portmanteau of the words 'Picture' and '____'.", answer: "Element" },
  { prompt: "BIT in computer data is a portmanteau of 'Binary' and '____'.", answer: "Digit" },
  { prompt: "CFL lightbulbs stand for Compact ____ Lamp.", answer: "Fluorescent" },
  { prompt: "ATM stands for Automated ____ Machine.", answer: "Teller" },
  { prompt: "AM and PM in time stand for Ante Meridiem and ____ Meridiem.", answer: "Post" },
  { prompt: "SOS does not stand for 'Save Our Souls'. It was chosen for Morse code because it was ____ to transmit.", answer: "easy and distinct" },
  { prompt: "NASDAQ stands for National Association of Securities Dealers Automated ____.", answer: "Quotations" }
];

const bizarreLaws = [
  { prompt: "In Milan, Italy, an ancient legal statute requires citizens to ____ in public at all times, with exceptions only for funerals and hospitals.", answer: "smile" },
  { prompt: "In Samoa, it is legally classified as a crime to forget your wife's ____.", answer: "birthday" },
  { prompt: "Under Section 32 of Britain's Salmon Act 1986, it is illegal to handle a salmon under ____ circumstances.", answer: "suspicious" },
  { prompt: "In France, it is illegal to name a pet pig ____.", answer: "Napoleon" },
  { prompt: "In Quitman, Georgia, it is literally illegal for a chicken to cross the ____.", answer: "road" },
  { prompt: "In Singapore, the commercial import and sale of non-dental ____ has been strictly banned since 1992.", answer: "chewing gum" },
  { prompt: "In Victoria, Australia, an old statute forbids wearing hot pink pants after noon on ____.", answer: "Sunday" },
  { prompt: "In Georgia, USA, an archaic law forbids carrying an ice cream cone in your back pocket on ____.", answer: "Sunday" },
  { prompt: "In Blythe, California, municipal code says you may only wear cowboy boots in public if you personally own at least two ____.", answer: "cows" },
  { prompt: "In Scotland, if a stranger knocks on your door asking to use your ____, traditional hospitality law dictates you must allow them in.", answer: "toilet" },
  { prompt: "On the tourist island of Capri, Italy, the mayor banned noisy wooden ____ to preserve peace and quiet.", answer: "flip-flops / clogs" },
  { prompt: "In Arizona, it is illegal to allow a donkey to sleep inside your ____.", answer: "bathtub" },
  { prompt: "In Thailand, it is illegal to step outside your private residence without wearing ____.", answer: "underwear" },
  { prompt: "In Baltimore, Maryland, municipal code makes it illegal to bring a pet ____ inside a movie theater.", answer: "lion" },
  { prompt: "In Eureka, Nevada, it is technically illegal for a man with a mustache to ____ a woman.", answer: "kiss" },
  { prompt: "In South Australia, unlawfully disrupting or interrupting a church wedding can lead to up to two years in ____.", answer: "prison" },
  { prompt: "In Gainesville, Georgia, the 'Poultry Capital of the World', city ordinance dictates fried chicken must be eaten with your ____.", answer: "bare hands" },
  { prompt: "Under Japan's 'Metabo Law', companies must measure the ____ of employees aged 40 to 74 every year.", answer: "waistlines" },
  { prompt: "In Athens, Greece, tourists are prohibited from wearing ____ at the Parthenon and historic monuments.", answer: "high heels" },
  { prompt: "In Oklahoma, it is illegal under state sports regulations to engage in competitive wrestling with a ____.", answer: "bear" },
  { prompt: "In Turin, Italy, pet owners must walk their dogs at least ____ times per day or face a €500 fine.", answer: "three" },
  { prompt: "In South Dakota, it is strictly forbidden by law to fall asleep inside a cheese ____.", answer: "factory" },
  { prompt: "On Germany's high-speed Autobahn highway, it is strictly illegal to run out of ____.", answer: "fuel" },
  { prompt: "In Switzerland, apartment tenant guidelines consider it illegal noise pollution to flush your toilet after ____ PM.", answer: "10" },
  { prompt: "In York, England, ancient law allegedly made it legal to shoot a Scotsman with a bow and arrow, except on ____.", answer: "Sunday" },
  { prompt: "In Victoria, British Columbia, street performers are legally barred from making balloon animals shaped like ____.", answer: "poodles" },
  { prompt: "In Victoria, Australia, it used to be illegal for anyone who wasn't a licensed electrician to change a home ____.", answer: "lightbulb" },
  { prompt: "In La Paz, Bolivia, married women are legally restricted to drinking only one glass of ____ in a public restaurant.", answer: "wine" },
  { prompt: "In Sarpourenx, France, the mayor passed an official decree forbidding residents from ____ within town borders without a pre-purchased cemetery plot.", answer: "dying" },
  { prompt: "In Canada, federal currency regulations prohibit paying for an item worth more than $5 using only ____.", answer: "nickels" },
  { prompt: "In Oshawa, Ontario, it is technically illegal under local bylaws to climb a ____ in city parks.", answer: "tree" },
  { prompt: "In Honolulu, Hawaii, it is an infraction to walk across a crosswalk while looking at a ____.", answer: "smartphone" },
  { prompt: "In the United Kingdom, it is legally considered treason to place a postal stamp featuring the monarch's head ____.", answer: "upside down" },
  { prompt: "In Venice, Italy, tourists face hefty fines if caught feeding the ____ in St. Mark's Square.", answer: "pigeons" },
  { prompt: "In Carmel-by-the-Sea, California, women need a municipal permit from City Hall to wear shoes with heels taller than ____ inches.", answer: "two" },
  { prompt: "In Eraclea, Italy, building a sandcastle on the public beach is punished with a €250 fine because it obstructs ____.", answer: "strolling walkers" },
  { prompt: "In Thailand, it is a criminal offense to step on paper currency because it bears the portrait of the ____.", answer: "King" },
  { prompt: "In Australia, it is an illegal offense to impersonate a ____ without an official government license.", answer: "fortune teller" },
  { prompt: "In Washington State, an official law makes it a crime to harass or poach a ____, acknowledging it as an endangered species.", answer: "Bigfoot (Sasquatch)" },
  { prompt: "In North Carolina, it is against the law to plow your cotton fields using an ____.", answer: "elephant" }
];

const absurdInventions = [
  { prompt: "In 1963, an inventor patented a 'Cat-Mewing Machine' that mechanical device that meowed 10 times a minute to frighten away ____.", answer: "mice and rats" },
  { prompt: "In 1995, a Japanese inventor patented the 'Subway Chin Rest', a tripod designed to let sleepy commuters rest their chin while ____.", answer: "standing on a train" },
  { prompt: "In 1989, a patent was granted for a 'Greenhouse Helmet', an airtight glass bowl containing potted plants intended to supply the wearer with fresh ____.", answer: "oxygen" },
  { prompt: "In 1970, a US patent was filed for a bird diaper designed specifically for pet ____.", answer: "parakeets and pigeons" },
  { prompt: "A 19th-century patent proposed the 'Coffin Torpedo', an explosive spring-gun buried inside a grave to kill ____.", answer: "grave robbers" },
  { prompt: "In 1955, an inventor unveiled motorized roller skates powered by an 8-pound gasoline engine worn as a ____.", answer: "backpack" },
  { prompt: "In 2005, an inventor patented the 'Beerbrella', a miniature umbrella designed to attach to a bottle neck to prevent beer from being warmed by the ____.", answer: "sun" },
  { prompt: "The 'DaddiLongLegs' patent was an ergonomic saddle that strapped onto a father's thighs so a toddler could ride on his ____.", answer: "shoulders" },
  { prompt: "In 1939, a Canadian inventor designed a plastic cone mask to protect women's makeup from ____ storms.", answer: "snow and rain" },
  { prompt: "In 1964, a French inventor designed shoes equipped with miniature ____ on the soles to help cross muddy streets.", answer: "stilts" },
  { prompt: "A 1999 patent titled 'Apparatus for Simulating a High Five' was an artificial plastic arm designed for lonely people watching ____.", answer: "sports games" },
  { prompt: "In 1931, an Italian engineer created a monowheel motorcycle where the driver sat directly inside the ____.", answer: "single giant wheel" },
  { prompt: "In 1954, an inventor created the 'Smoker's Umbrella', which featured a tiny exhaust pipe to vent out ____.", answer: "cigarette smoke" },
  { prompt: "In 2012, a Japanese company released 'Bubble Wrap Suits', full-body pajamas made of pop-able air plastic to relieve ____.", answer: "stress" },
  { prompt: "A 1974 patent described a toilet seat equipped with a built-in scale that would loudly announce your ____ when you sat down.", answer: "weight" },
  { prompt: "In 1968, an inventor created motorized surfboard skis driven by a small outboard engine steered with ____.", answer: "reins" },
  { prompt: "In 1925, an inventor designed 'Speedometer Glasses' for motorists that projected driving speed onto their ____.", answer: "eyelids" },
  { prompt: "In 1982, a patent was granted for an 'Alarm Fork' that flashed a red light if the diner was chewing too ____.", answer: "quickly" },
  { prompt: "In 1953, a company marketed 'Butter in a Glue Stick', designed to spread cold butter without tearing ____.", answer: "toast" },
  { prompt: "A 1996 US patent described a motorized ice cream cone that automatically ____ the scoop while you held your tongue still.", answer: "rotated" },
  { prompt: "In 1912, inventor Franz Reichelt died testing a wearable parachute suit by jumping off the ____.", answer: "Eiffel Tower" },
  { prompt: "In 1962, a Finnish patent proposed a sauna heated entirely by the exhaust pipe of a parked ____.", answer: "car" },
  { prompt: "A 2008 invention called the 'Hug Shirt' sent simulated tactile hugs over Bluetooth using miniature heating pads and ____.", answer: "air bladders" },
  { prompt: "In 1978, a patent was filed for a clock that shot fragrant ____ into the bedroom instead of ringing an alarm bell.", answer: "perfume" },
  { prompt: "In 1948, a British inventor demonstrated an amphibious bicycle fitted with four hollow wooden ____.", answer: "beer barrels" },
  { prompt: "In 2015, an Australian company raised \$12 million to invent a beehive that dispensed pure honey straight from a ____.", answer: "tap" },
  { prompt: "A 1986 Japanese invention called 'The Butter Mill' was a handheld grater that turned solid sticks of butter into fine ____.", answer: "ribbons" },
  { prompt: "In 1937, a doctor patented a motorized crib designed to shake infants at a frequency of 100 vibrations per minute to cure ____.", answer: "colic" },
  { prompt: "In 1997, an inventor patented a collar for dogs that translated barking sounds into English synthesized ____.", answer: "speech" },
  { prompt: "A 1903 patent proposed an anti-eating face cage with a padlock to prevent wearers from midnight ____.", answer: "snacking" }
];

const historicalGlitches = [
  { prompt: "In 1807, Napoleon Bonaparte was forced to flee when his hunting party was ambushed by thousands of tame ____.", answer: "rabbits" },
  { prompt: "In 1904, the Olympic marathon in St. Louis was nearly won by Frederick Lorz, who hitched a ride for 11 miles in an ____.", answer: "automobile" },
  { prompt: "In 1325, the Italian city-states of Bologna and Modena went to war over a stolen wooden ____.", answer: "oak bucket" },
  { prompt: "In 1932, the Australian military fought the 'Great Emu War' against 20,000 birds and was officially ____.", answer: "defeated" },
  { prompt: "During the War of 1812, a heavy hurricane and tornado struck Washington D.C., putting out the fires set by the British and killing more British soldiers than the ____.", answer: "American army" },
  { prompt: "In 1974, a man sneaked into the British Parliament building and attempted to deliver a speech while disguised as a giant ____.", answer: "chicken" },
  { prompt: "In 1919, a burst storage tank in Boston unleashed a 25-foot wave of fermented ____ moving at 35 mph, killing 21 people.", answer: "molasses" },
  { prompt: "In 1518, an epidemic in Strasbourg caused hundreds of people to uncontrollably ____ in the streets for days until they collapsed.", answer: "dance" },
  { prompt: "During the Cold War, the CIA spent \$20 million on 'Acoustic Kitty', a project to spy on the Soviet embassy using a cat with an implanted ____.", answer: "microphone and antenna" },
  { prompt: "In 1838, Mexico and France fought the 'Pastry War', which began after an angry French baker complained that Mexican officers looted his ____.", answer: "cake shop" },
  { prompt: "In 1961, the US Air Force accidentally dropped two nuclear bombs over North Carolina; on one bomb, three of four safety switches failed, leaving a single switch preventing a ____.", answer: "nuclear detonation" },
  { prompt: "In ancient Greece, the philosopher Chrysippus reportedly died of laughter after watching a donkey eat ____.", answer: "figs" },
  { prompt: "In 1977, the entire nation of Djibouti was granted independence from France, but their official new constitution was delayed because the typist lost their ____.", answer: "glasses" },
  { prompt: "In 1941, a bronze statue of Roman emperor Marcus Aurelius was painted green by Rome officials to camouflage it from ____.", answer: "Allied bombers" },
  { prompt: "In 1898, writer Morgan Robertson published a novella about an unsinkable ocean liner named the Titan that struck an iceberg in April and sank, 14 years before the ____.", answer: "Titanic" },
  { prompt: "In 1908, the Russian Olympic shooting team arrived in London 12 days late because Russia was still using the ____ Calendar.", answer: "Julian" },
  { prompt: "In 1788, the Austrian army mistakenly attacked its own troops at the Battle of Karánsebes after soldiers started fighting over barrels of ____.", answer: "schnapps" },
  { prompt: "King Charles II of England owned over 50 royal wigs and collected the pubic hairs of his mistresses to weave into a ____.", answer: "hat" },
  { prompt: "In 1923, an American dentist named Doc Carver toured the country thrilling crowds with horses that dove from 40-foot towers into a pool of ____.", answer: "water" },
  { prompt: "In 1969, the Cuyahoga River in Cleveland, Ohio was so heavily polluted with oil and industrial waste that the river itself caught ____.", answer: "on fire" },
  { prompt: "In 1903, Thomas Edison electrocuted an elephant named Topsy using alternating current to smear his rival, ____.", answer: "Nikola Tesla" },
  { prompt: "In 1672, a furious Dutch mob lynched and partially ate their own Prime Minister, ____.", answer: "Johan de Witt" },
  { prompt: "In 1971, a thief hijacked a Boeing 727, collected \$200,000 in cash, parachuted out the back over Washington state, and was never ____.", answer: "identified or found" },
  { prompt: "In 1567, a man named Hans Steininger died after tripping over his own 4.5-foot-long ____ and breaking his neck.", answer: "beard" },
  { prompt: "In 1945, the crew of the German submarine U-1206 was forced to scuttle their sub after the captain improperly operated the advanced high-pressure ____.", answer: "toilet" },
  { prompt: "In 1983, Soviet duty officer Stanislav Petrov averted global nuclear annihilation by correctly identifying an early warning satellite alert as a false reflection of ____ off clouds.", answer: "sunlight" },
  { prompt: "In 1913, Adolf Hitler, Leon Trotsky, Joseph Tito, Sigmund Freud, and Joseph Stalin all lived within a few square miles of each other in the city of ____.", answer: "Vienna" },
  { prompt: "In 1866, the tiny army of Liechtenstein went to war with 80 soldiers and returned with 81 because they made a friend in ____.", answer: "Italy" },
  { prompt: "During the War of the Pacific in 1879, Bolivia lost its entire coastline to Chile over a tax dispute involving deposits of bird ____.", answer: "guano (poop)" },
  { prompt: "In 1926, the entire population of the town of Centralia, Pennsylvania began abandoning their homes because a coal mine underneath the town caught ____.", answer: "fire (and is still burning)" }
];

seed.decks = [
  {
    id: "wild-facts",
    name: "Wild Facts",
    blurb: "Mind-blowing true facts that sound fake. Invent a believable lie and fool your friends.",
    color: "#e8892b",
    emoji: "🤯",
    questions: wildFacts
  },
  {
    id: "odd-words",
    name: "Odd Words",
    blurb: "Real definitions of hilarious, bizarre dictionary words. Invent a definition that sounds right.",
    color: "#3f9b3a",
    emoji: "📖",
    questions: oddWords
  },
  {
    id: "what-it-stands-for",
    name: "Stands For",
    blurb: "Famous acronyms with surprising full names. Can you spot the real one?",
    color: "#1d8aa0",
    emoji: "🔤",
    questions: standsFor
  },
  {
    id: "bizarre-laws",
    name: "Bizarre Laws",
    blurb: "Real ridiculous laws from around the world that sound completely fabricated.",
    color: "#e05a36",
    emoji: "⚖️",
    questions: bizarreLaws
  },
  {
    id: "absurd-inventions",
    name: "Absurd Inventions",
    blurb: "Real patents and weird inventions that actually exist in the world.",
    color: "#2c989a",
    emoji: "💡",
    questions: absurdInventions
  },
  {
    id: "historical-glitches",
    name: "History Glitches",
    blurb: "Bizarre, hilarious moments in human history that sound like fever dreams.",
    color: "#88c999",
    emoji: "📜",
    questions: historicalGlitches
  }
];

writeFileSync(seedPath, JSON.stringify(seed, null, 2), 'utf8');
console.log(`✓ Updated src/data/seed.json with ${seed.decks.length} decks and total questions:`);
let totalQ = 0;
for (const d of seed.decks) {
  console.log(`  - ${d.name} (${d.emoji}): ${d.questions.length} questions`);
  totalQ += d.questions.length;
}
console.log(`Total seed questions: ${totalQ}`);
