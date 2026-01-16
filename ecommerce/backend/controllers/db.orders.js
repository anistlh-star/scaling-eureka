db.orders.aggregate([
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
      customerName: 1,
      email: 1,
      phoneNo: 1,
      address: 1,
      paymentType: 1,
      status: 1,
      paymentStatus :1
    },
  },
  { $sort: { createdAt: -1 } },
]);
