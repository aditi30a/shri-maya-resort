export const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "919999999999";

export const heroImage =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2200&q=85";

export const demoPackages = [
  {
    _id: "silver",
    title: "Silver Wedding Package",
    subtitle: "Elegant ceremonies for intimate celebrations",
    price: 249000,
    guestCapacity: "Up to 150 guests",
    decorations: "Fresh floral mandap, aisle styling, and welcome signage",
    catering: "Multi-cuisine buffet with live chaat and dessert counters",
    photography: "Traditional photography and 4-hour cinematic coverage",
    eventManagement: "Dedicated coordinator, vendor timeline, and guest flow",
    features: ["Poolside mehendi setup", "Welcome drinks", "Basic sound and lighting", "Bride and groom suite"],
    images: [{ url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80" }]
  },
  {
    _id: "gold",
    title: "Gold Wedding Package",
    subtitle: "A refined destination wedding weekend",
    price: 499000,
    guestCapacity: "Up to 300 guests",
    decorations: "Theme decor, royal stage, floral installations, entry passage",
    catering: "Premium buffet, live grills, mocktail bar, and regional sweets",
    photography: "Candid photography, drone shots, and wedding trailer",
    eventManagement: "End-to-end planning for haldi, mehendi, sangeet, and pheras",
    features: ["Two-day event plan", "Luxury room block", "DJ and dance floor", "Guest hospitality desk"],
    images: [{ url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=80" }]
  },
  {
    _id: "royal",
    title: "Royal Luxury Wedding Package",
    subtitle: "Signature palace-style destination wedding",
    price: 999000,
    guestCapacity: "Up to 600 guests",
    decorations: "Grand floral architecture, royal varmala stage, luxury lounges",
    catering: "Curated chef menus, international counters, and premium hospitality",
    photography: "Full cinematic crew, drone, reels team, and premium album",
    eventManagement: "Luxury wedding concierge, artist management, and RSVP support",
    features: ["Fireworks entry", "Live performers", "Designer decor concept", "Complete destination wedding management"],
    images: [{ url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80" }],
    isFeatured: true
  }
];

export const demoEvents = [
  ["Weddings", "Destination weddings with garden, poolside, and banquet experiences.", "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80"],
  ["Corporate Events", "Board meetings, conferences, award nights, and executive retreats.", "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80"],
  ["Birthday Parties", "Stylish indoor and outdoor birthday celebrations for every age.", "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80"],
  ["Engagement Ceremonies", "Elegant ring ceremonies with premium decor and hospitality.", "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80"],
  ["Pool Parties", "Private poolside music, food, mocktails, and resort service.", "https://images.unsplash.com/photo-1505236732171-72a5b19c4981?auto=format&fit=crop&w=1200&q=80"],
  ["Family Gatherings", "Warm, comfortable spaces for reunions, anniversaries, and rituals.", "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=80"]
].map(([title, description, url], index) => ({
  _id: title,
  title,
  description,
  category: title,
  images: [{ url }],
  highlights: ["Custom menus", "Decor planning", "Dedicated coordinator"],
  sortOrder: index
}));

export const demoRooms = [
  {
    _id: "suite",
    name: "Royal Suite",
    description: "A spacious suite with refined royal-blue interiors, private lounge, and garden views.",
    pricePerNight: 9500,
    capacity: "2 adults + 1 child",
    amenities: ["King bed", "Breakfast", "Wi-Fi", "Garden view", "Premium bath"],
    availableRooms: 6,
    images: [{ url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80" }]
  },
  {
    _id: "deluxe",
    name: "Luxury Deluxe Room",
    description: "Comfort-led premium rooms for wedding guests and weekend stays.",
    pricePerNight: 6200,
    capacity: "2 adults",
    amenities: ["Queen bed", "Breakfast", "Wi-Fi", "Smart TV", "Room service"],
    availableRooms: 18,
    images: [{ url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80" }]
  },
  {
    _id: "family",
    name: "Family Villa",
    description: "Private villa-style stay with multiple beds and a calm outdoor sit-out.",
    pricePerNight: 14500,
    capacity: "4 adults",
    amenities: ["Two bedrooms", "Living room", "Breakfast", "Private sit-out", "Mini bar"],
    availableRooms: 4,
    images: [{ url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80" }]
  }
];

export const demoGallery = [
  ["Royal mandap", "weddings", "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=80"],
  ["Poolside evening", "resort", "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80"],
  ["Luxury room", "rooms", "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"],
  ["Banquet decor", "events", "https://images.unsplash.com/photo-1519167758481-83f29c9c0d9b?auto=format&fit=crop&w=900&q=80"],
  ["Dining setup", "dining", "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80"],
  ["Destination wedding", "weddings", "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80"]
].map(([title, category, url]) => ({ _id: title, title, category, image: { url, alt: title } }));

export const demoTestimonials = [
  {
    _id: "t1",
    name: "Ananya & Rohan",
    occasion: "Royal wedding",
    quote: "The team turned our wedding into a graceful destination celebration. Every guest felt personally looked after.",
    rating: 5
  },
  {
    _id: "t2",
    name: "Mehta Family",
    occasion: "Family gathering",
    quote: "Beautiful rooms, calm ambience, and superb food. SHRI MAYA RESORT felt premium from arrival to checkout.",
    rating: 5
  },
  {
    _id: "t3",
    name: "Aarav Events Co.",
    occasion: "Corporate retreat",
    quote: "A polished venue with reliable coordination. The banquet and lawn transition worked perfectly.",
    rating: 5
  }
];

export const demoHome = {
  heroTitle: "SHRI MAYA RESORT",
  heroSubtitle: "A royal destination for weddings, celebrations, and peaceful luxury stays.",
  heroImage,
  weddingPromoTitle: "Destination weddings with palace-like grace",
  weddingPromoText: "From intimate pheras to grand royal receptions, our planning team shapes every ritual, guest moment, and evening celebration with calm precision.",
  highlights: [
    { value: "600+", label: "Guest capacity", text: "Grand lawns and banquet spaces" },
    { value: "28", label: "Premium rooms", text: "Suites and family stays" },
    { value: "12+", label: "Event formats", text: "Weddings, socials, retreats" },
    { value: "4.9", label: "Guest rating", text: "Hospitality-led service" }
  ],
  faqs: [
    { question: "Do you host destination weddings?", answer: "Yes, we offer complete destination wedding planning, guest stay support, decor, catering, and event coordination." },
    { question: "Can packages be customized?", answer: "Every package can be adjusted for guest count, decor style, catering preferences, rooms, and entertainment." },
    { question: "How do inquiries work?", answer: "Submit a form and you will be redirected to WhatsApp with your details ready to send to our team." }
  ]
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value || 0);

export const imageOf = (item) => item?.images?.[0]?.url || item?.image?.url || heroImage;
