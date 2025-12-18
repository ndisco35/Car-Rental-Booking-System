import express from 'express';
import {registerUser,loginUser,getUser,Allusers} from '../controllers/authController.js';
import {verifyUser, AdminGrant} from '../middleware/Middlewares.js';

const router = express.Router();

// POST /api/auth/register
router.post('/signup', registerUser);

// POST /api/auth/login
router.post('/login', loginUser);
router.get('/fetchall',verifyUser,AdminGrant, Allusers);
//getb user
router.get('/:id',verifyUser,AdminGrant,getUser);
export default router;
