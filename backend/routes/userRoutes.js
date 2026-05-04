import express from 'express'
import {createUser,logInUser,logOutCurrentUser,getAllUsers,getCurrentUserProfile,updateCurrentUserProfile,deleteUserById,getUserById,updateUserById} from '../controllers/userController.js'
import { authenticate,authorizeAdmin } from '../middlewares/authMiddlewares.js'

const router = express.Router()

router.route('/').post(createUser).get(authenticate,authorizeAdmin,getAllUsers)
router.post('/auth',logInUser)
router.post('/logout',logOutCurrentUser)
router.route('/profile').get(authenticate,getCurrentUserProfile).put(authenticate,updateCurrentUserProfile)
router.route('/:id').delete(authenticate,authorizeAdmin,deleteUserById).get(authenticate,authorizeAdmin,getUserById).put(authenticate,authorizeAdmin,updateUserById)

export default router