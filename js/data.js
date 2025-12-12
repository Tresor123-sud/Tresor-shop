// Product Data - 30 Premium Products (FCFA Currency)
const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    slug: "premium-wireless-headphones",
    category: "Electronics",
    categorySlug: "electronics",
    price: 179990,
    comparePrice: 239990,
    salePrice: true,
    discount: 25,
    description:
      "High-quality wireless headphones with noise cancellation and premium sound. Perfect for music lovers and professionals.",
    image: "images/products/product-1.jpg",
    images: ["images/products/product-1.jpg"],
    rating: 4.5,
    reviewCount: 128,
    stock: 45,
    sku: "WH-001",
    featured: true,
    isNew: false,
    specifications: {
      "Battery Life": "30 hours",
      Connectivity: "Bluetooth 5.0",
      Weight: "250g",
      Color: "Matte Black",
    },
    reviews: [
      { rating: 5, comment: "Excellent sound quality!" },
      { rating: 4, comment: "Great battery life" },
    ],
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    slug: "smart-fitness-watch",
    category: "Electronics",
    categorySlug: "electronics",
    price: 119990,
    comparePrice: null,
    salePrice: false,
    discount: 0,
    description:
      "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring and GPS.",
    image: "images/products/product-2.jpg",
    images: ["images/products/product-2.jpg"],
    rating: 4.8,
    reviewCount: 256,
    stock: 30,
    sku: "SW-002",
    featured: true,
    isNew: true,
    specifications: {
      Display: "1.4 inch AMOLED",
      Battery: "7 days",
      "Water Resistance": "5ATM",
      Sensors: "Heart rate, SpO2, GPS",
    },
    reviews: [],
  },
  {
    id: 3,
    name: "Designer Leather Backpack",
    slug: "designer-leather-backpack",
    category: "Fashion",
    categorySlug: "fashion",
    price: 95990,
    comparePrice: 119990,
    salePrice: true,
    discount: 20,
    description:
      "Stylish and durable genuine leather backpack perfect for everyday use and travel.",
    image: "images/products/product-3.jpg",
    images: ["images/products/product-3.jpg"],
    rating: 4.3,
    reviewCount: 89,
    stock: 20,
    sku: "BP-003",
    featured: false,
    isNew: false,
    specifications: {
      Material: "Genuine Leather",
      Capacity: "20L",
      "Laptop Size": "15 inch",
      Color: "Brown",
    },
    reviews: [],
  },
  {
    id: 4,
    name: "Ultra-Soft Yoga Mat",
    slug: "ultra-soft-yoga-mat",
    category: "Sports",
    categorySlug: "sports",
    price: 29990,
    comparePrice: 47990,
    salePrice: true,
    discount: 37,
    description:
      "Premium quality yoga mat with excellent cushioning and grip for safe practice.",
    image: "images/products/product-4.jpg",
    images: ["images/products/product-4.jpg"],
    rating: 4.7,
    reviewCount: 203,
    stock: 50,
    sku: "YM-004",
    featured: true,
    isNew: false,
    specifications: {
      Material: "TPE",
      Length: "183cm",
      Thickness: "6mm",
      Color: "Purple",
    },
    reviews: [],
  },
  {
    id: 5,
    name: "Organic Green Tea Collection",
    slug: "organic-green-tea-collection",
    category: "Grocery",
    categorySlug: "grocery",
    price: 14990,
    comparePrice: null,
    salePrice: false,
    discount: 0,
    description:
      "Premium selection of organic green teas from around the world.",
    image: "images/products/product-5.jpg",
    images: ["images/products/product-5.jpg"],
    rating: 4.6,
    reviewCount: 78,
    stock: 100,
    sku: "GT-005",
    featured: false,
    isNew: false,
    specifications: {
      Quantity: "50 sachets",
      Origin: "Various",
      Type: "Loose Leaf",
      Flavor: "Pure Green",
    },
    reviews: [],
  },
  {
    id: 6,
    name: "Smart Home Controller Hub",
    slug: "smart-home-controller",
    category: "Electronics",
    categorySlug: "electronics",
    price: 77990,
    comparePrice: 101990,
    salePrice: true,
    discount: 23,
    description:
      "Central hub to control all your smart home devices with voice commands.",
    image: "images/products/product-6.jpg",
    images: ["images/products/product-6.jpg"],
    rating: 4.4,
    reviewCount: 156,
    stock: 35,
    sku: "HC-006",
    featured: true,
    isNew: true,
    specifications: {
      Compatibility: "All major platforms",
      Range: "100ft",
      Connectivity: "WiFi 6",
      "Voice Control": "Yes",
    },
    reviews: [],
  },
  {
    id: 7,
    name: "Professional Camera Tripod",
    slug: "professional-camera-tripod",
    category: "Electronics",
    categorySlug: "electronics",
    price: 53990,
    comparePrice: 77990,
    salePrice: true,
    discount: 30,
    description:
      "Lightweight aluminum tripod perfect for photography and videography.",
    image: "images/products/product-7.jpg",
    images: ["images/products/product-7.jpg"],
    rating: 4.5,
    reviewCount: 134,
    stock: 42,
    sku: "CT-007",
    featured: false,
    isNew: false,
    specifications: {
      Material: "Aluminum",
      "Max Height": "200cm",
      "Load Capacity": "15kg",
      Weight: "1.2kg",
    },
    reviews: [],
  },
  {
    id: 8,
    name: "Silk Pillowcase Set",
    slug: "silk-pillowcase-set",
    category: "Home & Garden",
    categorySlug: "home-garden",
    price: 29990,
    comparePrice: 41990,
    salePrice: true,
    discount: 28,
    description:
      "Luxurious silk pillowcase set for better sleep quality and skin health.",
    image: "images/products/product-8.jpg",
    images: ["images/products/product-8.jpg"],
    rating: 4.7,
    reviewCount: 189,
    stock: 55,
    sku: "PC-008",
    featured: true,
    isNew: false,
    specifications: {
      Material: "100% Mulberry Silk",
      Count: "2 pillowcases",
      Size: "Standard",
      Color: "White",
    },
    reviews: [],
  },
  {
    id: 9,
    name: "Stainless Steel Water Bottle",
    slug: "stainless-steel-water-bottle",
    category: "Sports",
    categorySlug: "sports",
    price: 20990,
    comparePrice: 29990,
    salePrice: true,
    discount: 30,
    description:
      "Insulated water bottle keeping drinks cold for 24 hours or hot for 12 hours.",
    image: "images/products/product-9.jpg",
    images: ["images/products/product-9.jpg"],
    rating: 4.6,
    reviewCount: 211,
    stock: 60,
    sku: "WB-009",
    featured: false,
    isNew: false,
    specifications: {
      Capacity: "1L",
      Material: "Stainless Steel",
      Insulation: "Double-wall",
      Color: "Black",
    },
    reviews: [],
  },
  {
    id: 10,
    name: "Bestselling Novel Collection",
    slug: "bestselling-novel-collection",
    category: "Books",
    categorySlug: "books",
    price: 23990,
    comparePrice: 35990,
    salePrice: true,
    discount: 33,
    description: "Bundle of 3 bestselling novels in excellent condition.",
    image: "images/products/product-10.jpg",
    images: ["images/products/product-10.jpg"],
    rating: 4.8,
    reviewCount: 145,
    stock: 70,
    sku: "BK-010",
    featured: false,
    isNew: false,
    specifications: {
      Format: "Paperback",
      Pages: "1200 total",
      Language: "English",
      Bundle: "3 books",
    },
    reviews: [],
  },
  {
    id: 11,
    name: "Electric Coffee Grinder",
    slug: "electric-coffee-grinder",
    category: "Home & Garden",
    categorySlug: "home-garden",
    price: 47990,
    comparePrice: 71990,
    salePrice: true,
    discount: 33,
    description:
      "Precision electric grinder for perfect coffee consistency every time.",
    image: "images/products/product-11.jpg",
    images: ["images/products/product-11.jpg"],
    rating: 4.5,
    reviewCount: 98,
    stock: 25,
    sku: "CG-011",
    featured: true,
    isNew: true,
    specifications: {
      Power: "110W",
      Settings: "15 Grind levels",
      Capacity: "120g",
      Color: "Silver",
    },
    reviews: [],
  },
  {
    id: 12,
    name: "Running Performance Shoes",
    slug: "running-performance-shoes",
    category: "Fashion",
    categorySlug: "fashion",
    price: 83990,
    comparePrice: 119990,
    salePrice: true,
    discount: 30,
    description:
      "Lightweight running shoes with superior cushioning and breathability.",
    image: "images/products/product-12.jpg",
    images: ["images/products/product-12.jpg"],
    rating: 4.4,
    reviewCount: 167,
    stock: 40,
    sku: "SH-012",
    featured: true,
    isNew: false,
    specifications: {
      Material: "Mesh & Synthetic",
      Cushioning: "Gel Technology",
      Weight: "280g",
      Sizes: "All available",
    },
    reviews: [],
  },
  {
    id: 13,
    name: "Portable Bluetooth Speaker",
    slug: "portable-bluetooth-speaker",
    category: "Electronics",
    categorySlug: "electronics",
    price: 47990,
    comparePrice: 71990,
    salePrice: true,
    discount: 33,
    description:
      "Waterproof portable speaker with 360-degree sound and 20-hour battery.",
    image: "images/products/product-13.jpg",
    images: ["images/products/product-13.jpg"],
    rating: 4.6,
    reviewCount: 234,
    stock: 38,
    sku: "SP-013",
    featured: false,
    isNew: false,
    specifications: {
      Power: "30W",
      Battery: "20 hours",
      Waterproof: "IPX7",
      Color: "Blue",
    },
    reviews: [],
  },
  {
    id: 14,
    name: "Bamboo Desk Organizer",
    slug: "bamboo-desk-organizer",
    category: "Home & Garden",
    categorySlug: "home-garden",
    price: 17990,
    comparePrice: 29990,
    salePrice: true,
    discount: 40,
    description:
      "Eco-friendly bamboo organizer to keep your desk tidy and stylish.",
    image: "images/products/product-14.jpg",
    images: ["images/products/product-14.jpg"],
    rating: 4.7,
    reviewCount: 145,
    stock: 80,
    sku: "DO-014",
    featured: false,
    isNew: false,
    specifications: {
      Material: "Bamboo",
      Compartments: "5",
      "Eco-friendly": "Yes",
      Color: "Natural",
    },
    reviews: [],
  },
  {
    id: 15,
    name: "Graphite Drawing Pencil Set",
    slug: "graphite-drawing-pencil-set",
    category: "Art & Supplies",
    categorySlug: "art-supplies",
    price: 20990,
    comparePrice: 32990,
    salePrice: true,
    discount: 36,
    description:
      "Professional-grade pencil set with 24 graphite pencils of different hardness.",
    image: "images/products/product-15.jpg",
    images: ["images/products/product-15.jpg"],
    rating: 4.8,
    reviewCount: 112,
    stock: 65,
    sku: "PN-015",
    featured: true,
    isNew: false,
    specifications: {
      Count: "24 pencils",
      Grades: "2H to 8B",
      Material: "High-quality graphite",
      Professional: "Yes",
    },
    reviews: [],
  },
  {
    id: 16,
    name: "Cozy Wool Sweater",
    slug: "cozy-wool-sweater",
    category: "Fashion",
    categorySlug: "fashion",
    price: 53990,
    comparePrice: 83990,
    salePrice: true,
    discount: 35,
    description: "Warm and comfortable wool sweater perfect for any season.",
    image: "images/products/product-16.jpg",
    images: ["images/products/product-16.jpg"],
    rating: 4.5,
    reviewCount: 178,
    stock: 32,
    sku: "SW-016",
    featured: false,
    isNew: false,
    specifications: {
      Material: "100% Wool",
      Knit: "Cable Knit",
      Sizes: "XS to XL",
      Color: "Charcoal",
    },
    reviews: [],
  },
  {
    id: 17,
    name: "USB-C Power Bank 30000mAh",
    slug: "usb-c-power-bank",
    category: "Electronics",
    categorySlug: "electronics",
    price: 35990,
    comparePrice: 53990,
    salePrice: true,
    discount: 33,
    description:
      "Fast-charging power bank with massive capacity for all your devices.",
    image: "images/products/product-17.jpg",
    images: ["images/products/product-17.jpg"],
    rating: 4.7,
    reviewCount: 289,
    stock: 50,
    sku: "PB-017",
    featured: true,
    isNew: true,
    specifications: {
      Capacity: "30000mAh",
      Charging: "USB-C & USB-A",
      Output: "65W",
      Devices: "Fast charge 3 devices",
    },
    reviews: [],
  },
  {
    id: 18,
    name: "Natural Herbal Skincare Kit",
    slug: "natural-herbal-skincare-kit",
    category: "Beauty",
    categorySlug: "beauty",
    price: 38990,
    comparePrice: 59990,
    salePrice: true,
    discount: 35,
    description:
      "Complete skincare kit with natural herbs for glowing, healthy skin.",
    image: "images/products/product-18.jpg",
    images: ["images/products/product-18.jpg"],
    rating: 4.6,
    reviewCount: 156,
    stock: 40,
    sku: "SK-018",
    featured: false,
    isNew: true,
    specifications: {
      Items: "5 products",
      Natural: "100% organic",
      "Skin types": "All types",
      "Cruelty-free": "Yes",
    },
    reviews: [],
  },
  {
    id: 19,
    name: "Lightweight Camping Tent",
    slug: "lightweight-camping-tent",
    category: "Sports",
    categorySlug: "sports",
    price: 71990,
    comparePrice: 107990,
    salePrice: true,
    discount: 33,
    description:
      "Easy-to-set-up camping tent perfect for backpacking and outdoor adventures.",
    image: "images/products/product-19.jpg",
    images: ["images/products/product-19.jpg"],
    rating: 4.4,
    reviewCount: 134,
    stock: 28,
    sku: "TE-019",
    featured: true,
    isNew: false,
    specifications: {
      Capacity: "2-person",
      Weight: "2.5kg",
      Waterproof: "Yes",
      "Setup time": "5 minutes",
    },
    reviews: [],
  },
  {
    id: 20,
    name: "Literary Classics Box Set",
    slug: "literary-classics-box-set",
    category: "Books",
    categorySlug: "books",
    price: 53990,
    comparePrice: 83990,
    salePrice: true,
    discount: 35,
    description:
      "Timeless collection of 6 literary classics in a beautiful hardcover box set.",
    image: "images/products/product-20.jpg",
    images: ["images/products/product-20.jpg"],
    rating: 4.9,
    reviewCount: 234,
    stock: 55,
    sku: "BX-020",
    featured: true,
    isNew: false,
    specifications: {
      Books: "6 classics",
      Format: "Hardcover",
      Pages: "2100 total",
      Collectible: "Limited edition",
    },
    reviews: [],
  },
  {
    id: 21,
    name: "4K Webcam Pro",
    slug: "4k-webcam-pro",
    category: "Electronics",
    categorySlug: "electronics",
    price: 65990,
    comparePrice: 95990,
    salePrice: true,
    discount: 31,
    description:
      "Professional 4K webcam with advanced autofocus and crystal clear audio.",
    image: "images/products/product-21.jpg",
    images: ["images/products/product-21.jpg"],
    rating: 4.7,
    reviewCount: 112,
    stock: 25,
    sku: "WC-021",
    featured: true,
    isNew: true,
    specifications: {
      Resolution: "4K Ultra HD",
      "Auto Focus": "Yes",
      Microphone: "Dual array",
      "Field of View": "90 degrees",
    },
    reviews: [],
  },
  {
    id: 22,
    name: "Premium Gel Memory Foam Pillow",
    slug: "premium-gel-memory-foam-pillow",
    category: "Home & Garden",
    categorySlug: "home-garden",
    price: 35990,
    comparePrice: 53990,
    salePrice: true,
    discount: 33,
    description:
      "Cooling gel memory foam pillow for optimal support and comfort.",
    image: "images/products/product-22.jpg",
    images: ["images/products/product-22.jpg"],
    rating: 4.6,
    reviewCount: 167,
    stock: 45,
    sku: "PL-022",
    featured: false,
    isNew: true,
    specifications: {
      Material: "Memory Foam with Gel",
      Height: "5 inch",
      Cooling: "Advanced gel technology",
      Hypoallergenic: "Yes",
    },
    reviews: [],
  },
  {
    id: 23,
    name: "Wireless Charging Station",
    slug: "wireless-charging-station",
    category: "Electronics",
    categorySlug: "electronics",
    price: 23990,
    comparePrice: 35990,
    salePrice: true,
    discount: 33,
    description:
      "Multi-device wireless charging pad for phones, earbuds, and smartwatches.",
    image: "images/products/product-23.jpg",
    images: ["images/products/product-23.jpg"],
    rating: 4.8,
    reviewCount: 198,
    stock: 52,
    sku: "WG-023",
    featured: true,
    isNew: false,
    specifications: {
      Devices: "3 simultaneous",
      "Fast Charging": "15W",
      Material: "Aluminum",
      Safety: "CE certified",
    },
    reviews: [],
  },
  {
    id: 24,
    name: "Vintage Leather Messenger Bag",
    slug: "vintage-leather-messenger-bag",
    category: "Fashion",
    categorySlug: "fashion",
    price: 107990,
    comparePrice: 149990,
    salePrice: true,
    discount: 28,
    description: "Timeless vintage leather messenger bag for work and travel.",
    image: "images/products/product-24.jpg",
    images: ["images/products/product-24.jpg"],
    rating: 4.9,
    reviewCount: 89,
    stock: 18,
    sku: "MB-024",
    featured: true,
    isNew: false,
    specifications: {
      Material: "Full Grain Leather",
      Capacity: "18L",
      Compartments: "Multiple",
      Style: "Vintage",
    },
    reviews: [],
  },
  {
    id: 25,
    name: "Smart Air Purifier",
    slug: "smart-air-purifier",
    category: "Electronics",
    categorySlug: "electronics",
    price: 89990,
    comparePrice: 131990,
    salePrice: true,
    discount: 32,
    description:
      "IoT-enabled air purifier with HEPA filter and air quality monitoring.",
    image: "images/products/product-25.jpg",
    images: ["images/products/product-25.jpg"],
    rating: 4.7,
    reviewCount: 145,
    stock: 22,
    sku: "AP-025",
    featured: false,
    isNew: true,
    specifications: {
      "Filter Type": "HEPA H13",
      Coverage: "600 sq ft",
      "Smart Control": "Yes",
      "Noise Level": "24dB",
    },
    reviews: [],
  },
  {
    id: 26,
    name: "Professional Makeup Brush Set",
    slug: "professional-makeup-brush-set",
    category: "Beauty",
    categorySlug: "beauty",
    price: 23990,
    comparePrice: 38990,
    salePrice: true,
    discount: 38,
    description:
      "Complete set of 24 professional makeup brushes with carrying case.",
    image: "images/products/product-26.jpg",
    images: ["images/products/product-26.jpg"],
    rating: 4.8,
    reviewCount: 201,
    stock: 38,
    sku: "MB-026",
    featured: true,
    isNew: false,
    specifications: {
      Count: "24 brushes",
      Material: "Synthetic & Natural",
      Case: "Professional carrying case",
      Quality: "Premium grade",
    },
    reviews: [],
  },
  {
    id: 27,
    name: "Ergonomic Gaming Chair",
    slug: "ergonomic-gaming-chair",
    category: "Home & Garden",
    categorySlug: "home-garden",
    price: 149990,
    comparePrice: 209990,
    salePrice: true,
    discount: 28,
    description:
      "Premium ergonomic gaming chair with lumbar support and premium materials.",
    image: "images/products/product-27.jpg",
    images: ["images/products/product-27.jpg"],
    rating: 4.6,
    reviewCount: 134,
    stock: 15,
    sku: "GC-027",
    featured: false,
    isNew: true,
    specifications: {
      Material: "Premium PU Leather",
      "Lumbar Support": "Adjustable",
      "Seat Height": "Adjustable",
      "Maximum Load": "150kg",
    },
    reviews: [],
  },
  {
    id: 28,
    name: "Portable Folding Keyboard",
    slug: "portable-folding-keyboard",
    category: "Electronics",
    categorySlug: "electronics",
    price: 17990,
    comparePrice: 26990,
    salePrice: true,
    discount: 33,
    description:
      "Ultra-portable Bluetooth keyboard that folds for easy travel.",
    image: "images/products/product-28.jpg",
    images: ["images/products/product-28.jpg"],
    rating: 4.5,
    reviewCount: 178,
    stock: 48,
    sku: "KB-028",
    featured: false,
    isNew: false,
    specifications: {
      Type: "Bluetooth Foldable",
      "Battery Life": "60 hours",
      Compatibility: "All devices",
      Weight: "200g",
    },
    reviews: [],
  },
  {
    id: 29,
    name: "Natural Bamboo Cutting Board",
    slug: "natural-bamboo-cutting-board",
    category: "Home & Garden",
    categorySlug: "home-garden",
    price: 11990,
    comparePrice: 17990,
    salePrice: true,
    discount: 33,
    description:
      "Eco-friendly bamboo cutting board with juice groove and handles.",
    image: "images/products/product-29.jpg",
    images: ["images/products/product-29.jpg"],
    rating: 4.7,
    reviewCount: 92,
    stock: 75,
    sku: "CB-029",
    featured: false,
    isNew: false,
    specifications: {
      Material: "100% Bamboo",
      Size: "Large 15x10 inch",
      Features: "Juice groove",
      "Eco-friendly": "Yes",
    },
    reviews: [],
  },
  {
    id: 30,
    name: "Smartwatch Fitness Band Pro",
    slug: "smartwatch-fitness-band-pro",
    category: "Electronics",
    categorySlug: "electronics",
    price: 74990,
    comparePrice: 107990,
    salePrice: true,
    discount: 30,
    description:
      "Advanced fitness band with all-day heart rate monitoring and sleep tracking.",
    image: "images/products/product-30.jpg",
    images: ["images/products/product-30.jpg"],
    rating: 4.8,
    reviewCount: 267,
    stock: 35,
    sku: "FB-030",
    featured: true,
    isNew: true,
    specifications: {
      Display: "AMOLED 1.3 inch",
      "Heart Rate": "Continuous monitoring",
      "Sleep Tracking": "Advanced AI",
      "Water Resistance": "10ATM",
    },
    reviews: [],
  },
  {
    id: 31,
    name: "iPhone 15 Pro Max",
    slug: "iphone-15-pro-max",
    category: "Electronics",
    categorySlug: "electronics",
    price: 899990,
    comparePrice: 999990,
    salePrice: true,
    discount: 10,
    description:
      "Premium flagship iPhone with advanced camera system, powerful A17 Pro chip, and stunning titanium design.",
    image: "images/products/phone-iphone-15-pro-max.svg",
    images: ["images/products/phone-iphone-15-pro-max.svg"],
    rating: 4.9,
    reviewCount: 523,
    stock: 25,
    sku: "IP-15PM",
    featured: true,
    isNew: true,
    specifications: {
      Display: "6.7 inch Super Retina XDR",
      Processor: "Apple A17 Pro",
      Camera: "48MP Main + 12MP Ultra Wide + 12MP 5x Telephoto",
      Battery: "4,685 mAh - 29 hours",
      RAM: "8GB",
      Storage: "256GB / 512GB / 1TB",
      OS: "iOS 17",
      Color: "Titanium (Natural, Black, Blue, White)",
    },
    reviews: [
      { rating: 5, comment: "Best iPhone ever made! Camera is incredible." },
      { rating: 5, comment: "Titanium design feels premium and durable." },
    ],
  },
  {
    id: 32,
    name: "iPhone 15",
    slug: "iphone-15",
    category: "Electronics",
    categorySlug: "electronics",
    price: 599990,
    comparePrice: 699990,
    salePrice: true,
    discount: 14,
    description:
      "Powerful iPhone with vibrant display, dual camera system, and long-lasting battery.",
    image: "images/products/phone-iphone-15.svg",
    images: ["images/products/phone-iphone-15.svg"],
    rating: 4.8,
    reviewCount: 432,
    stock: 40,
    sku: "IP-15",
    featured: true,
    isNew: true,
    specifications: {
      Display: "6.1 inch Liquid Retina",
      Processor: "Apple A16 Bionic",
      Camera: "12MP Main + 12MP Ultra Wide",
      Battery: "3,349 mAh - 20 hours",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB",
      OS: "iOS 17",
      Color: "Black, White, Pink, Blue, Yellow",
    },
    reviews: [],
  },
  {
    id: 33,
    name: "iPhone 14 Pro",
    slug: "iphone-14-pro",
    category: "Electronics",
    categorySlug: "electronics",
    price: 449990,
    comparePrice: 549990,
    salePrice: true,
    discount: 18,
    description:
      "Professional-grade iPhone with Dynamic Island, ProMotion display, and pro camera system.",
    image: "images/products/phone-iphone-14-pro.svg",
    images: ["images/products/phone-iphone-14-pro.svg"],
    rating: 4.7,
    reviewCount: 389,
    stock: 30,
    sku: "IP-14P",
    featured: false,
    isNew: false,
    specifications: {
      Display: "6.1 inch ProMotion 120Hz",
      Processor: "Apple A16 Bionic",
      Camera: "48MP Main + 12MP Ultra Wide + 12MP 3x Telephoto",
      Battery: "3,200 mAh - 16 hours",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB / 1TB",
      OS: "iOS 16",
      Color: "Gold, Silver, Space Gray, Deep Purple",
    },
    reviews: [],
  },
  {
    id: 34,
    name: "iPhone 13",
    slug: "iphone-13",
    category: "Electronics",
    categorySlug: "electronics",
    price: 349990,
    comparePrice: 449990,
    salePrice: true,
    discount: 22,
    description:
      "Reliable iPhone with excellent performance, great camera, and all-day battery.",
    image: "images/products/phone-iphone-13.svg",
    images: ["images/products/phone-iphone-13.svg"],
    rating: 4.6,
    reviewCount: 267,
    stock: 35,
    sku: "IP-13",
    featured: false,
    isNew: false,
    specifications: {
      Display: "6.1 inch Liquid Retina",
      Processor: "Apple A15 Bionic",
      Camera: "12MP Main + 12MP Ultra Wide",
      Battery: "3,240 mAh - 19 hours",
      RAM: "4GB",
      Storage: "128GB / 256GB / 512GB",
      OS: "iOS 16",
      Color: "Pink, Blue, Midnight, Starlight, Red",
    },
    reviews: [],
  },
  {
    id: 35,
    name: "iPhone SE 3rd Generation",
    slug: "iphone-se-3rd-gen",
    category: "Electronics",
    categorySlug: "electronics",
    price: 199990,
    comparePrice: 249990,
    salePrice: true,
    discount: 20,
    description:
      "Affordable iPhone with classic design, 5G connectivity, and powerful processor.",
    image: "images/products/phone-iphone-se-3.svg",
    images: ["images/products/phone-iphone-se-3.svg"],
    rating: 4.5,
    reviewCount: 198,
    stock: 50,
    sku: "IP-SE3",
    featured: false,
    isNew: false,
    specifications: {
      Display: "4.7 inch Retina",
      Processor: "Apple A15 Bionic",
      Camera: "12MP Single",
      Battery: "2,423 mAh - 15 hours",
      RAM: "3GB",
      Storage: "64GB / 128GB / 256GB",
      OS: "iOS 16",
      Color: "Midnight, Starlight, Red",
    },
    reviews: [],
  },
  {
    id: 36,
    name: "Samsung Galaxy S24 Ultra",
    slug: "samsung-galaxy-s24-ultra",
    category: "Electronics",
    categorySlug: "electronics",
    price: 999990,
    comparePrice: 1099990,
    salePrice: true,
    discount: 9,
    description:
      "Ultimate Android flagship with advanced AI features, stunning AMOLED display, and versatile cameras.",
    image: "images/products/phone-samsung-s24-ultra.svg",
    images: ["images/products/phone-samsung-s24-ultra.svg"],
    rating: 4.9,
    reviewCount: 456,
    stock: 20,
    sku: "SAM-S24U",
    featured: true,
    isNew: true,
    specifications: {
      Display: "6.8 inch Dynamic AMOLED 2X 120Hz",
      Processor: "Snapdragon 8 Gen 3 Leading Version",
      Camera: "200MP Main + 50MP Ultra Wide + 10MP 3x + 10MP 5x Telephoto",
      Battery: "5,000 mAh - 30 hours",
      RAM: "12GB / 16GB",
      Storage: "256GB / 512GB",
      OS: "Android 14",
      Color: "Titanium Gray, Titanium Black, Titanium Violet, Titanium Yellow",
    },
    reviews: [
      { rating: 5, comment: "AI features are game-changing!" },
      { rating: 5, comment: "Best display on any smartphone." },
    ],
  },
  {
    id: 37,
    name: "Samsung Galaxy S24",
    slug: "samsung-galaxy-s24",
    category: "Electronics",
    categorySlug: "electronics",
    price: 699990,
    comparePrice: 799990,
    salePrice: true,
    discount: 12,
    description:
      "Flagship Android phone with advanced AI processing, excellent camera system, and sleek design.",
    image: "images/products/phone-samsung-s24.svg",
    images: ["images/products/phone-samsung-s24.svg"],
    rating: 4.8,
    reviewCount: 378,
    stock: 35,
    sku: "SAM-S24",
    featured: true,
    isNew: true,
    specifications: {
      Display: "6.2 inch Dynamic AMOLED 2X 120Hz",
      Processor: "Snapdragon 8 Gen 3",
      Camera: "50MP Main + 12MP Ultra Wide + 50MP 3x Telephoto",
      Battery: "4,000 mAh - 27 hours",
      RAM: "8GB / 12GB",
      Storage: "256GB / 512GB",
      OS: "Android 14",
      Color: "Onyx, Marble, Cobalt, Amber",
    },
    reviews: [],
  },
  {
    id: 38,
    name: "Google Pixel 8 Pro",
    slug: "google-pixel-8-pro",
    category: "Electronics",
    categorySlug: "electronics",
    price: 749990,
    comparePrice: 849990,
    salePrice: true,
    discount: 12,
    description:
      "Google's flagship with pure Android experience, Pixel-exclusive features, and computational photography.",
    image: "images/products/phone-google-pixel-8-pro.svg",
    images: ["images/products/phone-google-pixel-8-pro.svg"],
    rating: 4.8,
    reviewCount: 312,
    stock: 28,
    sku: "GGL-P8PRO",
    featured: true,
    isNew: true,
    specifications: {
      Display: "6.7 inch OLED 120Hz",
      Processor: "Google Tensor G3",
      Camera: "50MP Main + 48MP Ultra Wide + 48MP 5x Telephoto",
      Battery: "5,150 mAh - 28 hours",
      RAM: "12GB",
      Storage: "128GB / 256GB / 512GB",
      OS: "Android 14",
      Color: "Obsidian, Porcelain, Bay",
    },
    reviews: [],
  },
  {
    id: 39,
    name: "OnePlus 12",
    slug: "oneplus-12",
    category: "Electronics",
    categorySlug: "electronics",
    price: 599990,
    comparePrice: 699990,
    salePrice: true,
    discount: 14,
    description:
      "High-performance Android phone with ultra-fast processor, smooth display, and rapid charging.",
    image: "images/products/phone-oneplus-12.svg",
    images: ["images/products/phone-oneplus-12.svg"],
    rating: 4.7,
    reviewCount: 289,
    stock: 32,
    sku: "OP-12",
    featured: false,
    isNew: true,
    specifications: {
      Display: "6.7 inch AMOLED 120Hz",
      Processor: "Snapdragon 8 Gen 3 Leading Version",
      Camera: "50MP Main + 48MP Ultra Wide + 48MP 3.2x Telephoto",
      Battery: "5,400 mAh - 48 hours (100W charge)",
      RAM: "12GB / 16GB",
      Storage: "256GB / 512GB",
      OS: "OxygenOS 14 (Android 14)",
      Color: "Silky Black, Radiant Silver",
    },
    reviews: [],
  },
  {
    id: 40,
    name: "Xiaomi 14 Ultra",
    slug: "xiaomi-14-ultra",
    category: "Electronics",
    categorySlug: "electronics",
    price: 649990,
    comparePrice: 749990,
    salePrice: true,
    discount: 13,
    description:
      "Premium Android phone with professional-grade camera system and exceptional performance.",
    image: "images/products/phone-xiaomi-14-ultra.svg",
    images: ["images/products/phone-xiaomi-14-ultra.svg"],
    rating: 4.7,
    reviewCount: 234,
    stock: 26,
    sku: "XIM-14U",
    featured: false,
    isNew: true,
    specifications: {
      Display: "6.73 inch AMOLED 120Hz",
      Processor: "Snapdragon 8 Gen 3",
      Camera: "50MP Main + 50MP Ultra Wide + 50MP 3.2x + 50MP 5x (Leica)",
      Battery: "5,300 mAh - 29 hours (90W charge)",
      RAM: "16GB",
      Storage: "512GB",
      OS: "HyperOS (Android 14)",
      Color: "Black, White, Gray, Bronze",
    },
    reviews: [],
  },
];

// Categories Data
const categories = [
  {
    id: 1,
    name: "Electronics",
    slug: "electronics",
    icon: "📱",
    image: "images/categories/electronics.jpg",
    productCount: 55,
    description: "Latest gadgets and devices",
  },
  {
    id: 2,
    name: "Fashion",
    slug: "fashion",
    icon: "👕",
    image: "images/categories/fashion.jpg",
    productCount: 78,
    description: "Trending styles and apparel",
  },
  {
    id: 3,
    name: "Home & Garden",
    slug: "home-garden",
    icon: "🏠",
    image: "images/categories/home-garden.jpg",
    productCount: 34,
    description: "Home improvement & lifestyle",
  },
  {
    id: 4,
    name: "Sports",
    slug: "sports",
    icon: "⚽",
    image: "images/categories/sports.jpg",
    productCount: 56,
    description: "Fitness & outdoor gear",
  },
  {
    id: 5,
    name: "Books",
    slug: "books",
    icon: "📚",
    image: "images/categories/books.jpg",
    productCount: 89,
    description: "Educational & entertainment",
  },
  {
    id: 6,
    name: "Beauty",
    slug: "beauty",
    icon: "💄",
    image: "images/categories/beauty.jpg",
    productCount: 56,
    description: "Skincare & cosmetics",
  },
  {
    id: 7,
    name: "Grocery",
    slug: "grocery",
    icon: "🛒",
    image: "images/categories/grocery.jpg",
    productCount: 120,
    description: "Food & beverages",
  },
  {
    id: 8,
    name: "Art & Supplies",
    slug: "art-supplies",
    icon: "🎨",
    image: "images/categories/art.jpg",
    productCount: 45,
    description: "Creative tools & materials",
  },
];

// Special Deals & Flash Sales
const flashSales = [
  {
    id: 1,
    title: "Weekend Flash Sale",
    description: "Up to 40% off selected electronics",
    discount: 40,
    endTime: new Date(Date.now() + 48 * 60 * 60 * 1000),
    featured: true,
  },
  {
    id: 2,
    title: "Fashion Week Special",
    description: "Exclusive discounts on fashion items",
    discount: 35,
    endTime: new Date(Date.now() + 72 * 60 * 60 * 1000),
    featured: true,
  },
  {
    id: 3,
    title: "Summer Outdoor Sale",
    description: "Save big on sports & outdoor gear",
    discount: 30,
    endTime: new Date(Date.now() + 96 * 60 * 60 * 1000),
    featured: false,
  },
];

// User Preferences & Settings
let userSettings = {
  currency: "FCFA",
  language: "en",
  notifications: true,
  emailUpdates: true,
  theme: "light",
  viewPreference: "grid",
  itemsPerPage: 12,
};

// User Mock Data
let users = [
  {
    id: 1,
    email: "demo@tresors.com",
    password: "demo123",
    firstName: "Demo",
    lastName: "User",
    phone: "+1234567890",
    preferences: userSettings,
  },
];

// Orders Mock Data
let orders = [];

// Helper Functions - With Error Handling
function getProductById(id) {
  try {
    if (!id || Number.isNaN(Number(id))) return null;
    const numId = Number.parseInt(id);
    const product = (products || []).find((p) => p?.id === numId);
    return product || null;
  } catch (error) {
    console.error("Get product error:", error);
    return null;
  }
}

function getProductsByCategory(categorySlug) {
  try {
    if (!categorySlug) return [];
    return (products || []).filter((p) => p?.categorySlug === categorySlug);
  } catch (error) {
    console.error("Get products by category error:", error);
    return [];
  }
}

function getFeaturedProducts() {
  try {
    return (products || []).filter((p) => p?.featured === true);
  } catch (error) {
    console.error("Get featured products error:", error);
    return [];
  }
}

function getNewProducts() {
  try {
    return (products || []).filter((p) => p?.isNew === true).slice(0, 8);
  } catch (error) {
    console.error("Get new products error:", error);
    return [];
  }
}

function getSaleProducts() {
  try {
    return (products || []).filter((p) => p?.salePrice === true).slice(0, 8);
  } catch (error) {
    console.error("Get sale products error:", error);
    return [];
  }
}

function getCategoryBySlug(slug) {
  try {
    if (!slug) return null;
    const category = (categories || []).find((c) => c?.slug === slug);
    return category || null;
  } catch (error) {
    console.error("Get category error:", error);
    return null;
  }
}

function searchProducts(query) {
  try {
    if (!query || typeof query !== "string") return [];
    const lowerQuery = query.toLowerCase().trim();
    return (products || []).filter(
      (p) =>
        (p?.name || "").toLowerCase().includes(lowerQuery) ||
        (p?.description || "").toLowerCase().includes(lowerQuery) ||
        (p?.category || "").toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    console.error("Search products error:", error);
    return [];
  }
}

function filterProducts(filters) {
  try {
    if (!filters) return products;

    let filtered = [...(products || [])];

    if (filters.category) {
      filtered = filtered.filter((p) => p?.categorySlug === filters.category);
    }

    if (filters.minPrice && !Number.isNaN(Number(filters.minPrice))) {
      filtered = filtered.filter(
        (p) => (p?.price || 0) >= Number(filters.minPrice)
      );
    }

    if (filters.maxPrice && !Number.isNaN(Number(filters.maxPrice))) {
      filtered = filtered.filter(
        (p) => (p?.price || 0) <= Number(filters.maxPrice)
      );
    }

    if (filters.minRating && !Number.isNaN(Number(filters.minRating))) {
      filtered = filtered.filter(
        (p) => (p?.rating || 0) >= Number(filters.minRating)
      );
    }

    if (filters.search && typeof filters.search === "string") {
      const lowerQuery = filters.search.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          (p?.name || "").toLowerCase().includes(lowerQuery) ||
          (p?.description || "").toLowerCase().includes(lowerQuery)
      );
    }

    if (filters.onSale) {
      filtered = filtered.filter((p) => p?.salePrice === true);
    }

    if (filters.isNew) {
      filtered = filtered.filter((p) => p?.isNew === true);
    }

    if (filters.inStock) {
      filtered = filtered.filter((p) => (p?.stock || 0) > 0);
    }

    return filtered;
  } catch (error) {
    console.error("Filter products error:", error);
    return products;
  }
}

function sortProducts(productsArray, sortBy) {
  try {
    if (!productsArray || !Array.isArray(productsArray)) return [];

    const sorted = [...productsArray];

    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => (a?.price || 0) - (b?.price || 0));
      case "price-high":
        return sorted.sort((a, b) => (b?.price || 0) - (a?.price || 0));
      case "rating":
        return sorted.sort((a, b) => (b?.rating || 0) - (a?.rating || 0));
      case "newest":
        return sorted.sort((a, b) => (b?.id || 0) - (a?.id || 0));
      case "popular":
        return sorted.sort(
          (a, b) => (b?.reviewCount || 0) - (a?.reviewCount || 0)
        );
      case "discount":
        return sorted.sort((a, b) => (b?.discount || 0) - (a?.discount || 0));
      case "featured":
      default:
        return sorted.sort(
          (a, b) => (b?.featured ? 1 : 0) - (a?.featured ? 1 : 0)
        );
    }
  } catch (error) {
    console.error("Sort products error:", error);
    return productsArray;
  }
}

function formatCurrency(amount) {
  try {
    const num = Number(amount);
    if (amount === null || amount === undefined || Number.isNaN(num)) {
      return "0 FCFA";
    }
    return `${Math.round(num).toLocaleString("en-US")} FCFA`;
  } catch (error) {
    console.error("Format currency error:", error);
    return "0 FCFA";
  }
}

function getCurrencySymbol() {
  return "FCFA";
}
