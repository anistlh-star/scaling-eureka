// ecommerce/backend/controllers/adminController.js
import Order from "../models/Order.js";
import User from "../models/User.js";

export const getAdminStats = async (req, res) => {
  try {
    // 1. Total Users
    const totalUsers = await User.countDocuments({});

    // 2. Single aggregation for all order stats
    const [orderStats] = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: "$totalAmount" },
          totalItemsSold: { $sum: { $sum: "$items.quantity" } },

          // Count by status (will be 0 if no documents match)
          pending: {
            $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] },
          },
          confirmed: {
            $sum: { $cond: [{ $eq: ["$status", "confirmed"] }, 1, 0] },
          },
          shipped: {
            $sum: { $cond: [{ $eq: ["$status", "shipped"] }, 1, 0] },
          },
          delivered: {
            $sum: { $cond: [{ $eq: ["$status", "delivered"] }, 1, 0] },
          },
          cancelled: {
            $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] },
          },
        },
      },
      {
        $project: {
          _id: 0,
          totalOrders: { $ifNull: ["$totalOrders", 0] },
          totalRevenue: { $ifNull: ["$totalRevenue", 0] },
          totalItemsSold: { $ifNull: ["$totalItemsSold", 0] },

          pendingOrders: { $ifNull: ["$pending", 0] },
          confirmedOrders: { $ifNull: ["$confirmed", 0] },
          shippedOrders: { $ifNull: ["$shipped", 0] },
          deliveredOrders: { $ifNull: ["$delivered", 0] },
          cancelledOrders: { $ifNull: ["$cancelled", 0] },

          // Derived fields
          inProgressOrders: {
            $add: ["$pending", "$confirmed", "$shipped"],
          },
          completedOrders: {
            $add: ["$delivered", "$cancelled", "$completed"],
          },

          // Success Rate: delivered / totalOrders (excluding cancelled optional)
          successRate: {
            $cond: [
              { $eq: ["$totalOrders", 0] },
              0,
              {
                $round: [
                  {
                    $multiply: [
                      { $divide: ["$delivered", "$totalOrders"] },
                      100,
                    ],
                  },
                  0,
                ],
              },
            ],
          },
        },
      },
    ]);

    // If no orders exist, orderStats will be undefined → fallback to zeros
    const stats = orderStats || {
      totalOrders: 0,
      totalRevenue: 0,
      totalItemsSold: 0,
      pendingOrders: 0,
      confirmedOrders: 0,
      shippedOrders: 0,
      deliveredOrders: 0,
      cancelledOrders: 0,
      inProgressOrders: 0,
      completedOrders: 0,
      successRate: 0,
    };

    // Final response
    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        ...stats,
      },
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};
export const SalesByCategory = async (req, res) => {
  try {
    const getStats = await Order.aggregate([
      { $unwind: "$items" },
      {
        $lookup: {
          from: "products",
          localField: "items.product",
          foreignField: "_id",
          as: "productInfo",
        },
      },
      { $unwind: "$productInfo" },
      {
        $lookup: {
          from: "categories",
          localField: "productInfo.category",
          foreignField: "_id",
          as: "categoryInfo",
        },
      },
      { $unwind: "$categoryInfo" },
      {
        $group: {
          _id: "$categoryInfo.name",
          totalRevenue: {
            $sum: { $multiply: ["$items.quantity", "$items.price"] },
          },
          totalSold: { $sum: "$items.quantity" },
          orderCount: { $sum: 1 },
        },
      },
      { $sort: { totalRevenue: -1 } },
      {
        $project: {
          _id: 0,
          category: "$_id",
          totalSold: 1,
          totalRevenue: 1,
          orderCount: 1,
        },
      },
    ]);
    res.json({ stats: getStats });
  } catch (error) {
    console.error("Error fetching category sale stats:", error);
  }
};
export const RecentOrders = async (req, res) => {
  try {
    const order = await Order.aggregate([
      { $unwind: "$items" },
      {
        $lookup: {
          from: "products",
          localField: "items.product",
          foreignField: "_id",
          as: "productInfo",
        },
      },
      { $unwind: "$productInfo" },
      {
        $lookup: {
          from: "users",
          localField: "user",
          foreignField: "_id",
          as: "userInfo",
        },
      },
      { $unwind: "$userInfo" },
      {
        $group: {
          _id: "$_id",
          productName: { $first: "$productInfo.name" },
          customerName: { $first: "$userInfo.name" },
          email: { $first: "$userInfo.email" },
          phoneNo: { $first: "$userInfo.phone" },
          address: { $first: "$userInfo.address" },
          paymentType: { $first: "$paymentMethod" },
          status: { $first: "$status" },
          paymentStatus: { $first: "$paymentStatus" },
          createdAt: { $first: "$createdAt" },
        },
      },
      { $sort: { totalRevenue: -1 } },
      {
        $project: {
          _id: 0,
          productName: 1,
          customerName: 1,
          email: 1,
          phoneNo: 1,
          address: 1,
          paymentType: 1,
          status: 1,
          paymentStatus: 1,
          createdAt : 1
        },
      },
      { $sort: { createdAt: -1 } },
    ]);
    res.json({ orders: order });
  } catch (error) {
    console.error("Error fetching recent order stats:", error);
  }
};
