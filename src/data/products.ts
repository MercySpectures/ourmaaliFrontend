export interface Product {
  id: string;
  name: string;
  category: 'sprays' | 'protection' | 'growtab' | 'plants' | 'media' | 'seeds';
  categoryLabel: string;
  mrp: number;
  packSize: string;
  description: string;
  benefits: string[];
  howToUse: string;
  ingredients?: string[];
  suitableFor?: string;
  careInstructions?: string;
  image: string;
  popular?: boolean;
}

export const products: Product[] = [
  // 1. Plant Nutrition Sprays
  {
    id: 'hari-pankh',
    name: 'Hari Pankh — All in One Plant Nutrition Spray',
    category: 'sprays',
    categoryLabel: 'Plant Nutrition Sprays',
    mrp: 599,
    packSize: '100ml Bottle',
    description: '100% natural plant nutrition spray supporting leaf development and lush green foliage.',
    benefits: [
      'Supports natural leaf development and lush green growth',
      'Strengthens overall plant health and resilience',
      'Encourages healthy root and shoot growth naturally'
    ],
    ingredients: ['Seaweed Extract', 'Humic Acid', 'Fulvic Acid', 'Amino Acids', 'Organic Carbon', 'Iron', 'Zinc', 'Boron'],
    howToUse: 'Mix 10ml in 2 litres of water and apply. Repeat every 15 days.',
    suitableFor: 'Indoor & Outdoor Plants',
    image: '/images/sprays.png',
    popular: true
  },
  {
    id: 'jad-poshan',
    name: 'Jad Poshan — All in One Root Nutrition Spray',
    category: 'sprays',
    categoryLabel: 'Plant Nutrition Sprays',
    mrp: 599,
    packSize: '100ml Bottle',
    description: '100% organic root nutrition spray formulated to promote strong root growth and improved nutrient uptake.',
    benefits: [
      'Strong root growth and better nutrient absorption',
      'Improved transplant success',
      'Encourages healthy root and shoot growth naturally'
    ],
    ingredients: ['Seaweed Extract', 'Humic Acid', 'Fulvic Acid', 'Root Growth Promoters', 'Organic Carbon', 'Phosphorus'],
    howToUse: 'Mix 10ml in 2 litres of water and apply near root zone. Repeat every 15 days.',
    suitableFor: 'All Plants',
    image: '/images/sprays.png'
  },
  {
    id: 'phool-shakti',
    name: 'Phool Shakti — All in One Flower Nutrition Spray',
    category: 'sprays',
    categoryLabel: 'Plant Nutrition Sprays',
    mrp: 599,
    packSize: '100ml Bottle',
    description: 'A rich liquid nutrition formula designed to boost blooms, increase flower duration, and support plant health.',
    benefits: [
      'More flowers and better blooming',
      'Increased flowering duration',
      'Strengthens overall plant health'
    ],
    ingredients: ['Seaweed Extract', 'Potassium', 'Phosphorus', 'Amino Acids', 'Humic Acid', 'Micronutrients'],
    howToUse: 'Mix 10ml in 2 litres of water and spray during flowering stage. Repeat every 15 days.',
    suitableFor: 'Flowering Plants',
    image: '/images/sprays.png',
    popular: true
  },

  // 2. Plant Protection
  {
    id: 'rakshak',
    name: 'Rakshak — All in One Plant Protector',
    category: 'protection',
    categoryLabel: 'Plant Protection',
    mrp: 799,
    packSize: '100ml Bottle',
    description: 'Eco-friendly and botanical plant protection spray that defends against pests and pests while building resilience.',
    benefits: [
      'Protects against common pests and insects',
      'Strengthens natural plant immunity',
      '100% eco-friendly and botanical formula'
    ],
    ingredients: ['Neem Extract', 'Karanja Extract', 'Garlic Extract', 'Botanical Oils', 'Natural Plant Extracts'],
    howToUse: 'Mix 10ml in 2 litres of water and apply. Repeat every 15 days.',
    suitableFor: 'All Plants',
    image: '/images/sprays.png',
    popular: true
  },

  // 3. GrowTab
  {
    id: 'growtab',
    name: 'GrowTab — Seaweed Plant Nutrition Tablets',
    category: 'growtab',
    categoryLabel: 'Nutrition Tablets',
    mrp: 999,
    packSize: '30 Tablets',
    description: 'Premium seaweed-based plant nutrition tablets designed to boost growth, strengthen roots, and improve soil microbial health.',
    benefits: [
      'Boosts Plant Growth & Lush Development',
      'Strengthens Root Architecture',
      'Improves Soil Fertility and Moisture Retention',
      '100% Natural, Odourless Ingredients'
    ],
    ingredients: ['Seaweed Extract', 'Humic Acid', 'Fulvic Acid', 'Amino Acids', 'Organic Carbon', 'NPK', 'Micronutrients'],
    howToUse: 'Insert 1 tablet into soil near roots. Water normally. Use every 15 days. Store in a cool, dry place away from children.',
    suitableFor: 'Indoor & Outdoor Plants',
    image: '/images/growtab.png',
    popular: true
  },

  // 4. Indoor Plants
  {
    id: 'peace-lily',
    name: 'Peace Lily',
    category: 'plants',
    categoryLabel: 'Indoor Plants',
    mrp: 350,
    packSize: 'Medium Ceramic Pot',
    description: 'Elegant flowering indoor plant renowned for its air-purifying qualities and white leaf sails.',
    benefits: [
      'Highly effective air purification (removes VOCs)',
      'Extremely low maintenance and hardy',
      'Produces beautiful, serene white spade flowers'
    ],
    howToUse: 'Place in bright indirect sunlight. Water moderately 2–3 times a week.',
    careInstructions: 'Bright indirect sunlight; water 2–3x/week. Wipe leaves to maintain air-purifying efficiency.',
    image: '/images/hero.png'
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    category: 'plants',
    categoryLabel: 'Indoor Plants',
    mrp: 499,
    packSize: 'Medium Ceramic Pot',
    description: 'A hard-to-kill succulent houseplant with stiff, upright sword-like leaves that purifies indoor air even at night.',
    benefits: [
      'Excellent night-time oxygen producer',
      'Drought tolerant and highly resilient',
      'Modern, architectural foliage shape'
    ],
    howToUse: 'Place in indirect light or shade. Water only when the soil is completely dry.',
    careInstructions: 'Water when soil is fully dry; tolerates low indirect light to bright rooms.',
    image: '/images/hero.png',
    popular: true
  },
  {
    id: 'money-plant',
    name: 'Money Plant',
    category: 'plants',
    categoryLabel: 'Indoor Plants',
    mrp: 300,
    packSize: 'Medium Plastic Pot',
    description: 'Fast-growing classic climbing indoor plant believed to bring prosperity, positive energy, and clean air.',
    benefits: [
      'Removes indoor pollutants effectively',
      'Very fast-growing climbing or trailing vines',
      'Highly forgiving, thrives in water or soil'
    ],
    howToUse: 'Water moderately, allowing top soil to dry. Place in bright indirect sunlight.',
    careInstructions: 'Water moderately when top soil dries; prefers indirect sunlight or partial shade.',
    image: '/images/hero.png'
  },
  {
    id: 'jade-plant',
    name: 'Jade Plant',
    category: 'plants',
    categoryLabel: 'Indoor Plants',
    mrp: 300,
    packSize: 'Medium Clay Pot',
    description: 'A beautiful succulent with thick fleshy leaves and woody stems, symbolizing good luck and wealth.',
    benefits: [
      'Highly drought tolerant and lives for decades',
      'Very ornamental tree-like growth format',
      'Requires minimal watering and attention'
    ],
    howToUse: 'Water only when the soil dries out completely. Place in bright sunlight.',
    careInstructions: 'Water only when soil is completely dry; place in bright indirect or direct sunlight.',
    image: '/images/hero.png'
  },
  {
    id: 'lucky-bamboo',
    name: 'Lucky Bamboo',
    category: 'plants',
    categoryLabel: 'Indoor Plants',
    mrp: 400,
    packSize: 'Glass Vase with Pebbles',
    description: 'Decorative Feng Shui plant grown in water, representing luck, fortune, and peaceful energy.',
    benefits: [
      'Zero-soil clean houseplant option',
      'Brings positive, harmonious Feng Shui energy',
      'Perfect centerpiece for desks and tables'
    ],
    howToUse: 'Change the water in the glass vase weekly. Avoid placing in direct sunlight.',
    careInstructions: 'Change water weekly; avoid direct sun to prevent leaf burning.',
    image: '/images/hero.png'
  },
  {
    id: 'tulsi',
    name: 'Tulsi (Holy Basil)',
    category: 'plants',
    categoryLabel: 'Indoor & Balcony Plants',
    mrp: 300,
    packSize: 'Standard Terracotta Pot',
    description: 'Sacred medicinal and aromatic herb essential for every Indian household, known for therapeutic benefits.',
    benefits: [
      'Strong medicinal and anti-inflammatory properties',
      'Rich, soothing aromatic aroma',
      'Easy to cultivate and care for'
    ],
    howToUse: 'Place in a sunny spot. Water daily and prune regularly to encourage bushy growth.',
    careInstructions: 'Water daily, needs 4–6 hours of direct sunlight. Keep soil moist but not soggy.',
    image: '/images/hero.png'
  },

  // Indoor Plants (Continued)
  {
    id: 'zz-plant',
    name: 'ZZ Plant (Zamifolia)',
    category: 'plants',
    categoryLabel: 'Indoor Plants',
    mrp: 450,
    packSize: 'Medium Ceramic Pot',
    description: 'A glossy foliage plant that thrives in low light and requires near-zero watering, perfect for office desks.',
    benefits: ['Low light tolerant', 'Requires water once a month', 'Aesthetic waxy green leaves'],
    howToUse: 'Place in low light. Water sparingly once in 3-4 weeks.',
    careInstructions: 'Low light to moderate shade; water once in 20-30 days.',
    image: '/images/hero.png',
    popular: true
  },
  {
    id: 'jasmine-plant',
    name: 'Mogra (Jasmine Plant)',
    category: 'plants',
    categoryLabel: 'Flowering Plants',
    mrp: 350,
    packSize: 'Terracotta Pot',
    description: 'Fragrant flowering Mogra plant that yields beautiful, heavily aromatic white flowers.',
    benefits: ['Incredible sweet fragrance', 'Blooms profusely in summer', 'Attracts beneficial pollinators'],
    howToUse: 'Place in direct sun for 4-6 hours. Water daily.',
    careInstructions: 'Direct morning sun; water daily during hot months.',
    image: '/images/hero.png',
    popular: true
  },
  {
    id: 'hibiscus-plant',
    name: 'Red Hibiscus (Gudhal)',
    category: 'plants',
    categoryLabel: 'Flowering Plants',
    mrp: 380,
    packSize: 'Standard Pot',
    description: 'Bright red tropical blooming plant that adds a vibrant splash of color to balconies and gardens.',
    benefits: ['Large, bright red blooms', 'Flowering throughout the year', 'Medicinal leaf properties'],
    howToUse: 'Keep in bright direct sun. Water daily.',
    careInstructions: 'Bright direct sun; needs rich organic vermicompost fertilization.',
    image: '/images/hero.png'
  },

  // 5. Growing Media
  {
    id: 'coco-peat',
    name: 'Coco Peat (Premium Washed)',
    category: 'media',
    categoryLabel: 'Growing Media',
    mrp: 500,
    packSize: '2.5 kg Block',
    description: 'Premium grade washed coconut coir blocks, offering excellent water retention and soil aeration.',
    benefits: [
      'Holds moisture up to 8x its weight',
      'Ensures superb root zone aeration',
      'Eco-friendly and organic germination substrate'
    ],
    howToUse: 'Expand by adding water or mix directly with soil and organic compost.',
    image: '/images/soil.png'
  },
  {
    id: 'vermicompost',
    name: 'Vermicompost (Earthworm Organic)',
    category: 'media',
    categoryLabel: 'Growing Media',
    mrp: 999,
    packSize: '10 kg Bag',
    description: 'Organic compost produced via earthworms, packed with rich organic matter and beneficial microflora.',
    benefits: [
      'Provides rich macro and micronutrients',
      'Enhances soil fertility and structure',
      'Encourages robust root and vegetative growth'
    ],
    howToUse: 'Mix 2-3 handfuls into the topsoil of your pots every 15–20 days, then water.',
    image: '/images/soil.png',
    popular: true
  },
  {
    id: 'potting-mix',
    name: 'Potting Mix (Ready-to-Use)',
    category: 'media',
    categoryLabel: 'Growing Media',
    mrp: 599,
    packSize: '5 kg Bag',
    description: 'Scientifically balanced, ready-to-use potting mix containing Coco Peat, Vermicompost, sand, and essential organic nutrients.',
    benefits: [
      'Provides excellent drainage, preventing root rot',
      'Sustains healthy roots with balanced nutrition',
      'Ready to use out of the bag — no mixing required'
    ],
    howToUse: 'Fill your pots with the potting mix directly and plant your saplings or seeds.',
    image: '/images/soil.png'
  },

  // 6. Vegetable Seeds (Kitchen Garden Range)
  {
    id: 'seed-brinjal',
    name: 'Vegetable Seeds — Brinjal',
    category: 'seeds',
    categoryLabel: 'Kitchen Garden Seeds',
    mrp: 199,
    packSize: 'Standard Seed Packet',
    description: 'High-quality seeds for a healthy Brinjal crop, offering high yield and rich flavor.',
    benefits: ['High germination rate', 'Disease-resilient crop', 'Abundant yield'],
    howToUse: 'Sow 1–2 cm deep in moist, fertile soil. Thin out and transplant once saplings grow.',
    image: '/images/soil.png'
  },
  {
    id: 'seed-bottle-gourd',
    name: 'Vegetable Seeds — Bottle Gourd (Lauki)',
    category: 'seeds',
    categoryLabel: 'Kitchen Garden Seeds',
    mrp: 199,
    packSize: 'Standard Seed Packet',
    description: 'Fast-germinating seeds that grow into vigorous vines yielding tender bottle gourds.',
    benefits: ['Fast germination', 'Vigorous climber vines', 'Tender and juicy gourds'],
    howToUse: 'Sow in fertile, well-drained soil in a sunny spot with trellising support.',
    image: '/images/soil.png'
  },
  {
    id: 'seed-bitter-gourd',
    name: 'Vegetable Seeds — Bitter Gourd (Karela)',
    category: 'seeds',
    categoryLabel: 'Kitchen Garden Seeds',
    mrp: 199,
    packSize: 'Standard Seed Packet',
    description: 'High-productivity seeds for growing nutritious and bitter gourds in home gardens.',
    benefits: ['Productive vine growth', 'Rich in health properties', 'Thrives in warm conditions'],
    howToUse: 'Sow in a sunny spot and provide stake or mesh support for climbing vines.',
    image: '/images/soil.png'
  },
  {
    id: 'seed-sponge-gourd',
    name: 'Vegetable Seeds — Sponge Gourd (Gilki)',
    category: 'seeds',
    categoryLabel: 'Kitchen Garden Seeds',
    mrp: 199,
    packSize: 'Standard Seed Packet',
    description: 'Fast-growing kitchen garden seeds yielding fresh, high-quality sponge gourds.',
    benefits: ['Rapid vine development', 'Heavy cropping yield', 'Easy to grow'],
    howToUse: 'Sow directly in moist, nutrient-rich soil. Water regularly and support.',
    image: '/images/soil.png'
  },
  {
    id: 'seed-coriander',
    name: 'Vegetable Seeds — Coriander (Dhaniya)',
    category: 'seeds',
    categoryLabel: 'Kitchen Garden Seeds',
    mrp: 199,
    packSize: 'Standard Seed Packet',
    description: 'Fragrant and easy-to-grow seeds for fresh, aromatic coriander leaves in pots or beds.',
    benefits: ['Harvest fresh leaves within weeks', 'Highly aromatic leaves', 'Excellent for containers'],
    howToUse: 'Crush seeds gently, broadcast them in prepared soil, cover with a thin soil layer and mist.',
    image: '/images/soil.png',
    popular: true
  },
  {
    id: 'seed-spinach',
    name: 'Vegetable Seeds — Spinach (Palak)',
    category: 'seeds',
    categoryLabel: 'Kitchen Garden Seeds',
    mrp: 199,
    packSize: 'Standard Seed Packet',
    description: 'Nutritious green leafy vegetable seeds that germinate rapidly for multiple harvests.',
    benefits: ['Nutritious, iron-rich greens', 'Rapid germination and harvest', 'Grows well in partial shade'],
    howToUse: 'Sow seeds shallowly in rows, keep soil constantly moist, harvest outer leaves as they grow.',
    image: '/images/soil.png'
  },
  {
    id: 'seed-fenugreek',
    name: 'Vegetable Seeds — Fenugreek (Methi)',
    category: 'seeds',
    categoryLabel: 'Kitchen Garden Seeds',
    mrp: 199,
    packSize: 'Standard Seed Packet',
    description: 'Super fast germinating seeds for raising organic fenugreek greens at home.',
    benefits: ['Germinates in 3-4 days', 'Aromatic culinary greens', 'Soil nitrogen enhancer'],
    howToUse: 'Sow directly in prepared soil beds or wide pots, water moderately, harvest at microgreen or mature stage.',
    image: '/images/soil.png'
  },
  {
    id: 'seed-chilli',
    name: 'Vegetable Seeds — Chilli',
    category: 'seeds',
    categoryLabel: 'Kitchen Garden Seeds',
    mrp: 199,
    packSize: 'Standard Seed Packet',
    description: 'Seeds for raising healthy, high-yield chilli plants bearing hot green/red chillies.',
    benefits: ['Prolific pepper production', 'Resilient plant habit', 'Fruity, spicy chillies'],
    howToUse: 'Start seeds in small trays or cups, keep warm and moist, then transplant once 3-4 inches tall.',
    image: '/images/soil.png'
  }
];
