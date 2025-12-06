import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'INR'
  },
  receipt: {
    type: String,
    required: true
  },
  razorpayOrderId: {
    type: String
  },
  status: {
    type: String,
    enum: ['created', 'paid', 'failed'],
    default: 'created'
  },
  customerName: String,
  customerEmail: String,
  customerPhone: String
}, {
  timestamps: true
});

export default mongoose.model('Order', orderSchema);
