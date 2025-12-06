import express from 'express';
import { createOrder, getOrder, updateOrderStatus } from '../controllers/orderController.js';

const router = express.Router();

// Create new order
router.post('/create', createOrder);

// Get order by ID
router.get('/:orderId', getOrder);

// Update order status
router.patch('/:orderId/status', updateOrderStatus);

export default router;
