//ecommerce/backend/models/Product.js
import mongoose from "mongoose";

/*
  Product Schema
  Matches provided BSON structure
*/
const productSchema = new mongoose.Schema(
  {
    // Product name
    name: {
      type: String,
      required: true,
      trim: true,
    },
   
    brand: {
      type: String,
      trim: true,
      index: true,
    },
    // Product description
    description: {
      type: String,
      required: true,
    },

    // Product price
    price: {
      type: Number,
      required: true,
    },

    // Sale price (nullable)
    salePrice: {
      type: Number,
      default: null,
    },

    // Discount percentage (nullable)
    discountPercentage: {
      type: Number,
      default: null,
    },

    // Product stock quantity
    stock: {
      type: Number,
      required: true,
    },

    // Featured product flag
    featured: {
      type: Boolean,
      required: true,
      default: false,
    },

    // On sale flag
    onSale: {
      type: Boolean,
      required: true,
      default: false,
    },

    // Product images
    images: {
      type: [String],
      required: true,
    },

    // Product rating (int or double)
    rating: {
      type: Number,
      required: true,
      default: 0,
    },

    // Total reviews count
    reviews: {
      type: Number,
      required: true,
      default: 0,
    },

    // Category reference
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    countryOfOrigin: {
      type: String,
      trim: true,
      enum: [
        "China",
        "India",
        "United States",
        "Indonesia",
        "Pakistan",
        "Brazil",
        "Nigeria",
        "Bangladesh",
        "Russia",
        "Japan",
        "Mexico",
        "Philippines",
        "Egypt",
        "Vietnam",
        "Ethiopia",
        "DR Congo",
        "Iran",
        "Turkey",
        "Germany",
        "France",
        "Other",
      ],
      default: null,
    },

    // NEW: Release Date
    releaseDate: {
      type: Date,
      default: null,
    },

    // UPDATED: Specifications (already good, just confirming)
    specifications: [
      {
        label: {
          type: String,
          required: [true, "Specification label is required"],
          trim: true,
        },
        value: {
          type: String,
          required: [true, "Specification value is required"],
          trim: true,
        },
      },
    ],
    // NEW: Stock Status (enum for controlled values)
    stockStatus: {
      type: String,
      enum: ["in-stock", "unavailable", "to-be-announced"],
      default: "in-stock",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Product", productSchema);
