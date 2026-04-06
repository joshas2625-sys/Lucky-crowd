export interface Tier {
  name: string;
  amount: number;
  description: string;
  perks: string[];
  backers: number;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  goal: number;
  raised: number;
  backers: number;
  daysLeft: number;
  creator: string;
  creatorAvatar: string;
  color: string;
  emoji: string;
  tags: string[];
  featured: boolean;
  tiers: Tier[];
  updates: number;
}

export const campaigns: Campaign[] = [
  {
    id: 'ecowater-filter',
    title: 'EcoWater: Solar-Powered Water Purifier',
    description: 'A compact solar-powered water filtration system that provides clean drinking water to off-grid communities worldwide.',
    longDescription: `Access to clean drinking water is a fundamental human right, yet over 2 billion people still lack safe water access. EcoWater is a breakthrough portable filtration system that harnesses solar power to purify water from rivers, lakes, or rainwater — producing up to 50 liters of clean water per day.

**How it works:** EcoWater uses a three-stage filtration process: a sediment pre-filter, a UV-C LED sterilization chamber powered by a flexible solar panel, and an activated carbon post-filter. The entire unit weighs just 1.8 kg and fits in a backpack.

**Why now?** Existing solar water purifiers are either too expensive ($800+) or too slow (under 5 L/day). EcoWater costs $85 to manufacture and has been tested in Kenya, Bangladesh, and rural Guatemala over 18 months, where field tests showed 99.9999% pathogen removal.

**Impact:** For every unit purchased, we donate one unit to a family in need through our partner NGOs. Your backing directly saves lives.`,
    category: 'Environment',
    goal: 75000,
    raised: 61250,
    backers: 1284,
    daysLeft: 18,
    creator: 'Green Solutions Lab',
    creatorAvatar: '🧑‍🔬',
    color: '#0ea5e9',
    emoji: '💧',
    tags: ['sustainability', 'clean water', 'solar', 'global health'],
    featured: true,
    updates: 7,
    tiers: [
      { name: 'Drop', amount: 15, description: 'Support the mission', perks: ['Digital thank-you card', 'Project updates'], backers: 412 },
      { name: 'Stream', amount: 85, description: 'Get your own EcoWater unit', perks: ['One EcoWater unit', 'Donate-one unit to a family in need', 'Early backer badge'], backers: 694 },
      { name: 'River', amount: 250, description: 'For communities and organizations', perks: ['Three EcoWater units', 'Donate three units to families in need', 'Name in credits', 'Direct field team contact'], backers: 178 },
    ],
  },
  {
    id: 'indie-rpg-lost-realm',
    title: 'The Lost Realm: A Hand-Drawn RPG',
    description: 'An epic hand-drawn RPG with 40+ hours of story, real-time combat, and a living world that remembers every choice you make.',
    longDescription: `The Lost Realm is a passion project four years in the making. Every background, character, and animation frame is hand-drawn by our three-person studio. We've built a world where your decisions genuinely matter — the NPCs remember what you did last season, kingdoms rise and fall based on your alliances, and no two playthroughs are alike.

**The story:** You are the last heir to a forgotten bloodline, awakening in a world that has erased your kingdom from history. Piece together the truth, reclaim your legacy, and decide whether to restore what was lost or forge something entirely new.

**Features:**
- 40+ hours of main story, 20+ hours of side content
- 6 playable character builds with unique dialogue trees
- Hand-drawn frame-by-frame animation for all 200+ characters
- Original orchestral soundtrack (48 tracks)
- Day/night cycle with dynamic weather that affects gameplay
- No microtransactions, ever

We've already completed 65% of the game. Your backing funds the final art pass, voice acting, and console porting.`,
    category: 'Arts & Games',
    goal: 120000,
    raised: 98400,
    backers: 3156,
    daysLeft: 9,
    creator: 'Wandering Pixel Studio',
    creatorAvatar: '🎮',
    color: '#7c3aed',
    emoji: '⚔️',
    tags: ['RPG', 'indie game', 'hand-drawn', 'fantasy'],
    featured: true,
    updates: 14,
    tiers: [
      { name: 'Wanderer', amount: 15, description: 'Digital backer copy at launch', perks: ['Digital copy of the game', 'Backer forum access', 'Name in credits'], backers: 1840 },
      { name: 'Hero', amount: 35, description: 'Everything + artbook', perks: ['Digital copy', 'Digital artbook (200 pages)', 'Soundtrack download', 'Beta access'], backers: 1012 },
      { name: 'Legend', amount: 85, description: 'Everything + your name in the game', perks: ['All previous perks', 'NPC named after you', 'Signed art print (physical)', 'Discord dev channel access'], backers: 304 },
    ],
  },
  {
    id: 'community-garden-hub',
    title: 'Community Garden Hub: Urban Food Forest',
    description: 'Transforming a vacant lot in East Portland into a thriving food forest and community gathering space for 2,500 residents.',
    longDescription: `The corner of SE 82nd and Division has been a vacant lot for 12 years. We're turning it into a 0.8-acre community food forest — a permanently accessible urban garden that grows food, builds community, and restores local biodiversity.

**Phase 1 (funded with your help):** Install raised beds, fruit trees (apple, pear, plum, fig), berry bushes, and a central gathering pavilion. Install rainwater collection (1,500-gallon cistern) for irrigation.

**Phase 2:** Composting station, tool library, beehives, and weekly farmers market pop-up.

**Community impact:**
- Free produce for low-income families via our harvest-share program
- After-school gardening classes for kids at 3 nearby schools
- Monthly community workdays open to everyone
- 50+ native plant species to support pollinators

We've already secured a 50-year lease at $1/year from the City of Portland and have 180 volunteer pledges. We just need the materials and infrastructure to break ground this spring.`,
    category: 'Community',
    goal: 30000,
    raised: 24600,
    backers: 547,
    daysLeft: 22,
    creator: 'SE Portland Growers Collective',
    creatorAvatar: '🌱',
    color: '#16a34a',
    emoji: '🌿',
    tags: ['urban farming', 'community', 'food security', 'Portland'],
    featured: true,
    updates: 5,
    tiers: [
      { name: 'Seedling', amount: 10, description: 'Plant a native flower', perks: ['Name on donor board', 'Updates newsletter'], backers: 289 },
      { name: 'Sapling', amount: 50, description: 'Sponsor a fruit tree', perks: ['Personalized tree plaque', 'Harvest-share membership for 1 year', 'Invitation to planting day'], backers: 198 },
      { name: 'Grove', amount: 200, description: 'Sponsor a full garden bed', perks: ['Named raised bed', 'All above perks', 'Lifetime harvest-share membership'], backers: 60 },
    ],
  },
  {
    id: 'solar-backpack-pro',
    title: 'SolarPack Pro: Power Anywhere',
    description: 'The world\'s most efficient solar charging backpack — 40W panels, 20,000 mAh battery, and a weatherproof design built to last.',
    longDescription: `SolarPack Pro is the result of 3 years of iteration. Our flexible monocrystalline panels achieve 23% efficiency — 60% better than most flexible solar products — integrated seamlessly into a weatherproof 30L travel backpack.

**Technical specs:**
- 40W flexible solar array (folds flat, 0.4 kg)
- 20,000 mAh / 74 Wh LiPo battery bank
- 2× USB-C PD 65W, 2× USB-A 18W outputs
- Charges a laptop in ~2 hours of direct sun
- IPX6 waterproof, -20°C to 60°C operating range
- 3 kg total weight

**Who it's for:** Hikers, travelers, digital nomads, emergency preparedness, field researchers, and anyone who needs reliable power off-grid.

We've completed DFM (Design for Manufacturing) and have our first 500 units scheduled for production at our Shenzhen partner (BSCI certified, audited factory). Backers ship first, retail follows 60 days later at $299.`,
    category: 'Technology',
    goal: 90000,
    raised: 54000,
    backers: 721,
    daysLeft: 31,
    creator: 'Nomadic Power Labs',
    creatorAvatar: '⚡',
    color: '#f59e0b',
    emoji: '☀️',
    tags: ['solar', 'travel', 'tech', 'off-grid', 'charging'],
    featured: false,
    updates: 9,
    tiers: [
      { name: 'Early Bird', amount: 149, description: '50% off retail — limited to 200 units', perks: ['1× SolarPack Pro', 'Free shipping worldwide', 'Early bird color options'], backers: 200 },
      { name: 'Explorer', amount: 179, description: 'Standard backer price', perks: ['1× SolarPack Pro', 'Free shipping', 'Thank-you card'], backers: 487 },
      { name: 'Expedition', amount: 320, description: '2 packs — perfect for couples or gifting', perks: ['2× SolarPack Pro', 'Free shipping', 'Custom embroidery on both packs'], backers: 34 },
    ],
  },
  {
    id: 'kids-coding-academy',
    title: 'CodeKids: Free Coding for Every Child',
    description: 'Building a free, game-based coding curriculum for kids aged 6–14, translated into 12 languages and available offline.',
    longDescription: `CodeKids is a nonprofit initiative to give every child — regardless of location, language, or economic background — access to quality coding education. Our curriculum teaches real programming concepts through game-based challenges that kids actually love.

**What makes us different:**
- Fully offline-capable (PWA) — works without internet
- Available in 12 languages including Spanish, Swahili, Hindi, and Arabic
- Designed by educators and child psychologists for ages 6–14
- Teaches Python, web basics, and computational thinking via puzzles and games
- No ads, no data collection, no paywalls — ever

**What your backing funds:**
- Translation and localization for 4 new languages (Vietnamese, Tagalog, Bengali, Amharic)
- Offline tablet bundles donated to 20 schools in low-connectivity regions
- Teacher training program for 150 educators
- 1-year infrastructure and maintenance costs

We're a registered 501(c)(3). 94 cents of every dollar goes directly to program costs.`,
    category: 'Education',
    goal: 45000,
    raised: 31500,
    backers: 1893,
    daysLeft: 27,
    creator: 'CodeKids Foundation',
    creatorAvatar: '👩‍💻',
    color: '#ec4899',
    emoji: '🖥️',
    tags: ['education', 'coding', 'kids', 'nonprofit', 'STEM'],
    featured: false,
    updates: 11,
    tiers: [
      { name: 'Byte', amount: 10, description: 'Fund one month of hosting', perks: ['Digital certificate of support', 'Updates newsletter'], backers: 1142 },
      { name: 'Kilobyte', amount: 35, description: 'Sponsor one child for a year', perks: ['Certificate with child\'s first name', 'Year-end impact report'], backers: 614 },
      { name: 'Megabyte', amount: 150, description: 'Sponsor a classroom', perks: ['Named classroom sponsorship', 'Thank-you video from students', 'All above perks'], backers: 137 },
    ],
  },
  {
    id: 'mushroom-leather-studio',
    title: 'MycoLeather Co: Sustainable Bags from Fungi',
    description: 'Fashion-forward bags and wallets made from mycelium — the root network of mushrooms. No animals, no plastic, no compromise on style.',
    longDescription: `MycoLeather Co makes luxury accessories from mycelium composite material — a sustainable, biodegradable alternative to animal leather and synthetic PU. Our material is grown in 10 days, requires 90% less water and land than cattle leather, and is fully compostable at end of life.

**The products:**
- Tote bag (28L, structured, magnetic closure)
- Messenger bag (15" laptop compatible)
- Bifold wallet
- Card holder

All pieces feature solid brass hardware, organic cotton lining, and YKK zippers. Available in Cream, Forest, Charcoal, and Rust.

**Mycelium leather vs. the alternatives:**
- vs. animal leather: No animal suffering, 80% lower carbon footprint
- vs. PU "vegan leather": Biodegradable, no microplastics, better durability
- vs. recycled materials: Grown fresh, no dependence on waste supply chains

We've produced 200 prototypes tested over 18 months. Backers receive first production run pieces with a lifetime repair guarantee.`,
    category: 'Fashion',
    goal: 60000,
    raised: 43200,
    backers: 892,
    daysLeft: 14,
    creator: 'MycoLeather Co',
    creatorAvatar: '🍄',
    color: '#78350f',
    emoji: '🍄',
    tags: ['sustainable fashion', 'mycelium', 'vegan', 'design'],
    featured: false,
    updates: 6,
    tiers: [
      { name: 'Spore', amount: 20, description: 'Support sustainable fashion', perks: ['10% discount code for retail launch', 'Backer newsletter'], backers: 312 },
      { name: 'Fruiting Body', amount: 95, description: 'Card holder + wallet', perks: ['MycoLeather card holder', 'MycoLeather bifold wallet', 'Free shipping'], backers: 401 },
      { name: 'Mycelium', amount: 220, description: 'The full bundle', perks: ['Tote bag + messenger bag + wallet', 'Free shipping', 'Lifetime repair guarantee', 'Exclusive colorway'], backers: 179 },
    ],
  },
  {
    id: 'open-source-prosthetics',
    title: 'OpenLimb: 3D-Printed Prosthetics for All',
    description: 'Open-source prosthetic hand designs, optimized for low-cost 3D printing, with free fitting support for amputees worldwide.',
    longDescription: `OpenLimb is a nonprofit initiative creating high-quality, open-source prosthetic hand and arm designs that can be 3D-printed for under $50 in materials. Our designs are freely downloadable, and our global network of volunteer print teams and clinicians helps fit and adjust devices at no cost to recipients.

**The problem:** Conventional prosthetic hands cost $3,000–$70,000. Insurance often doesn't cover them. For children, who outgrow devices quickly, this creates a cycle of unaffordability.

**Our solution:** OpenLimb designs are parametric (auto-resize to any measurement), print in 8 hours on any standard FDM printer, and use off-the-shelf hardware (screws, elastic cord, fishing line). Total material cost: $40–$70.

**What your backing funds:**
- V3 of our adult hand design with improved grip strength (+40%) and wrist rotation
- New pediatric arm design for children 4–12
- Onboarding 50 new print teams in Southeast Asia and Sub-Saharan Africa
- Training materials for local clinicians

We've already delivered 3,400 devices in 47 countries.`,
    category: 'Health & Medical',
    goal: 55000,
    raised: 48400,
    backers: 2107,
    daysLeft: 6,
    creator: 'OpenLimb Foundation',
    creatorAvatar: '🦾',
    color: '#0f766e',
    emoji: '🦾',
    tags: ['prosthetics', 'open source', 'medical', '3D printing', 'nonprofit'],
    featured: false,
    updates: 19,
    tiers: [
      { name: 'Supporter', amount: 25, description: 'Fund materials for one device', perks: ['Digital impact certificate', 'Updates newsletter', 'Name in credits'], backers: 1341 },
      { name: 'Builder', amount: 100, description: 'Fund a full device + fitting session', perks: ['All above', 'Thank-you letter from a recipient', 'OpenLimb supporter badge'], backers: 621 },
      { name: 'Changemaker', amount: 500, description: 'Fund a community print hub', perks: ['All above', 'Named print hub in one city', 'Annual impact report personalized to your hub', 'Quarterly video call with our team'], backers: 145 },
    ],
  },
  {
    id: 'local-brewery-taproom',
    title: 'Barrel & Bloom: Community Craft Taproom',
    description: 'Opening a community-owned craft taproom in downtown Asheville — locally brewed, locally owned, with a profit-sharing model for backers.',
    longDescription: `Barrel & Bloom is a community-owned craft taproom in downtown Asheville, NC. Unlike a typical bar, backers become co-owners through our cooperative model — you get a say in the menu, events, and direction of the business, plus an annual profit share.

**The vision:**
A welcoming, dog-friendly taproom with 20 rotating taps (all local NC breweries), a small food menu focused on local farms, live music Fri-Sat, and a sober-curious menu with craft mocktails and non-alcoholic brews.

**The numbers:**
- We've signed a 5-year lease at 220 Broadway
- $180K raised from local investors (committed, not contingent)
- This campaign funds: bar buildout, tap system, furniture, initial inventory, and 3 months operating reserve
- Pro forma: break-even at 35% capacity (modest for this location)

**Backer perks are real perks.** Profit-share backers ($500+) receive annual distributions based on revenue above our break-even threshold, for the life of the taproom. This is an investment, not just a donation.`,
    category: 'Food & Drink',
    goal: 80000,
    raised: 52000,
    backers: 634,
    daysLeft: 38,
    creator: 'Barrel & Bloom Cooperative',
    creatorAvatar: '🍺',
    color: '#b45309',
    emoji: '🍺',
    tags: ['brewery', 'cooperative', 'Asheville', 'community', 'food & drink'],
    featured: false,
    updates: 4,
    tiers: [
      { name: 'Regular', amount: 35, description: 'Loyal patron perks', perks: ['10 drink tokens (redeemable at the taproom)', 'Name on the backer wall', 'Soft opening invitation'], backers: 389 },
      { name: 'Member', amount: 150, description: 'Founding member', perks: ['All above', '25% lifetime discount on food', 'Monthly members-only tasting event', 'Vote on menu decisions'], backers: 198 },
      { name: 'Co-Owner', amount: 500, description: 'Cooperative profit-share', perks: ['All above', 'Annual profit distributions', 'Seat on the advisory board', 'Your name on the cooperator plaque'], backers: 47 },
    ],
  },
];

export const categories = [
  'All',
  'Technology',
  'Environment',
  'Community',
  'Education',
  'Arts & Games',
  'Health & Medical',
  'Fashion',
  'Food & Drink',
];

export function getCampaignById(id: string): Campaign | undefined {
  return campaigns.find(c => c.id === id);
}

export function getFeaturedCampaigns(): Campaign[] {
  return campaigns.filter(c => c.featured);
}

export function getCampaignsByCategory(category: string): Campaign[] {
  if (category === 'All') return campaigns;
  return campaigns.filter(c => c.category === category);
}

export function formatCurrency(amount: number): string {
  if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
  if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
  return `$${amount.toLocaleString()}`;
}

export function getProgressPercent(raised: number, goal: number): number {
  return Math.min(Math.round((raised / goal) * 100), 100);
}
