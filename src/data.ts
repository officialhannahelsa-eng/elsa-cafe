import { MenuItem, Review } from './types';

// Real generated image paths from project
export const HERO_IMAGE = '/src/assets/images/elsa_cafe_hero_1782464738900.jpg';
export const SIGNATURE_LATTE_IMAGE = '/src/assets/images/signature_latte_1782464756016.jpg';
export const ARTISAN_PASTRY_IMAGE = '/src/assets/images/artisan_pastry_1782464768405.jpg';
export const BLUEBERRY_CHEESECAKE_IMAGE = '/src/assets/images/blueberry_cheesecake_1782464783260.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE CATEGORY
  {
    id: 'devils-own',
    name: "Devil's Own (Mocha)",
    description: "Our legendary, decadent dark chocolate cold coffee blend, loaded with chocolate drizzle and a scoop of vanilla cream. A Cafe Coffee Day classic.",
    price: 5.50,
    category: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    isBestSeller: true
  },
  {
    id: 'tropical-iceberg',
    name: 'Tropical Iceberg',
    description: 'An iconic, super robust blended espresso with a rich chocolate truffle core, poured over crushed ice.',
    price: 5.25,
    category: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    isBestSeller: true
  },
  {
    id: 'classic-kaapi',
    name: 'South Indian Filter Kaapi',
    description: 'Traditional slow-dripped chicory-infused blend, frothed high with creamy, steaming-hot milk.',
    price: 3.50,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1587049016473-b129653a0051?auto=format&fit=crop&w=600&q=80',
    rating: 4.9
  },
  {
    id: 'cappuccino',
    name: 'King Cappuccino',
    description: 'Equal parts single-origin espresso, warm milk, and deep, velvety micro-foam, dusted with premium cocoa.',
    price: 4.50,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80',
    rating: 4.9
  },
  {
    id: 'latte',
    name: 'Cafe Latte',
    description: 'Rich espresso balanced with silky steamed milk and a delicate layer of custom latte art.',
    price: 4.75,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80',
    rating: 4.9
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    description: 'Double ristretto shots layered with velvety steamed milk for a rich, full-bodied coffee taste.',
    price: 4.50,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    rating: 4.8
  },

  // BAKERY & DESSERTS CATEGORY
  {
    id: 'sizzle-drizzle-brownie',
    name: 'Sizzle Drizzle Brownie',
    description: 'A decadent, warm chocolate fudge brownie served sizzling, topped with creamy vanilla ice cream and rich hot chocolate fudge.',
    price: 6.75,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    isBestSeller: true
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    description: 'Ultra-flaky, golden-brown pastry layered with rich, certified French Normandy butter.',
    price: 4.00,
    category: 'Bakery',
    image: ARTISAN_PASTRY_IMAGE,
    rating: 4.9,
    isBestSeller: true
  },
  {
    id: 'cinnamon-roll',
    name: 'Cinnamon Roll',
    description: 'Warm, soft cinnamon-infused dough swirled with brown sugar, topped with rich cream cheese icing.',
    price: 4.50,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    rating: 4.8
  },
  {
    id: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    description: 'Velvety New York style cheesecake on a graham crust, smothered in wild blueberry compote.',
    price: 6.50,
    category: 'Bakery',
    image: BLUEBERRY_CHEESECAKE_IMAGE,
    rating: 4.9,
    isBestSeller: true
  },

  // BREAKFAST CATEGORY
  {
    id: 'chilli-cheese-toast',
    name: 'Chilli Cheese Toast',
    description: 'Spicy green chillies, sweet corn, and a blend of loaded cheddar and mozzarella on toasted artisan sourdough.',
    price: 7.50,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    isBestSeller: true
  },
  {
    id: 'garlic-bread-cheese',
    name: 'Garlic Bread with Cheese',
    description: 'Toasted baguette slices rubbed with garlic butter, topped with melted mozzarella and Mediterranean herbs.',
    price: 6.25,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=600&q=80',
    rating: 4.7
  },
  {
    id: 'club-sandwich',
    name: 'Club Sandwich',
    description: 'Smoked turkey, crispy bacon, organic lettuce, heirloom tomatoes, and custom herb spread on brioche.',
    price: 11.25,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=600&q=80',
    rating: 4.7
  },
  {
    id: 'pancakes',
    name: 'Pancakes',
    description: 'Three fluffy artisan buttermilk pancakes served with fresh berries and organic pure maple syrup.',
    price: 8.75,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=600&q=80',
    rating: 4.8
  },

  // COLD DRINKS CATEGORY
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    description: 'Silky espresso shots poured over organic chilled milk and ice, finished with light vanilla foam.',
    price: 5.00,
    category: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    rating: 4.7
  },
  {
    id: 'berry-smoothie',
    name: 'Berry Smoothie',
    description: 'Organic strawberries, blueberries, raspberries, and wild honey, blended thick with almond milk.',
    price: 6.00,
    category: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    rating: 4.9
  }
];

export const BEST_SELLERS: MenuItem[] = [
  {
    id: 'devils-own-best',
    name: "Devil's Own",
    description: "The crowd favorite: Rich espresso swirled with chocolate syrup, topped with ice cream and whipped cream.",
    price: 5.50,
    category: 'Cold Drinks',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    isBestSeller: true
  },
  {
    id: 'signature-latte',
    name: 'Signature Latte',
    description: 'Our award-winning latte featuring caramelized brown sugar, vanilla bean, and organic single-origin espresso.',
    price: 5.50,
    category: 'Coffee',
    image: SIGNATURE_LATTE_IMAGE,
    rating: 4.9,
    isBestSeller: true
  },
  {
    id: 'chilli-cheese-toast-best',
    name: 'Chilli Cheese Toast',
    description: 'Crisp, spicy cheese toast with green chillies and sweet corn. Perfect alongside hot cappuccino.',
    price: 7.50,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    isBestSeller: true
  },
  {
    id: 'sizzle-drizzle-best',
    name: 'Sizzle Drizzle Brownie',
    description: 'The ultimate dessert: a hot sizzling brownie topped with ice cream and a river of melted chocolate.',
    price: 6.75,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    isBestSeller: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Emily Watson',
    rating: 5,
    comment: 'One of the most welcoming cafés I\'ve visited. The legendary tagline is true: A lot really does happen over coffee here!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    role: 'Local Guide'
  },
  {
    id: '2',
    name: 'Michael Chen',
    rating: 5,
    comment: 'The Devil\'s Own and the Sizzle Drizzle Brownie are to die for. Flawless combination of nostalgia and modern elegance.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    role: 'Coffee Connoisseur'
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    rating: 5,
    comment: 'My absolute favorite work-from-café destination. Fast WiFi, super comfortable seating, and incredible filter Kaapi.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80',
    role: 'Creative Designer'
  }
];

export const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=600&q=80',
    title: 'Aesthetic Coffee Pour',
    tag: 'Coffee'
  },
  {
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
    title: 'Scandinavian Café Interior',
    tag: 'Interior'
  },
  {
    src: ARTISAN_PASTRY_IMAGE,
    title: 'Warm Artisan Croissants',
    tag: 'Pastries'
  },
  {
    src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
    title: 'Outdoor Seating Area',
    tag: 'Outdoor'
  },
  {
    src: SIGNATURE_LATTE_IMAGE,
    title: 'Signature Latte Art',
    tag: 'Latte Art'
  },
  {
    src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80',
    title: 'Friends Enjoying Conversations',
    tag: 'Friends'
  },
  {
    src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80',
    title: 'Indoor Plants & Decor',
    tag: 'Plants'
  },
  {
    src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=600&q=80',
    title: 'Cozy Wooden Tables',
    tag: 'Wooden Decor'
  }
];

export const INSTAGRAM_IMAGES = [
  'https://images.unsplash.com/photo-1517256064527-09c53b2d0ec6?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=400&h=400&q=80',
  'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=400&h=400&q=80'
];
