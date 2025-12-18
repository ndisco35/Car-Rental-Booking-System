import express from 'express';
import {addToBooking, getBooking,removeFrombooking} from '../controllers/bookingController.js';
import {verifyUser, AdminGrant} from '../middleware/Middlewares.js';

const router = express.Router();

// POST  add bookings.
router.post('/add', verifyUser,addToBooking);
// get cart items
router.get('/:id', verifyUser,getBooking);
// route
router.delete('/:userId/:carId', verifyUser,removeFrombooking);

export default router;
