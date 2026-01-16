//ecommerce/backend/controllers/categoryController.js
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import path from "path";



export const getAllCategories = async (req, res) => {
  try {
    const category = await Category.find({});
    res.json({ category: category });
  } catch (error) {
    console.log("error fetching categories ", error);
  }
};
export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    console.log(
      "input typed : ",
      "name : ",
      name,
      "description : ",
      description
    );
    const existingCategory = await Category.findOne({ name });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category already exists",
      });
    }
    let imageURL = null;
    if (req.file) {
      imageURL = `/uploads/images/${req.file.filename}`;
    }
    const category = await Category.create({
      name,
      description,
      image: imageURL,
    });
    console.log("category created : ", category);
    res.status(201).json({
      success: true,
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    console.error("Create category error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const editCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (req.file) {
      updateData.image = `/uploads/images/${req.file.filename}`;
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );
    if (name && name !== updatedCategory.name) {
      const duplicate = await Category.findOne({ name, _id: { $ne: id } });
      if (duplicate) {
        return res.json({ success: false, message: "category exists" });
      }
    }
    res.json({ success: true, category: updatedCategory });
  } catch (error) {
    console.error("Update category error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating category",
    });
  }
};
export const getSingleCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    if (!category)
      return res.json({ success: false, message: "category not found" });

    res.json({ success: true, category });
  } catch (error) {
    console.error("getting single category error:", error);
  }
};
export const getCategoriesWithCount = async (req, res) => {
  try {
    const categories = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
      {
        $lookup: {
          from: "categories", // lowercase collection name
          localField: "_id",
          foreignField: "_id",
          as: "categoryInfo",
        },
      },
      { $unwind: "$categoryInfo" },
      {
        $project: {
          _id: "$categoryInfo._id",
          name: "$categoryInfo.name",
          count: 1,
        },
      },
      { $sort: { name: 1 } },
    ]);

    res.json({ categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ message: "Server error" });
  }
};
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    if (!category)
      return res.json({ success: false, message: "category not found !! " });
    const productCount = await Product.countDocuments({ category: id });
    if (productCount)
      res.json({
        success: false,
        message: `the category you are trying to delete is used in ${productCount} products`,
      });

    await Category.findByIdAndDelete(id);

    if (category.image) {
      const imagePath = path.join(
        process.cwd(),
        category.image.replace(/^\//, "")
      );
      try {
        await fs.unlink(imagePath);
        console.log(`Image deleted for category: ${category.name}`);
      } catch (err) {
        console.warn(`Failed to delete image: ${err.message}`);
      }
    }

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Delete category error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while deleting category",
    });
  }
};
