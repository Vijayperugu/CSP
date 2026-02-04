import express from 'express'
import { loginAdminUser, registerAdminUser,checkAuth } from '../controllers/adminControllers.js'
import { adminProtectRoute } from '../middleware/auth.js';

const adminUserRouter = express.Router();

adminUserRouter.post('/register',registerAdminUser);
adminUserRouter.post('/login',loginAdminUser);
adminUserRouter.get('/check',adminProtectRoute,checkAuth)

export default adminUserRouter;