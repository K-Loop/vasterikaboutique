export const WHATSAPP_NUMBER = '7010659779';
export const WHATSAPP_INTL = '917010659779';
export const INSTAGRAM_URL = 'https://www.instagram.com/vastrika_boutique/';
export const THREADS_URL = 'https://www.threads.net/@vastrika_boutique';

export const categories = [
  {
    id: 'sarees',
    name: 'Sarees',
    slug: '/sarees',
    image: '/images/cat-sarees.jpg',
    description: 'Handpicked silk, Banarasi, and festive zari sarees crafted for timeless grace.',
  },
  {
    id: 'kurtis',
    name: 'Kurtis',
    slug: '/kurtis',
    image: '/images/cat-kurtis.jpg',
    description: 'Breathable embroidered cotton and festive kurtis tailored for effortless elegance.',
  },
  {
    id: 'handbags',
    name: 'Handbags',
    slug: '/handbags',
    image: '/images/cat-handbags.jpg',
    description: 'Structured quilted totes and evening clutches in rich boutique tones.',
  },
  {
    id: 'nightwear',
    name: 'Nightwear',
    slug: '/nightwear',
    image: '/images/cat-nightwear.jpg',
    description: 'Soft breathable cotton floral and solid loungewear sets for serene nights.',
  },
];

export const products = [
  {
    id: 'royal-burgundy-zari-saree',
    name: 'Royal Burgundy Zari Silk Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 1499,
    originalPrice: 1999,
    badge: 'New',
    isBestSeller: true,
    image: '/images/prod-burgundy-saree.jpg',
    gallery: ['/images/prod-burgundy-saree.jpg', '/images/cat-sarees.jpg', '/images/hero-saree.jpg'],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Soft Art Banarasi Silk with Antique Gold Zari',
    color: 'Deep Burgundy',
    description:
      'Draped in regal deep burgundy with intricate antique gold zari floral motifs and a woven pallu. Designed for weddings, festive evenings, and unforgettable celebrations.',
    highlights: [
      'Includes matching unstitched burgundy zari blouse piece',
      'Lightweight, breathable drape with rich festive sheen',
      'Hand-finished tassels on the pallu',
    ],
  },
  {
    id: 'teal-embroidered-kurti',
    name: 'Peacock Teal Embroidered Kurti',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 799,
    originalPrice: 1099,
    badge: null,
    isBestSeller: true,
    image: '/images/prod-teal-kurti.jpg',
    gallery: ['/images/prod-teal-kurti.jpg', '/images/cat-kurtis.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Pure Viscose Rayon with Thread & Zari Embroidery',
    color: 'Peacock Teal',
    description:
      'A flattering straight-cut teal kurti adorned with delicate gold and ivory neckline embroidery. Pairs effortlessly with palazzos, leggings, or festive dupattas.',
    highlights: [
      'Intricate yoke embroidery with three-quarter sleeves',
      'Soft, breathable all-day comfort fabric',
      'Side slits for easy movement',
    ],
  },
  {
    id: 'blush-floral-kurti',
    name: 'Blush Rose Floral Cotton Kurti',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 749,
    originalPrice: 999,
    badge: null,
    isBestSeller: true,
    image: '/images/prod-pink-kurti.jpg',
    gallery: ['/images/prod-pink-kurti.jpg', '/images/cat-kurtis.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: '100% Combed Jaipur Cotton',
    color: 'Blush Pink',
    description:
      'Fresh, feminine, and effortlessly chic — this blush pink floral cotton kurti brings soft pastel charm to everyday workwear and casual outings.',
    highlights: [
      'Skin-friendly breathable Jaipur cotton print',
      'Mandarin collar with subtle mirror-work placket',
      'Pre-washed for zero shrinkage',
    ],
  },
  {
    id: 'burgundy-lounge-nightwear',
    name: 'Burgundy Polka Cotton Nightwear Set',
    category: 'nightwear',
    categoryLabel: 'Nightwear',
    price: 699,
    originalPrice: 899,
    badge: null,
    isBestSeller: true,
    image: '/images/prod-burgundy-nightwear.jpg',
    gallery: ['/images/prod-burgundy-nightwear.jpg', '/images/cat-nightwear.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Ultra-Soft Rich Cotton',
    color: 'Wine Burgundy',
    description:
      'Relax in style with our signature wine-burgundy two-piece cotton nightwear set featuring a collared button-down top and relaxed-fit elasticated pajama.',
    highlights: [
      'Buttery-soft breathable cotton for restful sleep',
      'Two deep side pockets on the pajama',
      'Colorfast dye with neat contrast piping',
    ],
  },
  {
    id: 'champagne-gold-silk-saree',
    name: 'Crimson & Gold Temple Border Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 1699,
    originalPrice: 2299,
    badge: 'Sale',
    isBestSeller: false,
    image: '/images/cat-sarees.jpg',
    gallery: ['/images/cat-sarees.jpg', '/images/hero-saree.jpg'],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Kanjivaram-Inspired Art Silk',
    color: 'Crimson Wine',
    description:
      'A classic South Indian temple-inspired border saree in rich wine tones with luminous gold zari detailing, curated in Salem for Pan-India wardrobes.',
    highlights: [
      'Rich woven zari border and pallu',
      'Includes matching blouse fabric',
      'Ideal for auspicious occasions and gifting',
    ],
  },
  {
    id: 'burgundy-quilted-handbag',
    name: 'Wine Quilted Chain Shoulder Bag',
    category: 'handbags',
    categoryLabel: 'Handbags',
    price: 1199,
    originalPrice: 1599,
    badge: 'New',
    isBestSeller: false,
    image: '/images/cat-handbags.jpg',
    gallery: ['/images/cat-handbags.jpg', '/images/insta-3.jpg'],
    sizes: ['Medium (26 x 18 x 9 cm)'],
    fabric: 'Vegan Pebbled & Quilted PU Leather',
    color: 'Deep Burgundy & Blush',
    description:
      'Elevate your ethnic and western looks with our structured quilted handbag finished with champagne-gold chain hardware and a roomy satin-lined interior.',
    highlights: [
      'Convertible gold chain & leather strap',
      'Zippered inner compartment + card slot',
      'Scratch-resistant structured silhouette',
    ],
  },
  {
    id: 'blush-floral-nightwear-set',
    name: 'Blush Petal Piping Pajama Set',
    category: 'nightwear',
    categoryLabel: 'Nightwear',
    price: 649,
    originalPrice: 849,
    badge: null,
    isBestSeller: false,
    image: '/images/cat-nightwear.jpg',
    gallery: ['/images/cat-nightwear.jpg', '/images/prod-burgundy-nightwear.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: '100% Cambric Cotton',
    color: 'Blush Floral',
    description:
      'Delicate botanical florals on airy blush cotton finished with tailored burgundy piping along the notched collar and cuffs.',
    highlights: [
      'Notched lapel collar with pearl buttons',
      'Lightweight, airy weave for warm nights',
      'Elasticated waistband with drawstring',
    ],
  },
  {
    id: 'emerald-festive-kurti',
    name: 'Emerald Zari Neckline Kurti',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 899,
    originalPrice: 1199,
    badge: 'Sale',
    isBestSeller: false,
    image: '/images/insta-2.jpg',
    gallery: ['/images/insta-2.jpg', '/images/cat-kurtis.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Chanderi Silk Blend with Cotton Lining',
    color: 'Emerald Green',
    description:
      'Rich emerald green Chanderi-blend kurti accented with antique gold zari embroidery on the neckline and sleeves.',
    highlights: [
      'Soft mulmul cotton inner lining',
      'Festive zari embroidery',
      'Comfortable straight-fit silhouette',
    ],
  },
];

export const instagramPosts = [
  { id: 'ig-1', image: '/images/insta-1.jpg', alt: 'Folded burgundy Banarasi silk sarees with gold zari' },
  { id: 'ig-2', image: '/images/insta-2.jpg', alt: 'Model wearing emerald green embroidered festive kurti' },
  { id: 'ig-3', image: '/images/insta-3.jpg', alt: 'Burgundy quilted leather handbag with gold chain' },
  { id: 'ig-4', image: '/images/insta-4.jpg', alt: 'Model wearing maroon embroidered kurti' },
  { id: 'ig-5', image: '/images/insta-5.jpg', alt: 'Stack of jewel-toned silk sarees with zari borders' },
  { id: 'ig-6', image: '/images/insta-6.jpg', alt: 'Model wearing royal purple embroidered silk saree' },
];

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function buildWhatsAppOrderUrl(items) {
  if (!items || items.length === 0) {
    const msg = encodeURIComponent(
      'Hello Vastrika Boutique! I would love to enquire about your latest Sarees, Kurtis, Handbags & Nightwear collections.'
    );
    return `https://wa.me/${WHATSAPP_INTL}?text=${msg}`;
  }

  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. *${item.name}*${item.selectedSize ? ` (${item.selectedSize})` : ''} × ${item.quantity} — ${formatINR(item.price * item.quantity)}`
  );
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const message = [
    'Hello *Vastrika Boutique*! I would like to place an order:',
    '',
    ...lines,
    '',
    `*Total Amount:* ${formatINR(total)}`,
    '',
    'Please share payment & shipping details. Thank you!',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}
