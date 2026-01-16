//ecommerce/backend/controllers/productController.js
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Category from "../models/Category.js";

export const getAllProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      priceMin = 0,
      priceMax = 100000,
      category,
      sortField = "createdAt",
      sortOrder = "desc",
    } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // 🔹 Build filter
    const filter = {
      price: {
        $gte: Number(priceMin),
        $lte: Number(priceMax),
      },
    };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    // 🔹 Sorting
    const sort = {
      [sortField]: sortOrder === "desc" ? -1 : 1,
    };

    // ✅ APPLY FILTER HERE
    const products = await Product.find(filter)
      .populate("category", "name")
      .sort(sort)
      .skip(skip)
      .limit(limitNum)
      .lean();

    const totalProducts = await Product.countDocuments(filter);

    res.json({
      products,
      totalProducts,
      currentPage: pageNum,
      totalPages: Math.ceil(totalProducts / limitNum),
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Server error" });
  }
};
export const getPopularProducts = async (req, res) => {
  try {
    // Aggregate to find most sold products
    const popularProducts = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.product",
          totalSold: { $sum: "$items.quantity" },
          productName: { $first: "$items.name" }, // from order (snapshot)
          productImage: { $first: "$items.image" },
          productPrice: { $first: "$items.price" },
        },
      },
      { $sort: { totalSold: -1 } },
      { $limit: 10 }, // Top 10 popular products
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "productDetails",
        },
      },
      { $unwind: "$productDetails" },
      {
        $project: {
          _id: 0,
          productId: "$_id",
          name: "$productName",
          image: "$productImage",
          price: "$productPrice",
          totalSold: 1,
          category: "$productDetails.category",
          createdAt: "$productDetails.createdAt",
        },
      },
      {
        $lookup: {
          from: "categories",
          localField: "category",
          foreignField: "_id",
          as: "categoryInfo",
        },
      },
      { $unwind: "$categoryInfo" },
      {
        $project: {
          name: 1,
          image: 1,
          price: 1,
          totalSold: 1,
          categoryName: "$categoryInfo.name",
          dateAdded: "$createdAt",
        },
      },
      { $sort: { totalSold: -1 } },
    ]);

    res.status(200).json({
      success: true,
      data: popularProducts,
    });
  } catch (error) {
    console.error("Error fetching popular products:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};
export const getSingleProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
      return res.json({ success: false, message: "no product found ! " });
    }

    res.json({ success: true, product });
  } catch (error) {
    console.error("Error fetching single product:", error);
  }
};
export const CreateProduct = async (req, res) => {
try {
  const {} = req.body
} catch (error) {
  
}

}
export const UpdateProduct = async (req, res) => {}
export const DeleteProduct = async (req, res) => {}