import express from 'express';
import { callService } from '../utils/serviceClient.js';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

const ORDER_SERVICE = process.env.ORDER_SERVICE_URL || 'http://localhost:3001';

// Create order
router.post('/create', async (req, res, next) => {
  try {
    const response = await callService(
      ORDER_SERVICE,
      '/orders/create',
      'POST',
      req.body
    );

    res.json(response);
  } catch (err) {
    next(err);
  }
});

// Get order by ID
router.get('/:orderId', async (req, res, next) => {
  try {
    const response = await callService(
      ORDER_SERVICE,
      `/orders/${req.params.orderId}`,
      'GET'
    );

    res.json(response);
  } catch (err) {
    next(err);
  }
});

export default router;
