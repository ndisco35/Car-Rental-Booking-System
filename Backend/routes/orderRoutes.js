import express from 'express';
import {placeOrder,getAllOrders,getOrderById,updateOrderStatus,ReturningCars} from '../controllers/orderController.js';
import {verifyUser, AdminGrant} from '../middleware/Middlewares.js';
const router = express.Router();

// POST  orders.
router.post('/', verifyUser,placeOrder);
router.get('/getorders',verifyUser, getAllOrders);
router.post('/update/:id',verifyUser,AdminGrant, updateOrderStatus);
router.get('/returns',verifyUser,ReturningCars);
router.get('/:id', getOrderById);


export default router;
