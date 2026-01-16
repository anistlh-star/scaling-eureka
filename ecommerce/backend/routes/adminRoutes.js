import express from 'express'
import { getAdminStats, RecentOrders, SalesByCategory } from '../controllers/adminController.js'
import { getAllProducts, getPopularProducts } from '../controllers/productController.js';
import { getCategoriesWithCount } from '../controllers/categoryController.js';

const router = express.Router()

router.get("/popular-products",getPopularProducts);
router.get('/stats' , getAdminStats)
router.get('/salesbycategory' , SalesByCategory)
router.get('/recent-orders' , RecentOrders)
router.get("/products/categories", getCategoriesWithCount);

router.get('/products/all' , getAllProducts)
export default router
