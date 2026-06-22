import Razorpay from 'razorpay';
import dotenv from 'dotenv';

dotenv.config();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

export const createRazorpayOrder = async (amount, currency, receipt) => {
  try {
    const options = {
      amount: Math.round(amount * 100), // Convert to smallest currency unit (paise for INR)
      currency: currency || 'INR',
      receipt: receipt
    };
    
    const order = await razorpay.orders.create(options);
    return order;
  } catch (error) {
    throw new Error(`Razorpay Error: ${error.message}`);
  }
};

export default razorpay;
