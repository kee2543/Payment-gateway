import express from 'express';
import { verifyPayment, getPayment } from '../controllers/verifyController.js';

const router = express.Router();

// Verify payment
router.post('/verify', verifyPayment);

// Get payment by ID
router.get('/:paymentId', getPayment);

export default router;
