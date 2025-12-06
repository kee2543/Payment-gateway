import express from 'express';
import { callService } from '../utils/serviceClient.js';

const router = express.Router();

const PAYMENT_SERVICE = process.env.PAYMENT_SERVICE_URL;

// Verify payment
router.post('/verify', async (req, res, next) => {
  try {
    const response = await callService(
      PAYMENT_SERVICE,
      '/payments/verify',
      'POST',
      req.body
    );

    res.json(response);
  } catch (err) {
    next(err);
  }
});

// Webhook
router.post('/webhook', async (req, res, next) => {
  try {
    const response = await callService(
      PAYMENT_SERVICE,
      '/payments/webhook',
      'POST',
      req.body
    );

    res.json(response);
  } catch (err) {
    next(err);
  }
});

export default router;
