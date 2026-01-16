// ecommerce/backend/SeedOrder.js

import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Product from "./models/Product.js";
import Order from "./models/Order.js";

dotenv.config();

// EXACT statuses used in your getAdminStats controller
const orderStatuses = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",  // ← British spelling to match controller
];

const paymentMethods = ["Cash on Delivery", "Online Payment", "Card Payment"];

const paymentStatusMap = {
  pending: "Pending",
  confirmed: "Paid",
  shipped: "Paid",
  delivered: "Paid",
  cancelled: "Failed",
};

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const randomDate = (daysBack = 180) => {
  const now = new Date();
  const past = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000);
  return new Date(past.getTime() + Math.random() * (now.getTime() - past.getTime()));
};

const seedOrders = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding orders...");

    await Order.deleteMany({});
    console.log("Existing orders cleared.");

    const users = await User.find();
    if (users.length === 0) throw new Error("No users found. Seed users first.");

    const products = await Product.find();
    if (products.length === 0) throw new Error("No products found. Seed products first.");

    const orders = [];
    const totalOrders = 100; // Good number for visible stats

    for (let i = 0; i < totalOrders; i++) {
      const user = users[randomInt(0, users.length - 1)];

      const numItems = randomInt(1, 5);
      const selectedProducts = [...products]
        .sort(() => 0.5 - Math.random())
        .slice(0, numItems);

      const orderItems = [];
      let totalAmount = 0;

      for (const product of selectedProducts) {
        const quantity = randomInt(1, 3);
        const price = product.salePrice && Math.random() > 0.3 
          ? product.salePrice 
          : product.price;

        orderItems.push({
          product: product._id,
          name: product.name,
          image: product.images[0] || "",
          price,
          quantity,
        });

        totalAmount += price * quantity;
      }

      const status = orderStatuses[randomInt(0, orderStatuses.length - 1)];
      const paymentMethod = paymentMethods[randomInt(0, paymentMethods.length - 1)];
      const paymentStatus = paymentStatusMap[status] || "Pending";

      const cities = ["Karachi", "Lahore", "Islamabad", "Faisalabad", "Rawalpindi"];
      const streets = ["Main Blvd", "Gulberg", "DHA Phase", "Johar Town", "Bahria Town"];

      const shippingAddress = {
        street: `${randomInt(1, 200)} ${streets[randomInt(0, streets.length - 1)]}`,
        city: cities[randomInt(0, cities.length - 1)],
        state: "Punjab",
        country: "Pakistan",
        zipCode: randomInt(10000, 99999).toString(),
      };

      orders.push({
        user: user._id,
        items: orderItems,
        shippingAddress,
        paymentMethod,
        paymentStatus,
        status, // ← Matches controller exactly
        totalAmount: Number(totalAmount.toFixed(2)),
        createdAt: randomDate(180),
        updatedAt: new Date(),
      });
    }

    await Order.insertMany(orders);
    console.log(`Successfully seeded ${totalOrders} orders with correct statuses!`);

    // Show distribution
    const stats = await Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    console.log("Order Status Distribution:");
    stats.forEach(s => console.log(`  ${s._id}: ${s.count}`));

    await mongoose.disconnect();
    console.log("Disconnected.");
  } catch (error) {
    console.error("Error seeding orders:", error.message);
    process.exit(1);
  }
};

seedOrders();