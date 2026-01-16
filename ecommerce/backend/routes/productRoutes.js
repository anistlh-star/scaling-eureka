import express from 'express'
import { getAllProducts, getSingleProductById } from '../controllers/productController.js'


const router=express.Router()


router.get('/all' , getAllProducts)
router.get('/all/product/:id',getSingleProductById)

export default router