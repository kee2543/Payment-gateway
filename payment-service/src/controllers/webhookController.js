import Payment from '../models/Payment.js';
import { verifyWebhookSignature } from '../services/signatureService.js';
import axios from 'axios';

export const handleWebhook = async (req, res) => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    
    // Verify webhook signature
    const isValid = verifyWebhookSignature(req.body, signature);

    if (!isValid) {
      console.error('Invalid webhook signature');
      return res.status(400).json({
        status: 'error',
        message: 'Invalid signature'
      });
    }

    const event = req.body.event;
    const paymentData = req.body.payload.payment.entity;

    console.log(`📨 Webhook received: ${event}`);

    // Handle different events
    switch (event) {
      case 'payment.captured':
        await handlePaymentCaptured(paymentData);
        break;
      
      case 'payment.failed':
        await handlePaymentFailed(paymentData);
        break;
      
      case 'payment.authorized':
        console.log('Payment authorized:', paymentData.id);
        break;
      
      default:
        console.log(`Unhandled event: ${event}`);
    }

    res.json({ status: 'success' });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

// Handle payment captured event
const handlePaymentCaptured = async (paymentData) => {
  try {
    // Update payment status
    await Payment.findOneAndUpdate(
      { razorpayPaymentId: paymentData.id },
      {
        status: 'success',
        method: paymentData.method,
        customerEmail: paymentData.email,
        customerPhone: paymentData.contact
      },
      { new: true }
    );

    console.log('✅ Payment captured:', paymentData.id);
  } catch (error) {
    console.error('Error handling payment captured:', error);
  }
};

// Handle payment failed event
const handlePaymentFailed = async (paymentData) => {
  try {
    // Update payment status
    await Payment.findOneAndUpdate(
      { razorpayPaymentId: paymentData.id },
      {
        status: 'failed',
        errorCode: paymentData.error_code,
        errorDescription: paymentData.error_description
      },
      { new: true }
    );

    console.log('❌ Payment failed:', paymentData.id);
  } catch (error) {
    console.error('Error handling payment failed:', error);
  }
};
