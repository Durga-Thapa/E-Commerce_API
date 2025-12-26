import express from 'express'
import { createProduct, deleteProduct, getProduct, getProductById, updateProduct } from '../controllers/productController.js'
import { authenticate, authorize } from '../middleware/authMiddleware.js'
import { ROLEs } from '../utils/constants.js'
import { upload } from '../middleware/uploadImage.js'

const router=express.Router()

router.get('/', getProduct)
router.get('/:id', getProductById)

//Admin routes
router.post('/', authenticate, authorize(ROLEs.ADMIN), upload.single("productImage"), createProduct);
router.put('/', authenticate, authorize(ROLEs.ADMIN), upload.single("productImage") ,updateProduct)
router.delete('/:id', authenticate, authorize(ROLEs.ADMIN), deleteProduct)

export default router