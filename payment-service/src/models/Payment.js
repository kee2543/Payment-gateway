import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true
  },
  razorpayOrderId: {
    type: String,
    required: true
  },
  razorpayPaymentId: {
    type: String
  },
  razorpaySignature: {
    type: String
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'INR'
  },
  status: {
    type: String,
    enum: ['pending', 'success', 'failed'],
    default: 'pending'
  },
  customerEmail: String,
  customerPhone: String,
  method: String, // card, upi, netbanking, etc.
  errorCode: String,
  errorDescription: String
}, {
  timestamps: true
});

export default mongoose.model('Payment', paymentSchema);
