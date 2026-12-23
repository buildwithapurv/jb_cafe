// Single source of truth for JB Pavilion & Cafe.
// Verified venue details, official menu prices & Google Maps attributes.

export const SITE_DATA = {
  name: 'JB Pavilion & Cafe',
  subtitle: "Bhavnagar's 1st 360° Cricket Box & Cafe",
  logo: '/media/jb-logo.png',
  areaLine: 'Budhel Bypass, Bhavnagar',

  media: {
    heroCoffee: '/media/hero-coffee.jpg',
    arenaTurf: '/media/arena-turf.jpg',
    vegSpread: '/media/veg-spread.jpg',
  },

  address: {
    line1: 'Bhavnagar–Somnath Highway, Budhel Bypass Road',
    line2: 'Near Indian Oil Pump (IOCL) & Hotel Siddhivinayak, Budhel',
    cityLine: 'Bhavnagar, Gujarat 364002',
    full: 'Bhavnagar–Somnath Highway, Budhel Bypass Road, near Indian Oil Pump & Hotel Siddhivinayak, Budhel, Bhavnagar, Gujarat 364002',
  },

  coordinates: '21.6804° N, 72.1526° E',

  contact: {
    phoneDisplay: '+91 97376 67232',
    phoneHref: 'tel:+919737667232',
    whatsappHref: 'https://wa.me/919737667232',
  },

  hours: {
    short: 'Open daily from 6:00 PM',
    range: '6:00 PM till late night',
    note: 'Call ahead for late-night turf bookings.',
  },

  links: {
    googleMaps:
      'https://www.google.com/maps/place/JB+Pavilion+%26+Cafe/@21.6803933,72.1500494,17z/data=!3m1!4b1!4m6!3m5!1s0x395f5900566601f7:0x2d14c0bd5b2a4e03!8m2!3d21.6803933!4d72.1526243!16s%2Fg%2F11y7tzlgzz?hl=en_GB',
    instagram: 'https://www.instagram.com/jb_pavilion_and_cafe/?hl=en',
    instagramReels: 'https://www.instagram.com/jb_pavilion_and_cafe/reels/',
    instagramHandle: '@jb_pavilion_and_cafe',
    facebook: 'https://www.facebook.com/people/JB-Pavilion-Cafe/61573656161848/',
    justdial:
      'https://www.justdial.com/Bhavnagar/Jb-Pavilion-Cafe-Beside-Iocl-Pumpnear-Hotel-Siddhivinayak-Budhel/0278PX278-X278-250519191757-H3X1_BZDET',
    cricketGround:
      'https://cricketground.in/ground/jb-pavilion-cafe-budhel-gujarat-17482',
  },

  stats: [
    { value: '4.7 ★', label: 'Justdial · 120+ ratings' },
    { value: '100%', label: 'Pure Vegetarian Kitchen' },
    { value: '6 PM+', label: 'Open Till Late Night' },
    { value: 'Free', label: 'On-Site Parking' },
  ],

  // Curated signature cards shown on the homepage so the site feels airy & editorial
  signatureMenu: [
    {
      category: 'Coffee & Shakes',
      description: 'Hot pours, chilled cold coffee, and thick ice cream shakes.',
      items: [
        { name: 'Cold Coffee', price: 100 },
        { name: 'Cold Coffee With Ice Cream', price: 120 },
        { name: 'Oreo Shake', price: 150 },
        { name: 'Kit Kat Shake', price: 150 },
      ],
    },
    {
      category: 'Pizza & Garlic Bread',
      description: 'Freshly baked vegetarian pizzas made with Amul cheese & butter.',
      items: [
        { name: 'Margherita Pizza', price: 120 },
        { name: 'Paneer Cheese Corn Pizza', price: 130 },
        { name: 'Tandoori Pizza', price: 150 },
        { name: 'J.B. Special Pizza', price: 170 },
      ],
    },
    {
      category: 'Sandwiches & Burgers',
      description: 'Crisp grilled sandwiches, frankies, hot dogs & hearty burgers.',
      items: [
        { name: 'Veg. Cheese Grill Sandwich', price: 130 },
        { name: 'Tandoori Paneer Grill', price: 170 },
        { name: 'Double Tikki Burger', price: 150 },
        { name: 'J.B. Special Frankie', price: 140 },
      ],
    },
    {
      category: 'Late-Night Comfort',
      description: 'Hot Maggi, loaded fries, starters, noodles, pasta & rice.',
      items: [
        { name: 'J.B. Special Maggi', price: 120 },
        { name: 'Loaded French Fries', price: 130 },
        { name: 'Paneer Chilli Dry', price: 199 },
        { name: 'Pink Sauce Pasta', price: 170 },
      ],
    },
  ],

  menuBadges: [
    '100% Pure Vegetarian',
    'Amul Cheese & Butter',
    'Havmor Ice Cream & Cakes',
    'Festival Farali Specials',
  ],

  // Complete official menu (revealed smoothly via "Explore Full Menu" drawer/panel)
  menuCategories: [
    {
      id: 'tea-coffee',
      name: 'Tea & Coffee',
      items: [
        { name: 'Tea', price: 20 },
        { name: 'Hot Boost', price: 30 },
        { name: 'Hot Coffee', price: 30 },
        { name: 'Black Coffee', price: 30 },
        { name: 'Black Tea', price: 30 },
        { name: 'Cold Coffee', price: 100 },
        { name: 'Cold Boost', price: 100 },
        { name: 'Cold Boost With Ice Cream', price: 110 },
        { name: 'Cold Coffee With Ice Cream', price: 120 },
      ],
    },
    {
      id: 'snacks',
      name: 'Snacks',
      items: [
        { name: 'Bread Butter', price: 40 },
        { name: 'Bread Butter Jam', price: 70 },
        { name: 'Butter Toaster', price: 70 },
        { name: 'Cheese Jam Sandwich', price: 80 },
        { name: 'Cheese Chutney Sandwich', price: 90 },
      ],
    },
    {
      id: 'sandwich',
      name: 'Sandwich',
      items: [
        { name: 'Pineapple Sandwich', price: 60 },
        { name: 'Chocolate Sandwich', price: 60 },
        { name: 'Veg. Sandwich', price: 70 },
        { name: 'Cheese Chocolate Sandwich', price: 80 },
        { name: 'Veg. Cheese Sandwich', price: 80 },
        { name: 'Cheese Toast Sandwich', price: 80 },
        { name: 'Veg. Grill Sandwich', price: 110 },
        { name: 'Veg. Cheese Grill Sandwich', price: 130 },
        { name: 'Masala Grill Sandwich', price: 130 },
        { name: 'Aloo Mutter Grill Sandwich', price: 140 },
        { name: 'Schezwan Sandwich', price: 140 },
        { name: 'Juglee Paneer Sandwich', price: 150 },
        { name: 'Mayonnaise Grill Sandwich', price: 160 },
        { name: 'Tandoori Paneer Grill Sandwich', price: 170 },
        { name: 'Rimzim Sandwich (New)', price: 199 },
      ],
    },
    {
      id: 'garlic-bread',
      name: 'Garlic Bread',
      items: [
        { name: 'Cheese Garlic Bread', price: 80 },
        { name: 'Sweet Corn Garlic Bread', price: 100 },
        { name: 'Chilli Cheese Garlic Bread', price: 100 },
        { name: 'Paneer Garlic Bread', price: 120 },
        { name: 'Bruschetta Garlic Bread', price: 140 },
        { name: 'Peri Peri Garlic Bread', price: 140 },
      ],
    },
    {
      id: 'pizza',
      name: 'Pizza',
      items: [
        { name: 'Chocolate Cheese Pizza', price: 100 },
        { name: 'Margherita Pizza', price: 120 },
        { name: 'Italian Pizza', price: 130 },
        { name: 'Mexican Pizza', price: 130 },
        { name: 'Paneer Cheese Corn Pizza', price: 130 },
        { name: 'Corn Capsicum Pizza', price: 140 },
        { name: 'Tandoori Pizza', price: 150 },
        { name: 'J.B. Special Pizza', price: 170 },
      ],
    },
    {
      id: 'burger',
      name: 'Burger',
      items: [
        { name: 'Veg. Burger', price: 100 },
        { name: 'Veg. Cheese Burger', price: 110 },
        { name: 'Tandoori Burger', price: 140 },
        { name: 'Double Tikki Burger', price: 150 },
      ],
    },
    {
      id: 'hot-dog',
      name: 'Hot Dog',
      items: [
        { name: 'Veg. Hot Dog', price: 90 },
        { name: 'Veg. Cheese Hot Dog', price: 130 },
        { name: 'JB Special Hot Dog', price: 180 },
      ],
    },
    {
      id: 'frankie',
      name: 'Frankie',
      items: [
        { name: 'Veg. Cheese Frankie', price: 100 },
        { name: 'Schezwan Frankie', price: 100 },
        { name: 'Tandoori Frankie', price: 120 },
        { name: 'Italian Frankie', price: 120 },
        { name: 'Cheese Chilli Corn Frankie', price: 120 },
        { name: 'Juglee Frankie', price: 130 },
        { name: 'J.B. Special Frankie', price: 140 },
      ],
    },
    {
      id: 'maggi',
      name: 'Maggi',
      items: [
        { name: 'Plain Maggi', price: 50 },
        { name: 'Butter Maggi', price: 60 },
        { name: 'Cheese Maggi', price: 70 },
        { name: 'Veg. Maggi', price: 70 },
        { name: 'Veg. Cheese Maggi', price: 80 },
        { name: 'Corn & Cheese Maggi', price: 80 },
        { name: 'Hot Garlic Paste Maggi', price: 80 },
        { name: 'Peri Peri Maggi', price: 90 },
        { name: 'Salsa Maggi', price: 110 },
        { name: 'J.B. Special Maggi', price: 120 },
        { name: 'Maggi Bhel', price: 130 },
      ],
    },
    {
      id: 'shake',
      name: 'Shake',
      items: [
        { name: 'Vanilla Shake', price: 120 },
        { name: 'Strawberry Shake', price: 130 },
        { name: 'Pineapple Shake', price: 130 },
        { name: 'Mango Shake', price: 130 },
        { name: 'Guava Shake', price: 130 },
        { name: 'Green Apple Shake', price: 130 },
        { name: 'Lychee Shake', price: 140 },
        { name: 'Black Currant Shake', price: 140 },
        { name: 'Orange Shake', price: 140 },
        { name: 'Oreo Shake', price: 150 },
        { name: 'Kit Kat Shake', price: 150 },
        { name: 'Blueberry Shake', price: 170 },
      ],
    },
    {
      id: 'french-fries',
      name: 'French Fries',
      items: [
        { name: 'Salted French Fries', price: 80 },
        { name: 'Masala French Fries', price: 90 },
        { name: 'Peri Peri French Fries', price: 100 },
        { name: 'Loaded French Fries', price: 130 },
      ],
    },
    {
      id: 'starter',
      name: 'Starter & Noodles',
      items: [
        { name: 'Manchurian Dry', price: 130 },
        { name: 'Hakka Noodles', price: 130 },
        { name: 'Singaporean Noodles', price: 130 },
        { name: 'Green Noodles', price: 130 },
        { name: 'Manchurian Noodles', price: 140 },
        { name: 'Schezwan Noodles', price: 140 },
        { name: 'Paneer Manchurian Dry', price: 150 },
        { name: 'Manchurian Schezwan Noodles', price: 150 },
        { name: 'Dragon Potato', price: 150 },
        { name: 'Honey Chilli Potato', price: 160 },
        { name: 'Paneer Noodles', price: 170 },
        { name: 'Triple Noodles', price: 180 },
        { name: 'Veg. Capsicum', price: 180 },
        { name: 'Paneer Chilli Dry', price: 199 },
      ],
    },
    {
      id: 'rice',
      name: 'Rice',
      items: [
        { name: 'Fried Rice', price: 120 },
        { name: 'Schezwan Rice', price: 130 },
        { name: 'Singaporean Rice', price: 140 },
        { name: 'Green Rice', price: 140 },
        { name: 'Manchurian Rice (with gravy)', price: 180 },
        { name: 'Paneer Rice', price: 180 },
        { name: 'Triple Rice', price: 190 },
        { name: 'Paneer Chilli Rice', price: 199 },
        { name: 'Paneer Makhamali Rice', price: 210 },
        { name: 'J.B. Special Rice', price: 249 },
      ],
    },
    {
      id: 'pasta',
      name: 'Pasta',
      items: [
        { name: 'Red Sauce Pasta', price: 140 },
        { name: 'Pink Sauce Pasta', price: 170 },
        { name: 'Schezwan Pasta', price: 180 },
        { name: 'White Sauce Pasta (Sweet)', price: 190 },
        { name: 'Pineapple Pasta (Macaroni)', price: 210 },
      ],
    },
    {
      id: 'soup-mocktail',
      name: 'Soup & Mocktail',
      items: [
        { name: 'Manchow Soup', price: 90 },
        { name: 'Fresh Lime Soda', price: 60 },
        { name: 'Blue Curacao', price: 140 },
        { name: 'Green Mint', price: 150 },
      ],
    },
  ],

  spaces: [
    {
      title: 'Play & Compete',
      subtitle: 'Sports & Games',
      text: 'Floodlit 360° box cricket turf, pickleball, volleyball, pool table, and indoor games built for groups and local tournaments.',
      tags: ['Cricket Box', 'Pickleball', 'Volleyball', 'Pool Table', 'Indoor Games'],
    },
    {
      title: 'Sit Back & Unwind',
      subtitle: 'Cafe, Rooftop & Garden',
      text: 'Enjoy casual, quiet, trendy seating across our rooftop, garden, and outdoor food court — with dine-in, takeaway, delivery & table service.',
      tags: ['Rooftop Seating', 'Outdoor Garden', 'Dine-in & Table Service', 'Takeaway & Delivery'],
    },
    {
      title: 'Welcome for Everyone',
      subtitle: 'Family, Comfort & Access',
      text: "Designed for families, university students, solo diners, and groups with a children's play area, restroom, Google Pay, wheelchair access, and plenty of free parking.",
      tags: ["Children's Play Area", 'Wheelchair Accessible', 'Free Parking Lot', 'Google Pay'],
    },
  ],

  amenityGroups: [
    {
      title: 'Accessibility',
      items: ['Wheelchair-accessible car park', 'Wheelchair-accessible entrance', 'Wheelchair-accessible seating'],
    },
    {
      title: 'Service Options',
      items: ['Outdoor seating', 'Dine-in', 'Takeaway', 'Delivery'],
    },
    {
      title: 'Highlights & Seating',
      items: ['Rooftop seating', 'Sport', 'Solo dining', 'Seating', 'Table service'],
    },
    {
      title: 'Offerings',
      items: ['Coffee', 'Late-night food', 'Quick bite', 'Small plates', 'Vegetarian options only'],
    },
    {
      title: 'Atmosphere & Crowd',
      items: ['Casual', 'Quiet', 'Trendy', 'Family friendly', 'Groups', 'University students', 'Good for kids'],
    },
    {
      title: 'Parking & Payments',
      items: ['Free parking lot', 'Free street parking', 'On-site parking', 'Plenty of parking', 'Restroom', 'Google Pay'],
    },
  ],

  ratings: [
    { source: 'Justdial', score: '4.7', outOf: '/5', count: '120+ ratings', href: 'https://www.justdial.com/Bhavnagar/Jb-Pavilion-Cafe-Beside-Iocl-Pumpnear-Hotel-Siddhivinayak-Budhel/0278PX278-X278-250519191757-H3X1_BZDET' },
    { source: 'Restaurant Guru', score: '3.9', outOf: '/5', count: '119 reviews', href: 'https://www.google.com/maps/place/JB+Pavilion+%26+Cafe/@21.6803933,72.1500494,17z/data=!3m1!4b1!4m6!3m5!1s0x395f5900566601f7:0x2d14c0bd5b2a4e03!8m2!3d21.6803933!4d72.1526243!16s%2Fg%2F11y7tzlgzz?hl=en_GB' },
  ],

  socialLinks: [
    {
      title: 'Instagram Reels',
      subtitle: '@jb_pavilion_and_cafe',
      href: 'https://www.instagram.com/jb_pavilion_and_cafe/reels/',
    },
    {
      title: 'Instagram Photos',
      subtitle: 'Posts & Highlights',
      href: 'https://www.instagram.com/jb_pavilion_and_cafe/?hl=en',
    },
    {
      title: 'Facebook',
      subtitle: 'JB Pavilion & Cafe',
      href: 'https://www.facebook.com/people/JB-Pavilion-Cafe/61573656161848/',
    },
    {
      title: 'Justdial Gallery',
      subtitle: '15+ Photos & Reviews',
      href: 'https://www.justdial.com/Bhavnagar/Jb-Pavilion-Cafe-Beside-Iocl-Pumpnear-Hotel-Siddhivinayak-Budhel/0278PX278-X278-250519191757-H3X1_BZDET',
    },
    {
      title: 'Google Maps',
      subtitle: 'Photos, Reviews & Route',
      href: 'https://www.google.com/maps/place/JB+Pavilion+%26+Cafe/@21.6803933,72.1500494,17z/data=!3m1!4b1!4m6!3m5!1s0x395f5900566601f7:0x2d14c0bd5b2a4e03!8m2!3d21.6803933!4d72.1526243!16s%2Fg%2F11y7tzlgzz?hl=en_GB',
    },
  ],

  purposes: [
    'Box Cricket Slot',
    'Pickleball / Volleyball',
    'Pool Table / Indoor Games',
    'Cafe / Rooftop Table',
    'Tournament Inquiry',
    'General Question',
  ],

  timeSlots: [
    '6:00 PM – 8:00 PM',
    '8:00 PM – 10:00 PM',
    '10:00 PM – 12:00 AM',
    'After 12:00 AM (Call to confirm)',
  ],
};
