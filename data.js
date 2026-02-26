// DSP Safari Blitz — Animal Data
// 15 sample animals across 6 categories, fully populated for both game modes
// Structure designed for Gemini/Codex to expand to full ~190 animal dataset

const animals = {
  birds: {
    name: "Birds",
    emoji: "\ud83e\udd85",
    animals: [
      {
        name: "Southern Cassowary",
        statements: [
          { text: "The Southern Cassowary can run up to 50 km/h (31 mph) through dense forest", answer: true, funFact: "They're one of the fastest birds on land, sprinting through thick undergrowth with ease" },
          { text: "The cassowary's helmet-like casque is present from birth", answer: false, funFact: "Chicks have no casque \u2014 it grows slowly and develops as they mature" },
          { text: "Female cassowaries are larger and heavier than males", answer: true, funFact: "Females weigh up to 78 kg (172 lbs) while males weigh around 55 kg (121 lbs)" },
          { text: "The cassowary is classified as a raptor", answer: false, funFact: "It belongs to the ratites \u2014 large flightless birds related to emus and ostriches" },
          { text: "Cassowaries have a dagger-like claw on each foot that can be over 10 cm long", answer: true, funFact: "Their inner toe claw is a formidable weapon, making them one of the most dangerous birds" },
          { text: "The bare skin on a cassowary's head and neck is bright green", answer: false, funFact: "The head and fore-neck skin is blue, while the rear of the neck is red" }
        ],
        clues: [
          "I live in dense tropical forests in Australia and New Guinea",
          "I'm a large bird, but I cannot fly",
          "I have a helmet-like crest called a casque on my head",
          "My powerful kick and dagger-like claws make me very dangerous",
          "I'm sometimes called the world's most dangerous bird"
        ]
      },
      {
        name: "African Spoonbill",
        statements: [
          { text: "The African Spoonbill uses its spoon-shaped bill to sweep through water and catch food", answer: true, funFact: "It swings its open bill side to side in shallow water like a scythe to catch fish and invertebrates" },
          { text: "Baby African Spoonbills are born with their distinctive spoon-shaped bill", answer: false, funFact: "Chicks are born with a short, normal-shaped beak that gradually develops into the spoon shape" },
          { text: "The African Spoonbill has red legs, face, and bill", answer: true, funFact: "Its body is mostly white, but the legs, bare face, and bill are a striking red color" },
          { text: "African Spoonbills are very noisy and social birds", answer: false, funFact: "They're actually shy and usually silent, only making an occasional grunt when alarmed" },
          { text: "The African Spoonbill can live up to 15 years in the wild", answer: true, funFact: "Despite being preyed upon by polecats and foxes, they can reach 15 years of age" },
          { text: "African Spoonbills fly with their necks tucked in like herons", answer: false, funFact: "They fly with both neck AND legs fully extended, flapping their wings steadily" }
        ],
        clues: [
          "I'm a wading bird found in Madagascar, Kenya, and Southern Africa",
          "I'm mostly white with red legs and a red face",
          "I sweep my bill from side to side in shallow water to catch fish",
          "My bill has a very unusual flat, rounded tip",
          "I'm named after the kitchen utensil my bill resembles \u2014 a spoon!"
        ]
      },
      {
        name: "Greater Flamingo",
        statements: [
          { text: "Greater Flamingos are born with bright pink feathers", answer: false, funFact: "Chicks are actually grey or white \u2014 the pink color comes from pigments in the shrimp and algae they eat" },
          { text: "Flamingos can only eat with their heads upside down", answer: true, funFact: "Their uniquely shaped bill works as a filter when held upside down in the water" },
          { text: "Greater Flamingos can live over 60 years in captivity", answer: true, funFact: "They're among the longest-lived birds \u2014 one famous flamingo lived to 83!" },
          { text: "Flamingos stand on one leg because they only have one strong leg", answer: false, funFact: "Both legs are equally strong \u2014 standing on one leg actually helps them conserve body heat" },
          { text: "A group of flamingos is called a 'flamboyance'", answer: true, funFact: "Fitting name for such colorful, showy birds that gather in huge groups!" },
          { text: "Flamingos are closely related to pigeons", answer: false, funFact: "Despite appearances, their closest living relatives are actually grebes" }
        ],
        clues: [
          "I'm famous for my distinctive color, which comes from my diet",
          "I eat with my head upside down, filtering water through my bill",
          "I often stand on just one leg for hours at a time",
          "A group of my kind is called a 'flamboyance'",
          "I'm a tall, pink wading bird found on every continent except Antarctica"
        ]
      }
    ]
  },

  bigCats: {
    name: "Big Cats & Predators",
    emoji: "\ud83e\udd81",
    animals: [
      {
        name: "Lion",
        statements: [
          { text: "A lion's roar can be heard from 8 kilometers (5 miles) away", answer: true, funFact: "Their roar is the loudest of any big cat, used to communicate with their pride and warn off rivals" },
          { text: "Male and female lions both have manes", answer: false, funFact: "Only males have manes \u2014 the thicker and darker the mane, the healthier the lion" },
          { text: "Lions sleep up to 20 hours a day", answer: true, funFact: "They're one of the laziest big cats, conserving energy for short bursts of hunting" },
          { text: "Lions are the fastest land animal", answer: false, funFact: "That title belongs to the cheetah \u2014 lions reach about 80 km/h, while cheetahs hit 112 km/h" },
          { text: "Female lions do most of the hunting for the pride", answer: true, funFact: "Lionesses hunt together in coordinated groups, while males primarily defend territory" },
          { text: "Lions are excellent swimmers and hunt in water regularly", answer: false, funFact: "While lions can swim, they generally avoid water and prefer hunting on open grasslands" }
        ],
        clues: [
          "I live in groups called prides in the African savanna",
          "I sleep up to 20 hours a day to conserve energy",
          "The females in my family do most of the hunting",
          "My roar can be heard from 8 kilometers away",
          "I'm known as the King of the Jungle"
        ]
      },
      {
        name: "Cheetah",
        statements: [
          { text: "The cheetah is the fastest land animal, reaching speeds of 112 km/h (70 mph)", answer: true, funFact: "They can accelerate from 0 to 100 km/h in just 3 seconds \u2014 faster than most sports cars!" },
          { text: "Cheetahs can roar like lions and tigers", answer: false, funFact: "Cheetahs can't roar at all! They chirp, purr, and make bird-like sounds instead" },
          { text: "Cheetahs have non-retractable claws like dogs, unlike other cats", answer: true, funFact: "Their semi-retractable claws act like running spikes, giving them extra grip at high speeds" },
          { text: "A cheetah can maintain its top speed for over 10 minutes", answer: false, funFact: "They overheat quickly and can only sprint for about 30 seconds before needing to rest" },
          { text: "The black 'tear marks' on a cheetah's face help reduce sun glare", answer: true, funFact: "These markings work like an athlete's eye black, helping them see prey in bright sunlight" },
          { text: "Cheetahs are the largest of the African big cats", answer: false, funFact: "They're actually quite slender and lightweight \u2014 lions and leopards are both larger" }
        ],
        clues: [
          "I have distinctive black 'tear marks' running down my face",
          "I can't roar \u2014 instead I chirp and purr like a house cat",
          "I can accelerate faster than most sports cars",
          "My claws don't fully retract, giving me grip like running spikes",
          "I'm the fastest land animal on Earth"
        ]
      },
      {
        name: "Bengal Tiger",
        statements: [
          { text: "Every Bengal tiger has a unique stripe pattern, like human fingerprints", answer: true, funFact: "No two tigers have the same stripes \u2014 researchers use this to identify individuals in the wild" },
          { text: "Tigers hunt in packs like wolves", answer: false, funFact: "Tigers are solitary hunters \u2014 they stalk and ambush prey alone, unlike social lions" },
          { text: "Bengal tigers are strong swimmers and often cool off in rivers and lakes", answer: true, funFact: "Unlike most cats, tigers love water and can swim several kilometers at a stretch" },
          { text: "A tiger's stripes are only on its fur, not on its skin", answer: false, funFact: "If you shaved a tiger, you'd see the stripe pattern is on the skin too!" },
          { text: "A Bengal tiger's bite force is strong enough to crush bone", answer: true, funFact: "With a bite force of over 1,000 PSI, they can bite through the spine of their prey" },
          { text: "Bengal tigers are native to Africa", answer: false, funFact: "They're found in India, Bangladesh, Nepal, and Bhutan \u2014 no wild tigers exist in Africa" }
        ],
        clues: [
          "I'm a solitary hunter found in the forests of South Asia",
          "Unlike most cats, I love swimming in rivers and lakes",
          "My stripe pattern is unique \u2014 no two of my kind look exactly alike",
          "My stripes are visible even on my skin, not just my fur",
          "I'm the largest wild cat species in the world"
        ]
      }
    ]
  },

  reptiles: {
    name: "Reptiles",
    emoji: "\ud83d\udc0d",
    animals: [
      {
        name: "King Cobra",
        statements: [
          { text: "The King Cobra is the longest venomous snake in the world, reaching up to 5.5 meters", answer: true, funFact: "At up to 18 feet long, they can literally look a person in the eye when they rear up" },
          { text: "King Cobras eat mainly small mammals and birds", answer: false, funFact: "They primarily eat other snakes \u2014 their scientific name 'Ophiophagus' literally means 'snake eater'" },
          { text: "King Cobras are the only snakes in the world that build nests for their eggs", answer: true, funFact: "The female builds a nest of leaves and guards her eggs fiercely until they hatch" },
          { text: "King Cobras are immune to all snake venom", answer: false, funFact: "While resistant to some venom, they can still be harmed by other King Cobras and certain vipers" },
          { text: "A single bite from a King Cobra contains enough venom to kill an elephant", answer: true, funFact: "They inject massive amounts of neurotoxin in a single bite \u2014 enough to kill 20 people or one elephant" },
          { text: "King Cobras are extremely aggressive and attack humans on sight", answer: false, funFact: "They're actually quite shy and prefer to escape rather than confront humans" }
        ],
        clues: [
          "I'm a reptile that builds a nest for my eggs \u2014 unusual for my kind",
          "My diet consists mainly of other snakes",
          "I can rear up and look a standing human in the eye",
          "One bite from me carries enough venom to take down an elephant",
          "I'm the longest venomous snake in the world"
        ]
      },
      {
        name: "Komodo Dragon",
        statements: [
          { text: "The Komodo dragon is the largest living lizard species in the world", answer: true, funFact: "They can grow up to 3 meters (10 feet) long and weigh over 70 kg (150 lbs)" },
          { text: "Komodo dragons kill prey with a single venomous bite and then wait for it to die", answer: true, funFact: "Their venom lowers blood pressure and prevents clotting, sending prey into shock" },
          { text: "Komodo dragons are slow, lumbering creatures", answer: false, funFact: "They can sprint at 20 km/h (12 mph) in short bursts \u2014 fast enough to catch a human" },
          { text: "Komodo dragons can only be found on one island in Indonesia", answer: false, funFact: "They live on several Indonesian islands including Komodo, Rinca, Flores, and Gili Motang" },
          { text: "Komodo dragons can detect prey from almost 10 km away using their tongue", answer: true, funFact: "Like snakes, they 'taste' the air with their forked tongue to track prey over vast distances" },
          { text: "Baby Komodo dragons are protected and raised by their parents", answer: false, funFact: "Hatchlings must immediately climb trees to survive \u2014 adults, including their own parents, might eat them!" }
        ],
        clues: [
          "I live on a few islands in Indonesia",
          "I 'taste' the air with my forked tongue to find prey kilometers away",
          "My venomous bite sends prey into shock",
          "My babies must climb trees immediately to avoid being eaten \u2014 even by their own parents",
          "I'm the largest living lizard on Earth"
        ]
      },
      {
        name: "Nile Crocodile",
        statements: [
          { text: "Nile crocodiles can live for over 70 years", answer: true, funFact: "Some Nile crocodiles have been estimated to live up to 100 years in the wild" },
          { text: "Crocodiles chew their food thoroughly before swallowing", answer: false, funFact: "They can't chew at all! They swallow prey in large chunks or tear off pieces by doing a 'death roll'" },
          { text: "A Nile crocodile's bite is the strongest of any living animal", answer: true, funFact: "Their bite force measures over 5,000 PSI \u2014 strong enough to crush a bowling ball" },
          { text: "Nile crocodiles are cold-blooded and cannot regulate their body temperature", answer: true, funFact: "They bask in the sun to warm up and slide into water to cool down \u2014 nature's thermostat" },
          { text: "Baby Nile crocodiles are independent from the moment they hatch", answer: false, funFact: "The mother gently carries her babies to water in her mouth and protects them for weeks" },
          { text: "Crocodiles and alligators are the same animal", answer: false, funFact: "They're different families! Crocs have V-shaped snouts and visible teeth when their mouth is closed" }
        ],
        clues: [
          "I'm found throughout rivers and lakes in Africa",
          "I have the strongest bite force of any living animal",
          "I do a 'death roll' to tear apart my food because I can't chew",
          "My mother carries me to water in her jaws when I'm a baby",
          "I'm Africa's largest reptile and can grow over 5 meters long"
        ]
      }
    ]
  },

  largeMammals: {
    name: "Large Mammals",
    emoji: "\ud83d\udc18",
    animals: [
      {
        name: "African Elephant",
        statements: [
          { text: "African elephants are the largest land animals on Earth", answer: true, funFact: "Males can weigh up to 6,000 kg (13,000 lbs) \u2014 that's heavier than three cars!" },
          { text: "Elephants have poor memories and easily forget things", answer: false, funFact: "'An elephant never forgets' has truth to it \u2014 they remember water sources, friends, and enemies for decades" },
          { text: "An elephant's trunk contains over 40,000 muscles", answer: true, funFact: "That's more muscles than the entire human body! The trunk can lift 350 kg but also pick up a single peanut" },
          { text: "African and Asian elephants are the same species", answer: false, funFact: "They're different species \u2014 African elephants are larger with bigger ears shaped like the continent of Africa" },
          { text: "Elephants mourn their dead and have been seen grieving at remains", answer: true, funFact: "They gently touch the bones of deceased family members and sometimes stand in silence for long periods" },
          { text: "Elephants sleep standing up for about 10 hours a day", answer: false, funFact: "They sleep only 2-3 hours a day and sometimes lie down for deep sleep in short bursts" }
        ],
        clues: [
          "I only sleep about 2-3 hours per day",
          "My nose has over 40,000 muscles and can pick up a single peanut",
          "I mourn my dead and never forget a friend or enemy",
          "My ears are shaped like the continent where I live",
          "I'm the largest land animal on Earth"
        ]
      },
      {
        name: "Giraffe",
        statements: [
          { text: "A giraffe's tongue can be up to 50 cm (20 inches) long", answer: true, funFact: "Their dark purple tongue is tough enough to wrap around thorny acacia branches without getting hurt" },
          { text: "Giraffes have more neck vertebrae than humans", answer: false, funFact: "Surprisingly, they have the same 7 neck vertebrae as humans \u2014 each one is just much longer!" },
          { text: "Giraffes only need to drink water every few days", answer: true, funFact: "They get most of their water from the plants they eat and only drink every 2-3 days" },
          { text: "All giraffes have identical spot patterns", answer: false, funFact: "Every giraffe's spot pattern is completely unique, like human fingerprints" },
          { text: "A giraffe's heart weighs about 11 kg (25 lbs)", answer: true, funFact: "They need that massive heart to pump blood all the way up their long necks to their brain" },
          { text: "Baby giraffes learn to walk within a few weeks of being born", answer: false, funFact: "Calves can stand and walk within 30 minutes of birth \u2014 they have to, to escape predators!" }
        ],
        clues: [
          "My tongue is purple and about 50 cm long",
          "I have the same number of neck bones as a human \u2014 just 7",
          "My heart weighs about 11 kg to pump blood up to my brain",
          "My spot pattern is unique \u2014 no two of my kind look the same",
          "I'm the tallest animal on Earth"
        ]
      }
    ]
  },

  primates: {
    name: "Primates",
    emoji: "\ud83d\udc12",
    animals: [
      {
        name: "Chimpanzee",
        statements: [
          { text: "Chimpanzees share about 98% of their DNA with humans", answer: true, funFact: "They're our closest living relatives, sharing more DNA with us than they do with gorillas!" },
          { text: "Chimpanzees are herbivores and only eat plants", answer: false, funFact: "They're omnivores! They eat fruit, leaves, insects, and occasionally hunt smaller monkeys" },
          { text: "Chimpanzees make and use tools, like sticks to fish for termites", answer: true, funFact: "They strip leaves off twigs to create tools \u2014 one of the first non-human tool-making behaviors discovered" },
          { text: "Chimpanzees cannot learn sign language or communicate with humans", answer: false, funFact: "Several chimps have learned hundreds of signs, including the famous Washoe and Koko" },
          { text: "Each chimpanzee builds a fresh sleeping nest in the trees every single night", answer: true, funFact: "They bend branches and add leaves to create a comfy bed \u2014 a new one each evening!" },
          { text: "Chimpanzees are naturally peaceful and never fight", answer: false, funFact: "Chimp groups can be quite territorial and sometimes engage in coordinated conflicts with rival groups" }
        ],
        clues: [
          "I build a new sleeping nest in the trees every single night",
          "I use sticks as tools to fish for termites",
          "I'm an omnivore \u2014 I eat fruit, leaves, and sometimes even meat",
          "I share about 98% of my DNA with humans",
          "I'm humanity's closest living relative"
        ]
      },
      {
        name: "Ring-tailed Lemur",
        statements: [
          { text: "Ring-tailed lemurs are only found in the wild on the island of Madagascar", answer: true, funFact: "Madagascar is the only place on Earth where lemurs live naturally \u2014 they've been isolated for millions of years" },
          { text: "Ring-tailed lemurs are a type of monkey", answer: false, funFact: "They're prosimians, a more ancient group of primates that evolved before monkeys and apes" },
          { text: "Male ring-tailed lemurs have 'stink fights' by wafting scent from their wrists at rivals", answer: true, funFact: "They rub scent glands on their wrists onto their tails and wave them at opponents \u2014 the smelliest wins!" },
          { text: "Ring-tailed lemurs are nocturnal and only active at night", answer: false, funFact: "They're actually diurnal (active during the day) and love sunbathing in a yoga-like pose" },
          { text: "A ring-tailed lemur's tail has exactly 13 black and 13 white rings", answer: true, funFact: "Their iconic striped tail is longer than their body and helps with balance and group visibility" },
          { text: "Ring-tailed lemurs live alone and are very territorial", answer: false, funFact: "They're very social and live in groups of 15-20, led by a dominant female" }
        ],
        clues: [
          "I live in groups led by a dominant female on an island off Africa",
          "I love sunbathing in a yoga-like sitting pose",
          "Males of my species have 'stink fights' using scent from their wrists",
          "My long striped tail has exactly 13 black and 13 white rings",
          "I'm the most famous lemur \u2014 you might recognize me from a certain animated movie!"
        ]
      }
    ]
  },

  arabianWildlife: {
    name: "Arabian Wildlife",
    emoji: "\ud83c\udfdc\ufe0f",
    animals: [
      {
        name: "Arabian Oryx",
        statements: [
          { text: "The Arabian Oryx was once declared extinct in the wild", answer: true, funFact: "Hunted to extinction by 1972, they were successfully reintroduced from captive breeding programs" },
          { text: "Arabian Oryx are dark brown to blend in with desert rocks", answer: false, funFact: "They're brilliant white to reflect sunlight and stay cool in the scorching desert heat" },
          { text: "Arabian Oryx can detect rainfall from over 80 km away and walk toward it", answer: true, funFact: "This incredible ability helps them find fresh vegetation in the vast Arabian desert" },
          { text: "The Arabian Oryx needs to drink water several times a day", answer: false, funFact: "They can survive weeks without drinking! They get moisture from plants, dew, and even roots they dig up" },
          { text: "The Arabian Oryx is the national animal of the UAE", answer: true, funFact: "It symbolizes grace and endurance and appears on the logos of many UAE organizations" },
          { text: "Arabian Oryx horns are curved and twisted like a kudu", answer: false, funFact: "Their horns are long, straight, and almost perfectly parallel \u2014 which may have inspired the unicorn legend!" }
        ],
        clues: [
          "I was once extinct in the wild but was brought back through breeding programs",
          "I can detect rain from over 80 km away and walk toward it",
          "I can survive weeks without drinking water in the desert",
          "My long, straight horns may have inspired legends of unicorns",
          "I'm the national animal of the UAE"
        ]
      },
      {
        name: "Fennec Fox",
        statements: [
          { text: "The Fennec Fox is the smallest fox species in the world", answer: true, funFact: "They weigh only about 1-1.5 kg \u2014 smaller than a Chihuahua!" },
          { text: "Fennec foxes have large ears mainly for hearing prey underground", answer: true, funFact: "Their enormous ears can detect insects and small animals moving under the sand" },
          { text: "Fennec foxes are only active during the hottest part of the day", answer: false, funFact: "They're nocturnal! They sleep in cool underground dens during the day and hunt at night" },
          { text: "A fennec fox's large ears also help it cool down by radiating body heat", answer: true, funFact: "Blood vessels close to the skin in their ears release heat, acting like natural air conditioners" },
          { text: "Fennec foxes live in wet, tropical rainforests", answer: false, funFact: "They live in the Sahara Desert and other sandy environments in North Africa and the Arabian Peninsula" },
          { text: "Fennec foxes have fur on the bottom of their feet", answer: true, funFact: "The fur protects their paws from the scorching hot desert sand \u2014 like built-in sandals!" }
        ],
        clues: [
          "I live in the Sahara Desert and am nocturnal",
          "I have fur on the bottom of my feet to protect them from hot sand",
          "My enormous ears help me hear prey underground AND cool my body down",
          "I weigh less than a Chihuahua",
          "I'm the smallest fox in the world with the biggest ears"
        ]
      }
    ]
  }
};
