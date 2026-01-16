// seedData.js
// Mongoose seed script for your e-commerce database (mobiles, smartphones, video games, consoles, watches & headphones)
// Run this script after connecting to MongoDB and importing your models.

import mongoose from "mongoose";
import User from "./models/User.js";         // Adjust path if needed
import Category from "./models/Category.js"; // Adjust path if needed
import Product from "./models/Product.js";   // Adjust path if needed
import Order from "./models/Order.js";       // Adjust path if needed
import dotenv from "dotenv";

dotenv.config();

// Connect to MongoDB
await mongoose.connect(process.env.MONGO_URI);

// Optional: Clear existing data before seeding
await Promise.all([
  User.deleteMany({}),
  Category.deleteMany({}),
  Product.deleteMany({}),
  Order.deleteMany({})
]);

// 1. Seed Categories (6 categories)
const categories = [
  {
    name: "Smartphones",
    description: "Latest smartphones from top brands with cutting-edge features.",
    image: "https://example.com/images/categories/smartphones.jpg",
  },
  {
    name: "Mobile Accessories",
    description: "Cases, chargers, earphones, screen protectors, and more.",
    image: "https://example.com/images/categories/accessories.jpg",
  },
  {
    name: "Consoles",
    description: "PlayStation, Xbox, Nintendo consoles and bundles.",
    image: "https://example.com/images/categories/consoles.jpg",
  },
  {
    name: "Video Games",
    description: "Popular video games for all major platforms.",
    image: "https://example.com/images/categories/games.jpg",
  },
  {
    name: "Watches",
    description: "Premium smartwatches with health tracking, notifications, and stylish designs.",
    image: "https://static.vecteezy.com/system/resources/thumbnails/028/895/422/small_2x/smart-watch-banner-social-media-post-design-ads-banner-template-free-vector.jpg",
  },
  {
    name: "Headphones",
    description: "High-quality over-ear wireless headphones with noise cancellation and superior sound.",
    image: "https://img.pikbest.com/templates/20250813/wireless-headphone-website-hero-banner-and-landing-page-ui-design_11827161.jpg!bw700",
  },
];

const createdCategories = await Category.insertMany(categories);

// Map category IDs for easy reference
const catIds = {
  smartphones: createdCategories[0]._id,
  accessories: createdCategories[1]._id,
  consoles: createdCategories[2]._id,
  games: createdCategories[3]._id,
  watches: createdCategories[4]._id,
  headphones: createdCategories[5]._id,
};

// 2. Seed Products (5 per category = 30 products)
const products = [
  // Smartphones
  {
    name: "iPhone 16 Pro",
    description: "Latest Apple flagship with A18 Pro chip and advanced camera system.",
    price: 999,
    salePrice: 899,
    discountPercentage: 10,
    stock: 50,
    featured: true,
    onSale: true,
    images: ["https://example.com/products/iphone16pro-1.jpg", "https://example.com/products/iphone16pro-2.jpg"],
    rating: 4.8,
    reviews: 120,
    category: catIds.smartphones,
  },
  {
    name: "Samsung Galaxy S25",
    description: "Premium Android smartphone with stunning AMOLED display.",
    price: 899,
    stock: 75,
    featured: true,
    onSale: false,
    images: ["https://example.com/products/galaxys25-1.jpg"],
    rating: 4.7,
    reviews: 95,
    category: catIds.smartphones,
  },
  {
    name: "Google Pixel 9 Pro",
    description: "Best-in-class camera and pure Android experience.",
    price: 799,
    salePrice: 749,
    discountPercentage: 6,
    stock: 40,
    featured: false,
    onSale: true,
    images: ["https://example.com/products/pixel9pro-1.jpg"],
    rating: 4.6,
    reviews: 80,
    category: catIds.smartphones,
  },
  {
    name: "OnePlus 13",
    description: "High-performance phone with ultra-fast charging.",
    price: 799,
    stock: 60,
    featured: true,
    onSale: false,
    images: ["https://example.com/products/oneplus13-1.jpg"],
    rating: 4.5,
    reviews: 110,
    category: catIds.smartphones,
  },
  {
    name: "Xiaomi 14 Pro",
    description: "Flagship specs at a competitive price with Leica optics.",
    price: 699,
    salePrice: 649,
    discountPercentage: 7,
    stock: 100,
    featured: false,
    onSale: true,
    images: ["https://example.com/products/xiaomi14pro-1.jpg"],
    rating: 4.4,
    reviews: 150,
    category: catIds.smartphones,
  },

  // Mobile Accessories
  {
    name: "Fast Wireless Charger",
    description: "15W Qi-compatible wireless charging pad.",
    price: 49,
    salePrice: 39,
    discountPercentage: 20,
    stock: 200,
    featured: false,
    onSale: true,
    images: ["https://example.com/products/wireless-charger-1.jpg"],
    rating: 4.3,
    reviews: 300,
    category: catIds.accessories,
  },
  {
    name: "Rugged Phone Case",
    description: "Military-grade protection for smartphones.",
    price: 35,
    stock: 500,
    featured: false,
    onSale: false,
    images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzLmltzded_Bi3QlyXJysfy7Fk8_vASyTxkw&s"],
    rating: 4.6,
    reviews: 450,
    category: catIds.accessories,
  },
  {
    name: "Noise-Cancelling Earbuds",
    description: "Premium true wireless earbuds with ANC.",
    price: 149,
    salePrice: 119,
    discountPercentage: 20,
    stock: 150,
    featured: true,
    onSale: true,
    images: ["https://example.com/products/earbuds-1.jpg"],
    rating: 4.7,
    reviews: 200,
    category: catIds.accessories,
  },
  {
    name: "Tempered Glass Screen Protector",
    description: "9H hardness anti-scratch protection.",
    price: 15,
    stock: 1000,
    featured: false,
    onSale: false,
    images: ["https://example.com/products/screen-protector-1.jpg"],
    rating: 4.2,
    reviews: 600,
    category: catIds.accessories,
  },
  {
    name: "20000mAh Power Bank",
    description: "Portable charger with PD fast charging.",
    price: 59,
    salePrice: 49,
    discountPercentage: 17,
    stock: 300,
    featured: true,
    onSale: true,
    images: ["https://example.com/products/powerbank-1.jpg"],
    rating: 4.6,
    reviews: 280,
    category: catIds.accessories,
  },

  // Video Game Consoles
  {
    name: "PlayStation 5 Pro",
    description: "Enhanced PS5 with improved GPU and ray tracing.",
    price: 699,
    stock: 30,
    featured: true,
    onSale: false,
    images: ["https://example.com/products/ps5pro-1.jpg"],
    rating: 4.9,
    reviews: 500,
    category: catIds.consoles,
  },
  {
    name: "Xbox Series X",
    description: "Microsoft's most powerful console.",
    price: 499,
    salePrice: 449,
    discountPercentage: 10,
    stock: 50,
    featured: true,
    onSale: true,
    images: ["https://example.com/products/xboxseriesx-1.jpg"],
    rating: 4.8,
    reviews: 400,
    category: catIds.consoles,
  },
  {
    name: "Nintendo Switch OLED",
    description: "Portable hybrid console with vibrant OLED screen.",
    price: 349,
    stock: 80,
    featured: false,
    onSale: false,
    images: ["https://example.com/products/switcholed-1.jpg"],
    rating: 4.7,
    reviews: 350,
    category: catIds.consoles,
  },
  {
    name: "PlayStation 5 Slim",
    description: "Compact redesign of the PS5.",
    price: 499,
    salePrice: 449,
    discountPercentage: 10,
    stock: 60,
    featured: false,
    onSale: true,
    images: ["https://example.com/products/ps5slim-1.jpg"],
    rating: 4.8,
    reviews: 300,
    category: catIds.consoles,
  },
  {
    name: "Xbox Series S",
    description: "Affordable digital-only next-gen console.",
    price: 299,
    stock: 100,
    featured: false,
    onSale: false,
    images: ["https://example.com/products/xboxseriess-1.jpg"],
    rating: 4.5,
    reviews: 250,
    category: catIds.consoles,
  },

  // Video Games
  {
    name: "The Legend of Zelda: Tears of the Kingdom",
    description: "Epic open-air adventure on Nintendo Switch.",
    price: 69,
    salePrice: 59,
    discountPercentage: 14,
    stock: 120,
    featured: true,
    onSale: true,
    images: ["https://example.com/products/zelda-totk-1.jpg"],
    rating: 4.9,
    reviews: 1000,
    category: catIds.games,
  },
  {
    name: "God of War Ragnarök",
    description: "Brutal action-adventure sequel on PlayStation.",
    price: 69,
    stock: 90,
    featured: true,
    onSale: false,
    images: ["https://example.com/products/gow-ragnarok-1.jpg"],
    rating: 4.8,
    reviews: 800,
    category: catIds.games,
  },
  {
    name: "Call of Duty: Modern Warfare III",
    description: "Intense multiplayer and campaign experience.",
    price: 69,
    salePrice: 49,
    discountPercentage: 29,
    stock: 200,
    featured: false,
    onSale: true,
    images: ["https://example.com/products/cod-mw3-1.jpg"],
    rating: 4.2,
    reviews: 600,
    category: catIds.games,
  },
  {
    name: "Elden Ring",
    description: "Challenging open-world action RPG.",
    price: 59,
    stock: 150,
    featured: true,
    onSale: false,
    images: ["https://example.com/products/eldenring-1.jpg"],
    rating: 4.9,
    reviews: 1200,
    category: catIds.games,
  },
  {
    name: "Grand Theft Auto V",
    description: "Timeless open-world classic.",
    price: 39,
    salePrice: 19,
    discountPercentage: 51,
    stock: 300,
    featured: false,
    onSale: true,
    images: ["https://example.com/products/gtav-1.jpg"],
    rating: 4.7,
    reviews: 2000,
    category: catIds.games,
  },

  // Watches
  {
    name: "Apple Watch Series 10",
    description: "The thinnest and most advanced Apple Watch with sleep apnea detection and fast charging.",
    price: 399,
    salePrice: 379,
    discountPercentage: 5,
    stock: 80,
    featured: true,
    onSale: true,
    images: [
      "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/article/Apple-Watch-Series-10-lineup-240909_big.jpg.large.jpg",
      "https://article.images.consumerreports.org/image/upload/w_652,f_auto,q_auto,ar_16:9,c_lfill/v1727104879/prod/content/dam/CRO-Images-2024/Electronics/CR-Electronics-InlineHero-Apple-10-Watch-Review-0924",
      "https://www.apple.com/newsroom/images/2024/09/introducing-apple-watch-series-10/tile/Apple-Watch-Series-10-hero-240909-lp.jpg.landing-big_2x.jpg"
    ],
    rating: 4.8,
    reviews: 250,
    category: catIds.watches,
  },
  {
    name: "Samsung Galaxy Watch 7",
    description: "Advanced health insights with AI-powered energy score and Galaxy ecosystem integration.",
    price: 329,
    stock: 100,
    featured: true,
    onSale: false,
    images: [
      "https://image-us.samsung.com/us/galaxy-watch7/gallery/07072024/Watch7_Design_and_Color_Story-Gallery-800x600.jpg?$product-details-jpg$",
      "https://sm.pcmag.com/pcmag_me/review/s/samsung-ga/samsung-galaxy-watch-7_xae1.jpg"
    ],
    rating: 4.6,
    reviews: 180,
    category: catIds.watches,
  },
  {
    name: "Garmin Fenix 8",
    description: "Premium multisport GPS smartwatch with AMOLED display and advanced training features.",
    price: 999,
    salePrice: 949,
    discountPercentage: 5,
    stock: 40,
    featured: true,
    onSale: true,
    images: [
      "https://cdn.fleetfeet.com/productFull/products/010-02904-10_1.jpg",
      "https://www.garmin.com/en-US/newsroom/wp-content/uploads/2024/08/fenix-8-hero-image-for-newsroom.jpeg"
    ],
    rating: 4.9,
    reviews: 120,
    category: catIds.watches,
  },
  {
    name: "Fitbit Sense 2",
    description: "Advanced health smartwatch with stress management, EDA sensor, and built-in GPS.",
    price: 249,
    stock: 150,
    featured: false,
    onSale: false,
    images: [
      "https://content.abt.com/image.php/Fitbit-Sense-2-Platinum-Lunar-White-Health-Fitness-Smartwatch-FB521SRWT-US.jpg?image=/images/products/BDP_Images/Fitbit-Sense-2-Platinum-Lunar-White-Health-Fitness-Smartwatch-FB521SRWT-US.jpg&canvas=1&width=750&height=550"
    ],
    rating: 4.4,
    reviews: 300,
    category: catIds.watches,
  },
  {
    name: "Google Pixel Watch 3",
    description: "Sleek design with advanced Fitbit health tracking and Google AI features.",
    price: 349,
    salePrice: 319,
    discountPercentage: 9,
    stock: 90,
    featured: false,
    onSale: true,
    images: ["https://example.com/products/pixel-watch-3.jpg"],
    rating: 4.5,
    reviews: 140,
    category: catIds.watches,
  },

  // Headphones
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise cancellation with exceptional sound quality and 30-hour battery.",
    price: 399,
    salePrice: 349,
    discountPercentage: 13,
    stock: 120,
    featured: true,
    onSale: true,
    images: [
      "https://content.abt.com/image.php/Sony-Black-WH-1000XM5-Noise-Canceling-Headphones-WH1000XM5B-Side-Angled.jpg?image=/images/products/BDP_Images/Sony-Black-WH-1000XM5-Noise-Canceling-Headphones-WH1000XM5B-Side-Angled.jpg&canvas=1&width=750&height=550",
      "https://cdn.mos.cms.futurecdn.net/LaM4xHqeVEorNnR6MbW4d5.jpg",
      "https://www.bhphotovideo.com/images/fb/sony_wh1000xm5_s_wh_1000xm5_noise_canceling_wireless_over_ear_1706394.jpg"
    ],
    rating: 4.8,
    reviews: 800,
    category: catIds.headphones,
  },
  {
    name: "Bose QuietComfort Ultra",
    description: "Immersive audio with CustomTune technology and world-class noise cancellation.",
    price: 429,
    stock: 80,
    featured: true,
    onSale: false,
    images: [
      "https://m.media-amazon.com/images/S/aplus-media-library-service-media/ba371d8f-b8f0-4c2e-b27f-c2fd3e12764c.__CR0,0,300,225_PT0_SX300_V1___.png",
      "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/24844791/BoseQCUltra.jpg?quality=90&strip=all&crop=0.018089725036177%2C0%2C99.963820549928%2C100&w=2400"
    ],
    rating: 4.7,
    reviews: 450,
    category: catIds.headphones,
  },
  {
    name: "Apple AirPods Max",
    description: "Premium over-ear headphones with active noise cancellation and spatial audio.",
    price: 549,
    salePrice: 499,
    discountPercentage: 9,
    stock: 60,
    featured: true,
    onSale: true,
    images: [
      "https://content.abt.com/image.php/apple-noise-cancelling-over-ear-MWW53AMA-front-angled.jpg?image=/images/products/BDP_Images/apple-noise-cancelling-over-ear-MWW53AMA-front-angled.jpg&canvas=1&width=750&height=550",
      "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/og-airpods-max-202409?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1724144125817"
    ],
    rating: 4.6,
    reviews: 600,
    category: catIds.headphones,
  },
  {
    name: "Sennheiser Momentum 4",
    description: "Adaptive noise cancellation with outstanding sound and 60-hour battery life.",
    price: 379,
    stock: 100,
    featured: false,
    onSale: false,
    images: [
      "https://content.abt.com/image.php/Sennheiser-MOMENTUM-4-Black-ANC-Headphones-M4AEBT-BK-Packaging.jpg?image=/images/products/BDP_Images/Sennheiser-MOMENTUM-4-Black-ANC-Headphones-M4AEBT-BK-Packaging.jpg&canvas=1&width=750&height=550",
      "https://www.moon-audio.com/cdn/shop/files/sennheiser-momentum-4-main-10__16501.1674669732.1280.1280.jpg?v=1720792798&width=1200"
    ],
    rating: 4.7,
    reviews: 350,
    category: catIds.headphones,
  },
  {
    name: "Beats Studio Pro",
    description: "Personalized spatial audio with active noise cancelling and up to 40-hour battery.",
    price: 349,
    salePrice: 299,
    discountPercentage: 14,
    stock: 150,
    featured: false,
    onSale: true,
    images: [
      "https://www.beatsbydre.com/content/dam/beats-support/global/images/product-hero/support-studiopro-hero.png.large.2x.png"
    ],
    rating: 4.5,
    reviews: 500,
    category: catIds.headphones,
  },
];

const createdProducts = await Product.insertMany(products);

// 3. Seed Users
const users = [
  {
    name: "Admin User",
    email: "admin@ecommerce.com",
    password: "admin123",
    role: "admin",
    phone: "123-456-7890",
    address: "123 Admin St, City, Country",
  },
  {
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    role: "user",
    phone: "987-654-3210",
    address: "456 User Ave, City, Country",
  },
];

const createdUsers = await User.insertMany(users);

// 4. Seed a Sample Order
const sampleOrder = {
  user: createdUsers[1]._id,
  items: [
    {
      product: createdProducts[0]._id, // iPhone 16 Pro
      name: createdProducts[0].name,
      image: createdProducts[0].images[0],
      price: createdProducts[0].salePrice || createdProducts[0].price,
      quantity: 1,
    },
    {
      product: createdProducts[6]._id, // Rugged Phone Case
      name: createdProducts[6].name,
      image: createdProducts[6].images[0],
      price: createdProducts[6].price,
      quantity: 2,
    },
  ],
  shippingAddress: {
    street: "789 Sample Road",
    city: "New York",
    state: "NY",
    country: "USA",
    zipCode: "10001",
  },
  paymentMethod: "Credit Card",
  paymentStatus: "paid",
  status: "delivered",
  totalAmount: (createdProducts[0].salePrice || createdProducts[0].price) + (createdProducts[6].price * 2),
};

await Order.create(sampleOrder);

console.log("Seed data inserted successfully!");
console.log(`Categories: ${createdCategories.length}`);
console.log(`Products: ${createdProducts.length}`);
console.log(`Users: ${createdUsers.length}`);
console.log(`Sample Order: 1`);

await mongoose.disconnect();