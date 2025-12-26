
import express from 'express'
import { createUser, getAllUsers, getProfile, loginUser } from '../controllers/userController.js'
import { authenticate, authorize } from '../middleware/authMiddleware.js'
import { ROLEs } from '../utils/constants.js'
import { upload } from '../middleware/uploadImage.js'


const router=express.Router()

// Signup
router.post('/register' , upload.single("profileImage"), createUser),
router.post("/login", loginUser)

router.get('/profile', authenticate, getProfile )
router.get('/all', authenticate, authorize(ROLEs.ADMIN), getAllUsers)

export default router