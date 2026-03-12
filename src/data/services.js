export const services = [
  {
    id: 1,
    name: 'Concierge Services',
    tagline: '24/7 personal assistance for every need',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    features: [
      '24/7 availability & immediate response',
      'Reservation & venue management',
      'Complete travel planning & logistics',
      'Expert local recommendations',
      'Private event coordination',
    ],
    description:
      'Our dedicated concierge team is the invisible backbone of your stay. From the moment you arrive to the second you depart, they ensure every detail is perfect. Whether you need a last-minute dinner reservation at the finest restaurant, a private helicopter charter, or simply a local market recommendation, our team is here around the clock to deliver excellence.',
    buttonText: 'Learn More',
    color: '#1c2620',
  },
  {
    id: 2,
    name: 'Private Chef & Dining',
    tagline: 'Gourmet experiences in your private villa',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80',
    features: [
      'Personalized menus & tasting experiences',
      'All dietary requirements accommodated',
      'Sommelier-selected wine pairing',
      'Grocery shopping & kitchen stocking',
      'Hands-on cooking classes available',
    ],
    description:
      'Dining at Villas Tamarindo transcends the ordinary. Our Michelin-trained private chefs craft extraordinary menus using the freshest local ingredients, from ocean-to-table seafood to hand-picked tropical fruits. Whether it\'s a daily breakfast, an intimate anniversary dinner, or a grand celebration feast, every meal is a culinary event.',
    buttonText: 'Book a Chef',
    color: '#c9a978',
  },
  {
    id: 3,
    name: 'Spa & Wellness',
    tagline: 'Holistic healing in a tropical paradise',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80',
    features: [
      'In-villa massage & body treatments',
      'Daily sunrise & sunset yoga sessions',
      'Personal fitness & HIIT training',
      'Holistic wellness consultations',
      'Sound bath & guided meditation',
    ],
    description:
      'Pura Vida — pure life — is not just a phrase in Costa Rica, it\'s a philosophy. Our wellness team brings this spirit to life with a curated programme of spa treatments, yoga, and mindfulness sessions. All treatments are conducted in-villa, transforming your private terrace or pool deck into a world-class wellness retreat.',
    buttonText: 'Book a Session',
    color: '#1c2620',
  },
  {
    id: 4,
    name: 'Transport & Tours',
    tagline: 'Explore Costa Rica in absolute comfort',
    image: 'https://images.unsplash.com/photo-1614026480209-cd9934144671?w=800&q=80',
    features: [
      'Private meet-and-greet airport transfers',
      'Luxury 4x4 rental & chauffeur service',
      'Customised multi-day tour itineraries',
      'Helicopter & light aircraft charters',
      'Adventure and cultural guided tours',
    ],
    description:
      'Costa Rica\'s natural wonders deserve to be explored in style and comfort. From the moment you touch down at Liberia International Airport, our fleet of luxury vehicles and professional drivers ensure seamless transportation. Let us curate your perfect adventure, from volcano explorations to remote beach discoveries.',
    buttonText: 'Arrange Transport',
    color: '#c9a978',
  },
];

export const additionalServices = [
  {
    name: 'Housekeeping & Laundry',
    description: 'Daily villa housekeeping and laundry service included. Premium linens changed every 3 days.',
    availability: 'Daily, 9am – 1pm',
    icon: 'Shirt',
  },
  {
    name: 'Childcare & Babysitting',
    description: 'Certified, background-checked childcare professionals available on request.',
    availability: 'On request, 24 hour notice',
    icon: 'Baby',
  },
  {
    name: 'Pet Care',
    description: 'Professional pet-sitting, walking, and grooming services for your furry companions.',
    availability: 'On request',
    icon: 'PawPrint',
  },
  {
    name: 'Security & Safety',
    description: 'Discreet 24/7 security personnel and gated estate access for complete peace of mind.',
    availability: 'Continuous',
    icon: 'Shield',
  },
  {
    name: 'Smart Home Tech',
    description: 'Full tech support for villa automation, entertainment systems, and connectivity.',
    availability: 'On demand, 8am – 10pm',
    icon: 'Wifi',
  },
  {
    name: 'Maintenance & Repairs',
    description: 'Rapid response maintenance team for any villa issue, ensuring zero disruption to your stay.',
    availability: 'On call, 24/7',
    icon: 'Wrench',
  },
];

export const packages = [
  {
    name: 'Essential',
    price: 'Included',
    description: 'The perfect foundation for a seamless and comfortable villa stay.',
    features: [
      'Daily Concierge Access',
      'Daily Housekeeping',
      'Airport Transfer (one way)',
      'Welcome Amenity Package',
      'Beach & Pool Towels',
      'High-Speed WiFi',
    ],
    cta: 'Included with stay',
    highlighted: false,
  },
  {
    name: 'Luxury',
    price: 'From $500/day',
    description: 'Elevate your experience with our most popular curated selection of services.',
    features: [
      'All Essential Package Services',
      'Private Chef (2 meals/day)',
      'Daily Spa Treatment (1hr)',
      'Guided Adventure Tour',
      'Wine & Champagne Welcome',
      'Return Airport Transfers',
    ],
    cta: 'Add to Booking',
    highlighted: true,
  },
  {
    name: 'Premium',
    price: 'From $1,200/day',
    description: 'The ultimate all-inclusive experience, curated for the most discerning travellers.',
    features: [
      'All Luxury Package Services',
      'Private Chef (all meals)',
      'Unlimited Spa Access',
      'Private Driver (full day)',
      'Sunset Catamaran Charter',
      'Dedicated Personal Butler',
    ],
    cta: 'Add to Booking',
    highlighted: false,
  },
];
