import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// Add Razorpay key - replace with your actual key
const RAZORPAY_KEY_ID = 'rzp_test_RoJjOZ2ZShQUQf';

function Payment({ token, user }) {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const createOrder = async () => {
    try {
      const response = await axios.post(
        '/api/orders/create',
        {
          amount: parseFloat(amount),
          currency: 'INR',
          customerName: user?.name,
          customerEmail: user?.email,
          customerPhone: user?.phone
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      return response.data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to create order');
    }
  };

  const verifyPayment = async (paymentData) => {
    try {
      const response = await axios.post(
        '/api/payments/verify',
        paymentData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      return response.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Payment verification failed');
    }
  };

  const handlePayment = async () => {
    if (!amount || amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Step 1: Create order
      const orderData = await createOrder();
      
      // Step 2: Initialize Razorpay
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Payment Gateway',
        description: 'Test Payment',
        order_id: orderData.razorpayOrderId,
        handler: async function (response) {
          try {
            // Step 3: Verify payment
            const verifyData = {
              orderId: orderData.orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              amount: amount,
              customerEmail: user?.email
            };

            const result = await verifyPayment(verifyData);
            
            setSuccess(`Payment successful! Payment ID: ${result.data.razorpayPaymentId}`);
            setAmount('');
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: user?.phone || ''
        },
        theme: {
          color: '#667eea'
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
            setError('Payment cancelled');
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2>Make a Payment</h2>
        
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <div className="form-group">
          <label>Amount (INR)</label>
          <input
            type="number"
            className="input"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            min="1"
            step="0.01"
            disabled={loading}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handlePayment}
            className="btn btn-primary"
            disabled={loading || !amount}
            style={{ flex: 1 }}
          >
            {loading ? 'Processing...' : `Pay ₹${amount || '0'}`}
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="btn btn-secondary"
            disabled={loading}
          >
            Cancel
          </button>
        </div>

        <div className="payment-details">
          <h3>Payment Details</h3>
          <p><strong>Currency:</strong> INR (Indian Rupees)</p>
          <p><strong>Payment Method:</strong> Razorpay</p>
          <p><strong>Security:</strong> OAuth Protected</p>
        </div>
      </div>

      <div className="card" style={{ maxWidth: '600px', margin: '20px auto' }}>
        <h3>Test Card Details</h3>
        <p style={{ color: '#6b7280', marginBottom: '10px' }}>Use these test credentials in Razorpay test mode:</p>
        <ul style={{ color: '#4b5563', lineHeight: '1.8' }}>
          <li><strong>Card Number:</strong> 4111 1111 1111 1111</li>
          <li><strong>Expiry:</strong> Any future date</li>
          <li><strong>CVV:</strong> Any 3 digits</li>
        </ul>
      </div>
    </div>
  );
}

export default Payment;
