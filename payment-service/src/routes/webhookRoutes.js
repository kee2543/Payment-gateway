import express from 'express';
import { handleWebhook } from '../controllers/webhookController.js';

const router = express.Router();

// Razorpay webhook endpoint
router.post('/webhook', handleWebhook);

export default router;
