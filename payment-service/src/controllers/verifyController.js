import Payment from '../models/Payment.js';
import { verifySignature } from '../services/signatureService.js';
import axios from 'axios';

// Verify payment signature
export const verifyPayment = async (req, res) => {
  try {
    const {
      orderId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      amount,
      customerEmail
    } = req.body;

    // Validation
    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return res.status(400).json({
        status: 'error',
        message: 'Missing payment details'
      });
    }

    // Verify signature
    console.log('🔍 Verifying payment:', { razorpayOrderId, razorpayPaymentId });
    const isValid = verifySignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);

    if (!isValid) {
      console.error('❌ Payment verification failed: Invalid signature');
      // Save failed payment
      await Payment.create({
        orderId,
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature,
        amount,
        status: 'failed',
        errorDescription: 'Invalid signature',
        customerEmail
      });

      return res.status(400).json({
        status: 'error',
        message: 'Payment verification failed. Invalid signature.'
      });
    }

    console.log('✅ Payment signature verified successfully');

    // Save successful payment
    const payment = await Payment.create({
      orderId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      amount,
      status: 'success',
      customerEmail
    });

    // Update order status in order service
    try {
      await axios.patch(
        `http://localhost:3001/orders/${orderId}/status`,
        { status: 'paid' }
      );
    } catch (error) {
      console.error('Failed to update order status:', error.message);
    }

    res.json({
      status: 'success',
      message: 'Payment verified successfully',
      data: {
        paymentId: payment._id,
        razorpayPaymentId,
        status: 'success'
      }
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

// Get payment by ID
export const getPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await Payment.findById(paymentId);

    if (!payment) {
      return res.status(404).json({
        status: 'error',
        message: 'Payment not found'
      });
    }

    res.json({
      status: 'success',
      data: payment
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};
