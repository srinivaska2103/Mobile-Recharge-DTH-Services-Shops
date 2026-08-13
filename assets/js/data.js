// NexRecharge Real-World Static Data Library

const OPERATORS_DATA = {
  mobile: [
    {
      id: "jio",
      name: "Jio",
      logo: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="#0A2885"/><path d="M9.5 7.5h2v6.5a2 2 0 0 1-4 0v-1h2v1a0.5 0.5 0 0 0 1 0V7.5zm4 0h2v9h-2v-9zM12 4.5a7.5 7.5 0 1 0 7.5 7.5A7.5 7.5 0 0 0 12 4.5zm2.5 10a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z" fill="#fff"/></svg>`,
      type: "mobile"
    },
    {
      id: "airtel",
      name: "Airtel",
      logo: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z" fill="#E11900"/></svg>`,
      type: "mobile"
    },
    {
      id: "vi",
      name: "Vi (Vodafone Idea)",
      logo: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" fill="#C9002B"/><path d="M11 11h2v3h-2z" fill="#FFD700"/></svg>`,
      type: "mobile"
    },
    {
      id: "bsnl",
      name: "BSNL",
      logo: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5L6.5 13l1.41-1.41L11 14.67l6.09-6.09L18.5 10 11 17.5z" fill="#0054A6"/></svg>`,
      type: "mobile"
    }
  ],
  dth: [
    {
      id: "tataplay",
      name: "Tata Play",
      logo: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="#8E24AA"/></svg>`,
      type: "dth"
    },
    {
      id: "dishtv",
      name: "Dish TV",
      logo: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="#E65100"/></svg>`,
      type: "dth"
    },
    {
      id: "sundirect",
      name: "Sun Direct",
      logo: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="#FFD600"/></svg>`,
      type: "dth"
    },
    {
      id: "d2h",
      name: "d2h (Videocon)",
      logo: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="#000000"/></svg>`,
      type: "dth"
    }
  ]
};

const RECHARGE_PLANS = {
  jio: [
    { id: "j1", price: 299, category: "unlimited", validity: "28 Days", data: "1.5 GB/Day", details: "Unlimited Voice & 100 SMS/Day. High-speed 5G data included.", popular: true },
    { id: "j2", price: 349, category: "unlimited", validity: "28 Days", data: "2.0 GB/Day", details: "Unlimited Voice & 100 SMS/Day. Access to JioCinema, JioTV, JioCloud.", popular: false },
    { id: "j3", price: 749, category: "unlimited", validity: "90 Days", data: "2.0 GB/Day", details: "Best-selling plan for quarterly recharge. Unlimited Voice calls.", popular: true },
    { id: "j4", price: 1029, category: "ott", validity: "84 Days", data: "2.0 GB/Day", details: "Includes Prime Video Mobile Edition & Disney+ Hotstar Mobile subscription.", popular: true },
    { id: "j5", price: 151, category: "data", validity: "Active Plan", data: "15 GB total", details: "Data addon pack. Speeds reduced to 64 Kbps after limit.", popular: false },
    { id: "j6", price: 10, category: "talktime", validity: "Unlimited", data: "N/A", details: "Rs. 7.47 Talktime balance for international calls.", popular: false }
  ],
  airtel: [
    { id: "a1", price: 359, category: "unlimited", validity: "28 Days", data: "2.0 GB/Day", details: "Unlimited Calling + 100 SMS/Day. Free Airtel Xstream play access.", popular: true },
    { id: "a2", price: 479, category: "unlimited", validity: "56 Days", data: "1.5 GB/Day", details: "Truly Unlimited Voice, 100 SMS/day. Apollo 24/7 Circle benefits.", popular: false },
    { id: "a3", price: 839, category: "ott", validity: "84 Days", data: "2.0 GB/Day", details: "Includes Disney+ Hotstar & Airtel Xstream Premium benefits.", popular: true },
    { id: "a4", price: 2999, category: "unlimited", validity: "365 Days", data: "2.0 GB/Day", details: "Annual subscription pack. Unlimited calling and SMS benefits.", popular: true },
    { id: "a5", price: 98, category: "data", validity: "Active Plan", data: "5 GB total", details: "Data booster plan. Works on top of your existing plan.", popular: false }
  ],
  vi: [
    { id: "v1", price: 299, category: "unlimited", validity: "28 Days", data: "1.5 GB/Day", details: "Binge All Night (12AM-6AM unlimited data) & Weekend Data Rollover.", popular: true },
    { id: "v2", price: 479, category: "unlimited", validity: "56 Days", data: "1.5 GB/Day", details: "Unlimited Voice + Data Rollover + Vi movies & TV app access.", popular: false },
    { id: "v3", price: 901, category: "ott", validity: "70 Days", data: "3.0 GB/Day", details: "Includes Disney+ Hotstar Mobile for 1 Year. Hero Unlimited benefits.", popular: true },
    { id: "v4", price: 82, category: "data", validity: "28 Days", data: "4 GB total", details: "SonyLIV Mobile subscription for 28 days + 4GB high speed data.", popular: false }
  ],
  bsnl: [
    { id: "b1", price: 107, category: "talktime", validity: "35 Days", data: "3 GB total", details: "Plan Extension Pack. 200 minutes voice calls included.", popular: true },
    { id: "b2", price: 197, category: "unlimited", validity: "70 Days", data: "2.0 GB/Day", details: "Unlimited Calls for first 18 days. Popular validity plan.", popular: true },
    { id: "b3", price: 397, category: "unlimited", validity: "150 Days", data: "2.0 GB/Day", details: "Long validity plan. Free calls and data for first 30 days.", popular: false },
    { id: "b4", price: 599, category: "unlimited", validity: "84 Days", data: "3.0 GB/Day", details: "Truly Unlimited Calls, 100 SMS/day + Free BSNL Tunes & Zing.", popular: false }
  ],
  tataplay: [
    { id: "t1", price: 220, category: "unlimited", validity: "30 Days", data: "150 Channels", details: "Hindi Starter Pack. Includes all major Hindi entertainment and news.", popular: true },
    { id: "t2", price: 360, category: "unlimited", validity: "30 Days", data: "230 Channels", details: "Hindi Family Sports HD. Includes Star Sports, Sony Sports, and movies.", popular: true },
    { id: "t3", price: 650, category: "ott", validity: "30 Days", data: "350 Channels + OTT", details: "Premium HD Pack + Tata Play Binge (Netflix Basic, Hotstar, ZEE5).", popular: true }
  ],
  dishtv: [
    { id: "d1", price: 180, category: "unlimited", validity: "30 Days", data: "120 Channels", details: "Swagat Pack. Affordable basic TV entertainment package.", popular: true },
    { id: "d2", price: 310, category: "unlimited", validity: "30 Days", data: "190 Channels", details: "Super Family Pack. Full entertainment, sports, and kids selection.", popular: false },
    { id: "d3", price: 490, category: "unlimited", validity: "30 Days", data: "270 Channels", details: "Maximum Sports HD Pack. All HD channels for high-definition streaming.", popular: true }
  ],
  sundirect: [
    { id: "s1", price: 150, category: "unlimited", validity: "30 Days", data: "100 Channels", details: "South Joy Pack. Regional channels for regional audiences.", popular: true },
    { id: "s2", price: 260, category: "unlimited", validity: "30 Days", data: "160 Channels", details: "South Cinema Sports Pack. Ultimate movie and sports package.", popular: true }
  ],
  d2h: [
    { id: "h1", price: 195, category: "unlimited", validity: "30 Days", data: "115 Channels", details: "Value Combo Pack. Practical options for daily home viewing.", popular: true },
    { id: "h2", price: 340, category: "unlimited", validity: "30 Days", data: "210 Channels", details: "Celebration Combo HD. High definition regional plus national packs.", popular: false }
  ]
};

const TESTIMONIALS = [
  {
    name: "Arjun Sharma",
    role: "Retailer & Shop Owner",
    location: "New Delhi",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
    rating: 5,
    text: "Using NexRecharge has boosted my retail store revenues by 35%. Transaction commissions are settled instantly, and customers get their confirmation SMS in less than 3 seconds."
  },
  {
    name: "Sneha Patel",
    role: "IT Professional",
    location: "Mumbai",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
    rating: 5,
    text: "I set my family's DTH and Mobile recharges on autopay here. The customer support team is extremely helpful, and I have never faced a failed transaction in over a year."
  },
  {
    name: "Vikram Malhotra",
    role: "Distributor partner",
    location: "Bengaluru",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
    rating: 5,
    text: "The portal's UI is beautiful and simple. The DTH book-service booking form lets me arrange support technicians for clients in minutes. Truly a professional digital company."
  }
];

const FAQS_DATA = [
  {
    category: "recharge",
    question: "How long does it take for a mobile or DTH recharge to reflect?",
    answer: "Almost instantly! Over 99% of our transactions are completed and credited to your mobile operator or DTH account within 2 to 5 seconds. You will receive an immediate SMS confirmation."
  },
  {
    category: "payments",
    question: "What payment options are accepted on NexRecharge?",
    answer: "We support a wide variety of payment modes including UPI (Google Pay, PhonePe, Paytm, BHIM), Net Banking (SBI, HDFC, ICICI, etc.), Debit/Credit Cards (Visa, RuPay, MasterCard), and NexRecharge Wallet."
  },
  {
    category: "refund",
    question: "What happens if my transaction fails but money gets deducted?",
    answer: "Rest assured, your money is completely safe. For failed transactions, an automatic refund is triggered. The amount is usually credited back to your original payment source or UPI wallet within 2-24 hours."
  },
  {
    category: "operators",
    question: "Can I recharge my DTH plan when it has already expired?",
    answer: "Yes, you can recharge your expired DTH plan anytime. The DTH connection will usually reactivate within 10-15 minutes after the payment is verified by the operator."
  },
  {
    category: "offers",
    question: "Do you offer scratch cards or cashback on first recharges?",
    answer: "Absolutely! New users get up to 5% cashback on their first three recharges. Check the offers section on the dashboard for scratch cards, coupons, and seasonal discounts."
  }
];

// Curated high quality imagery for the whole site.
// No placeholders allowed, so we map real professional photography links.
const IMAGES = {
  heroHome: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80", // Phone showing app
  heroHome2: "https://images.unsplash.com/photo-1593789198777-f29bc259780e?auto=format&fit=crop&w=800&q=80", // Family watching TV / DTH reference
  aboutHero: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", // Team collaborating
  servicesHero: "https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=800&q=80", // Digital checkout/dashboard
  plansHero: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80", // Checking phone screen
  pricingHero: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80", // Financial analysis
  contactHero: "https://images.unsplash.com/photo-1521791136368-1a8682707636?auto=format&fit=crop&w=800&q=80", // Customer support agent
  rechargeHero: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=800&q=80", // QR Code scan terminal
  retailShop: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80", // Retail payment counter
  whyUsCard: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80", // Modern support desks
  gallery: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1593789198777-f29bc259780e?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1521791136368-1a8682707636?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1552581230-c015914626b1?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1553871372-74c53bc85b3f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1478860126073-c36c8ac1d5b0?auto=format&fit=crop&w=400&q=80"
  ]
};
