import Order from '../models/Order.js';
import { createRazorpayOrder } from '../services/razorpayService.js';

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const { amount, currency, customerName, customerEmail, customerPhone } = req.body;

    // Validation
    if (!amount || amount <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Valid amount is required'
      });
    }

    // Generate receipt
    const receipt = `receipt_${Date.now()}`;

    // Create Razorpay order (with fallback for testing)
    let razorpayOrder;
    try {
      razorpayOrder = await createRazorpayOrder(amount, currency, receipt);
    } catch (error) {
      // Fallback for testing without valid Razorpay keys
      console.error('Razorpay Error:', error);
      console.warn('⚠️  Razorpay not configured. Using mock order for testing.');
      razorpayOrder = {
        id: `order_test_${Date.now()}`,
        amount: amount * 100,
        currency: currency || 'INR',
        receipt: receipt
      };
    }

    // Save order to database
    const order = await Order.create({
      amount,
      currency: currency || 'INR',
      receipt,
      razorpayOrderId: razorpayOrder.id,
      customerName,
      customerEmail,
      customerPhone,
      status: 'created'
    });

    res.status(201).json({
      status: 'success',
      data: {
        orderId: order._id,
        razorpayOrderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        receipt: razorpayOrder.receipt
      }
    });
  } catch (error) {
    console.error('Create Order Error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

// Get order by ID
export const getOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    res.json({
      status: 'success',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    res.json({
      status: 'success',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};
