/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category, Product, Blog, Coupon, Review } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-espresso',
    name: 'Espresso',
    slug: 'espresso',
    description: 'Rich, intense, and full-bodied blends curated specifically for high-pressure extraction.',
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=600',
    icon: 'Coffee'
  },
  {
    id: 'cat-arabica',
    name: 'Arabica Beans',
    slug: 'arabica-beans',
    description: '100% single-origin Arabica beans with exquisite acidity, complexity, and floral undertones.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=600',
    icon: 'Leaf'
  },
  {
    id: 'cat-robusta',
    name: 'Robusta Beans',
    slug: 'robusta-beans',
    description: 'High-quality, double-caffeinated Robusta beans for a bold, strong, earthy crema-filled cup.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600',
    icon: 'Flame'
  },
  {
    id: 'cat-ground',
    name: 'Ground Coffee',
    slug: 'ground-coffee',
    description: 'Artisanal roasts ground to perfection for drip, Pour-Over, French press, or Aeropress.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600',
    icon: 'TrendingUp'
  },
  {
    id: 'cat-coldbrew',
    name: 'Cold Brew',
    slug: 'cold-brew',
    description: 'Slow-steeped concentrates and ready-to-drink options with smooth, ultra-low acidity.',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600',
    icon: 'Droplet'
  },
  {
    id: 'cat-organic',
    name: 'Organic Coffee',
    slug: 'organic-coffee',
    description: 'Sustainably farmed, shade-grown, and pesticide-free certified coffee beans.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600',
    icon: 'ShieldCheck'
  },
  {
    id: 'cat-brewing',
    name: 'Brewing Equipment',
    slug: 'brewing-equipment',
    description: 'Professional-grade hand grinders, scales, kettles, and drippers for coffee connoisseurs.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600',
    icon: 'Sliders'
  },
  {
    id: 'cat-mugs',
    name: 'Coffee Mugs',
    slug: 'coffee-mugs',
    description: 'Handcrafted ceramic mugs and insulated tumblers designed to keep your brew at peak temperature.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=600',
    icon: 'CupSoda'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Andean Gold Geisha',
    slug: 'andean-gold-geisha',
    description: 'Experience the crown jewel of specialty coffee. This single-origin Geisha bean offers a delicate tea-like body with mesmerizing notes of jasmine, peach nectar, and bergamot. Wet-processed at high altitude to preserve its intricate floral bouquet.',
    shortDescription: 'Ultra-premium single-origin Geisha with floral jasmine and stone fruit notes.',
    categoryId: 'cat-arabica',
    price: 34.00,
    discountPrice: 28.90,
    origin: 'Colombia (Andes Region)',
    roastLevel: 'Light',
    weight: '250g',
    rating: 4.9,
    ratingCount: 124,
    stockStatus: 'In Stock',
    stockCount: 15,
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=600',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600'
    ],
    processingMethod: 'Washed / Wet Processed',
    altitude: '1,950m - 2,100m',
    flavorNotes: ['Jasmine', 'White Peach', 'Bergamot', 'Honey'],
    brewingRecommendations: ['V60 Pour-Over', 'Chemex', 'Kalita Wave'],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: 'prod-2',
    name: 'Midnight Crema Blend',
    slug: 'midnight-crema-blend',
    description: 'An intense, velvety espresso roast crafted specifically for milk pairings. Combining dense, premium Robusta beans from Java with high-grown Brazilian Santos, this blend delivers thick golden crema with intense chocolate and toasted hazelnut profiles.',
    shortDescription: 'Bold dark espresso blend with thick golden crema and dark cocoa notes.',
    categoryId: 'cat-espresso',
    price: 18.50,
    origin: 'Brazil & Java',
    roastLevel: 'Dark',
    weight: '500g',
    rating: 4.8,
    ratingCount: 310,
    stockStatus: 'In Stock',
    stockCount: 84,
    image: 'https://images.unsplash.com/photo-151097252790b-af4f42df8e5f?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-151097252790b-af4f42df8e5f?q=80&w=600',
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600'
    ],
    processingMethod: 'Pulped Natural & Washed',
    altitude: '900m - 1,200m',
    flavorNotes: ['Dark Chocolate', 'Toasted Hazelnut', 'Caramel', 'Smoke'],
    brewingRecommendations: ['Espresso', 'Moka Pot', 'Super-Automatic Machine'],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: 'prod-3',
    name: 'Ethiopian Yirgacheffe G1',
    slug: 'ethiopian-yirgacheffe-g1',
    description: 'Grown in the legendary birthplace of coffee, our Yirgacheffe Grade 1 is a natural-processed masterpiece. It opens with vibrant notes of fresh blueberries, lavender, and sparkling lemon zest, finishing with a silky, tea-like consistency.',
    shortDescription: 'Legendary single-origin Natural Yirgacheffe with dynamic blueberry and citrus tones.',
    categoryId: 'cat-arabica',
    price: 22.00,
    discountPrice: 19.80,
    origin: 'Ethiopia (Yirgacheffe)',
    roastLevel: 'Light',
    weight: '250g',
    rating: 4.9,
    ratingCount: 245,
    stockStatus: 'In Stock',
    stockCount: 22,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600'
    ],
    processingMethod: 'Natural / Sun-Dried',
    altitude: '1,800m - 2,000m',
    flavorNotes: ['Blueberry', 'Lavender', 'Lemon Zest', 'Black Tea'],
    brewingRecommendations: ['V60 Pour-Over', 'Aeropress', 'Iced Drip'],
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: 'prod-4',
    name: 'Sumatran Tiger Reserve',
    slug: 'sumatran-tiger-reserve',
    description: 'A classic, wild, and heavy-bodied wet-hulled (Giling Basah) Indonesian masterpiece. It features deep cedar wood, herbal rosemary, and rich dark molasses flavor profiles, with practically zero acidity and an exceptionally lingering finish.',
    shortDescription: 'Low-acid, full-bodied wet-hulled Indonesian coffee with herbal and cedar notes.',
    categoryId: 'cat-robusta',
    price: 19.90,
    origin: 'Indonesia (Sumatra Gayo)',
    roastLevel: 'Dark',
    weight: '500g',
    rating: 4.7,
    ratingCount: 189,
    stockStatus: 'In Stock',
    stockCount: 40,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600'
    ],
    processingMethod: 'Wet-Hulled (Giling Basah)',
    altitude: '1,300m - 1,500m',
    flavorNotes: ['Cedar Wood', 'Rosemary', 'Molasses', 'Earthy Spices'],
    brewingRecommendations: ['French Press', 'Drip Pot', 'Cold Brew'],
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: 'prod-5',
    name: 'Nitro Craft Cold Brew Bottle',
    slug: 'nitro-craft-cold-brew-bottle',
    description: 'Our award-winning cold brew steeped for 18 hours at low temperatures, infused with food-grade nitrogen, and sealed in aesthetic glass bottles. Supremely creamy and smooth, offering sweet milk-chocolate notes naturally without any added sugar.',
    shortDescription: '18-hour slow-steeped nitro cold brew in premium glass bottles.',
    categoryId: 'cat-coldbrew',
    price: 6.50,
    origin: 'Colombia & Ethiopia',
    roastLevel: 'Medium',
    weight: '330ml',
    rating: 4.6,
    ratingCount: 98,
    stockStatus: 'Low Stock',
    stockCount: 5,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600'
    ],
    processingMethod: '18-Hour Cold Extraction',
    altitude: 'Mixed Blend',
    flavorNotes: ['Milk Chocolate', 'Creamy Vanilla', 'Brown Sugar'],
    brewingRecommendations: ['Drink Chilled', 'Over Ice'],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true
  },
  {
    id: 'prod-6',
    name: 'Sacred Forest Organic',
    slug: 'sacred-forest-organic',
    description: 'Certified organic, bird-friendly coffee grown under native shade canopies in Peru. This medium roast delivers outstanding balance with notes of sweet red apple, caramel cream, and toasted almond.',
    shortDescription: '100% Certified organic, shade-grown balanced medium roast from Peru.',
    categoryId: 'cat-organic',
    price: 21.00,
    origin: 'Peru (Chanchamayo)',
    roastLevel: 'Medium',
    weight: '250g',
    rating: 4.8,
    ratingCount: 78,
    stockStatus: 'In Stock',
    stockCount: 30,
    image: 'https://images.unsplash.com/photo-1580906853203-f493cea9fc28?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1580906853203-f493cea9fc28?q=80&w=600'
    ],
    processingMethod: 'Washed',
    altitude: '1,500m - 1,750m',
    flavorNotes: ['Red Apple', 'Toffee', 'Almond Butter'],
    brewingRecommendations: ['French Press', 'Drip Coffee Maker', 'AeroPress'],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false
  },
  {
    id: 'prod-7',
    name: 'Precision Ceramic Hand Grinder',
    slug: 'precision-ceramic-hand-grinder',
    description: 'A high-durability professional coffee hand mill featuring 40 micro-grooved conical ceramic burrs. Fully adjustable grind settings from ultra-fine espresso to coarse French press, with a sleek, brushed steel handle and glass collector.',
    shortDescription: 'Portable coffee hand grinder with adjustable conical ceramic burrs.',
    categoryId: 'cat-brewing',
    price: 49.00,
    discountPrice: 39.00,
    origin: 'Japan (Engineered)',
    roastLevel: 'Medium', // dummy
    weight: '450g Unit',
    rating: 4.7,
    ratingCount: 156,
    stockStatus: 'In Stock',
    stockCount: 18,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600'
    ],
    processingMethod: 'Stainless Steel & Ceramic',
    altitude: 'N/A',
    flavorNotes: ['Consistent Grind', 'Static Free', 'Rust Proof'],
    brewingRecommendations: ['Pour-Over', 'Espresso', 'French Press', 'AeroPress'],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: false
  },
  {
    id: 'prod-8',
    name: 'Artisanal Ribbed Ceramic Mug',
    slug: 'artisanal-ribbed-ceramic-mug',
    description: 'An elegant, hand-thrown clay mug with raw clay base ribbed textures and a warm speckled vanilla glaze. Heat-retaining thick walls make it the ideal companion for long, relaxing pour-over mornings.',
    shortDescription: 'Beautiful handcrafted 350ml speckled glaze ceramic coffee mug.',
    categoryId: 'cat-mugs',
    price: 16.00,
    origin: 'Craft Studio',
    roastLevel: 'Light', // dummy
    weight: '350ml',
    rating: 4.9,
    ratingCount: 87,
    stockStatus: 'In Stock',
    stockCount: 25,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=600'
    ],
    processingMethod: 'Double-Fired Ceramic Clay',
    altitude: 'N/A',
    flavorNotes: ['Dishwasher Safe', 'Microwave Safe', 'Heat Retentive'],
    brewingRecommendations: ['Pour-Over Serving', 'Latte Art'],
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true
  },
  {
    id: 'prod-9',
    name: 'Highland Ground Drip Pack',
    slug: 'highland-ground-drip-pack',
    description: 'Pre-measured, freshly ground single-serve drip filter bags containing high-altitude Colombian Excelso. Simply hook onto your cup, pour hot water, and enjoy a cafe-quality coffee anywhere: at the office, hotel, or campsite.',
    shortDescription: '10-Pack of convenient single-serve high-altitude drip coffee bags.',
    categoryId: 'cat-ground',
    price: 14.50,
    origin: 'Colombia',
    roastLevel: 'Medium',
    weight: '10 x 12g',
    rating: 4.5,
    ratingCount: 52,
    stockStatus: 'In Stock',
    stockCount: 60,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600'
    ],
    processingMethod: 'Washed / Pre-Ground Drip Bags',
    altitude: '1,650m',
    flavorNotes: ['Brown Sugar', 'Orange Rind', 'Sweet Toffee'],
    brewingRecommendations: ['Hook & Pour Drip'],
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false
  },
  {
    id: 'prod-10',
    name: 'Guatemalan Antigua Honey',
    slug: 'guatemalan-antigua-honey',
    description: 'A special micro-lot roasted to a medium profile to highlight its unique processing. The yellow-honey process leaves a layer of sweet mucilage on the bean during drying, imparting wonderful notes of candied apple, cocoa nibs, and cinnamon spice.',
    shortDescription: 'Exotic Honey-processed micro-lot with candied apple and cinnamon notes.',
    categoryId: 'cat-organic',
    price: 24.50,
    origin: 'Guatemala (Antigua)',
    roastLevel: 'Medium',
    weight: '250g',
    rating: 4.8,
    ratingCount: 67,
    stockStatus: 'In Stock',
    stockCount: 12,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600'
    ],
    processingMethod: 'Yellow Honey Process',
    altitude: '1,600m - 1,800m',
    flavorNotes: ['Candied Apple', 'Cocoa Nibs', 'Cinnamon Spice'],
    brewingRecommendations: ['V60 Pour-Over', 'French Press', 'Siphon'],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: false
  }
];

export const INITIAL_BLOGS: Blog[] = [
  {
    id: 'blog-1',
    title: 'The Art of the Pour-Over: A Beginner\'s Guide',
    slug: 'art-of-pourover-beginners-guide',
    summary: 'Discover the secrets to brewing a pristine cup of coffee at home, from choosing the correct grind size to perfecting your pouring circular motions.',
    content: `Pour-over coffee brewing is one of the most rewarding ways to enjoy specialty beans. Unlike automated drip machines, hand-brewing allows you to control the speed, water temperature, and saturation, which brings out the delicate florals and bright fruit acidity in single-origin beans like our Andean Gold Geisha.\n\n### 1. The Equipment You Need\nTo start, you will need a conical dripper (like a Hario V60), high-quality paper filters, a gooseneck kettle, a digital scale, and freshly roasted whole beans.\n\n### 2. The Golden Ratio\nWe recommend a baseline ratio of **1:16** (1 gram of coffee for every 16 grams of water). For a single cup, use **15 grams of medium-fine coffee** and **240 grams of water** heated to 93°C (200°F).\n\n### 3. The Blooming Stage\nPlace the filter, rinse it with hot water, discard the rinse, and add your ground coffee. Start by pouring exactly 40 grams of water over the grounds. Let it "bloom" for 30 to 45 seconds. You will see bubbles rising—this is carbon dioxide gas escaping, paving the way for maximum flavor extraction!\n\n### 4. Continuous Pouring\nPour the remaining water in gentle circular spirals, keeping away from the filter paper edge. Aim to finish pouring by 2 minutes, allowing the water to fully draw down by 3 minutes. Take a sip and enjoy the unmatched purity of your home brew!`,
    author: 'Elena Rostova (Master Roaster)',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600',
    createdAt: '2026-06-15T10:00:00Z',
    tags: ['Brewing Guides', 'Pour-Over', 'Specialty Coffee']
  },
  {
    id: 'blog-2',
    title: 'Washed, Natural, or Honey? Processing Methods Explained',
    slug: 'coffee-processing-methods-explained',
    summary: 'Ever wondered why some coffees taste like fresh fruit while others are deeply chocolatey? The secret lies in the post-harvest processing method.',
    content: `When browsing premium coffee beans, you will notice descriptions like "Washed", "Natural", or "Honey Processed". These refer to how the coffee bean (which is actually a seed) is separated from the cherry fruit. Let's break down the three primary methods:\n\n### 1. Washed (Wet) Process\nIn this method, the cherry skin and pulp are removed mechanically, and the remaining mucilage is fermented in water tanks before being washed clean. \n* **Flavor Profile:** Clean, crisp, high clarity of flavor, bright acidity. This allows the intrinsic soil and origin characteristics to shine, as seen in our **Andean Gold Geisha**.\n\n### 2. Natural (Dry) Process\nThe entire coffee cherry is dried under the sun on raised beds with the seed inside. Only when dry is the outer husk milled off.\n* **Flavor Profile:** Wild, heavy-bodied, extremely fruity, and winey. The sugars in the fruit ferment slightly, imparting intense fruit notes (such as the blueberries in our **Ethiopian Yirgacheffe**).\n\n### 3. Honey Process\nA hybrid of both! The outer skin is removed, but some of the sticky fruit mucilage (called "honey") is left on the bean while drying. \n* **Flavor Profile:** Sweet, syrupy, low acidity, with complex, honey-like and spicy undertones (such as the **Guatemalan Antigua Honey**).`,
    author: 'Marcus Vance (Green Buyer)',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=600',
    createdAt: '2026-07-02T14:30:00Z',
    tags: ['Coffee Science', 'Origins', 'Processing']
  },
  {
    id: 'blog-3',
    title: 'The Truth About Cold Brew and Acid Reflux',
    slug: 'cold-brew-and-acid-reflux-truth',
    summary: 'Struggling with stomach sensitivity? Learn why slow cold-water extraction results in up to 60% less acid than traditional hot-brewed coffee.',
    content: `For many coffee lovers, the joy of a morning cup is dampened by stomach burn or acid reflux. If you are one of them, switching to cold brew might just be your saving grace.\n\n### The Science of Acid Extraction\nWhen coffee is brewed with hot water, high-temperature chemical reactions extract oils and organic acids rapidly. Some of these compounds are volatile and can irritate sensitive stomach linings.\n\nCold brew, however, relies purely on **time** instead of heat. Steeping grounds in cold water for 12 to 24 hours draws out delicious coffee solubles but leaves behind many of the heavy acidic compounds.\n\n### Why Brew Haven Cold Brew is Different\nStudies have shown that cold brew is roughly **60% less acidic** than standard drip hot coffee. Our **Nitro Craft Cold Brew** is steeped for 18 hours, giving it a velvety, naturally sweet milk-chocolate profile that is exceptionally gentle on your stomach. Serve it over ice, and enjoy coffee without the burn!`,
    author: 'Dr. Sarah Lin (Bio-chemist & Coffee Enthusiast)',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600',
    createdAt: '2026-07-10T09:15:00Z',
    tags: ['Health', 'Cold Brew', 'Science']
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  { code: 'BREW20', discountType: 'percentage', value: 20, minSpend: 30, isActive: true },
  { code: 'COFFEEGOLD', discountType: 'fixed', value: 10, minSpend: 40, isActive: true },
  { code: 'FREESHIP', discountType: 'percentage', value: 0, minSpend: 25, isActive: true }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userName: 'James K.',
    rating: 5,
    comment: 'The absolute best coffee I have ever had. The jasmine floral scent hits you the second you open the bag. brewed via V60 and it tastes like liquid peach tea.',
    createdAt: '2026-07-05T08:00:00Z'
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    userName: 'Melissa T.',
    rating: 5,
    comment: 'A true Geisha experience. Worth every single penny. Delivery was super fast and roasted only 3 days prior.',
    createdAt: '2026-07-12T15:30:00Z'
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    userName: 'Robert S.',
    rating: 4,
    comment: 'Extremely thick crema and strong bold flavor! Perfect for my morning flat white.',
    createdAt: '2026-07-01T11:20:00Z'
  },
  {
    id: 'rev-4',
    productId: 'prod-3',
    userName: 'Aria M.',
    rating: 5,
    comment: 'Pure blueberry juice in a cup! The natural process is stunningly fruity. Highly recommend Yirgacheffe G1.',
    createdAt: '2026-07-14T19:45:00Z'
  }
];
