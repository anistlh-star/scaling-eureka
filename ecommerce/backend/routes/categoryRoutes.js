import express from 'express'
import { createCategory, deleteCategory, editCategory, getAllCategories, getSingleCategory } from '../controllers/categoryController.js'
import upload from '../middleware/multer.js'

const router = express.Router()

router.post('/create', upload.single('image'),createCategory)
router.get('/all', getAllCategories)
router.get('/:id',getSingleCategory)

router.put('/:id', upload.single('image'), editCategory)
router.delete('/:id' , deleteCategory)
export default router
