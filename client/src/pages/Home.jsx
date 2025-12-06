import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home({ token }) {
  const navigate = useNavigate();

  return (
    <div>
      <div className="card">
        <h1>Welcome to Payment Gateway 🚀</h1>
        <p style={{ fontSize: '18px', color: '#6b7280', marginBottom: '30px' }}>
          Secure and fast payment processing with Razorpay integration
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9fafb', borderRadius: '8px' }}>
            <h3>🔒 Secure</h3>
            <p style={{ color: '#6b7280' }}>OAuth authentication & encrypted payments</p>
          </div>
          
          <div style={{ padding: '20px', background: '#f9fafb', borderRadius: '8px' }}>
            <h3>⚡ Fast</h3>
            <p style={{ color: '#6b7280' }}>Quick order creation & instant verification</p>
          </div>
          
          <div style={{ padding: '20px', background: '#f9fafb', borderRadius: '8px' }}>
            <h3>💳 Easy</h3>
            <p style={{ color: '#6b7280' }}>Simple integration with Razorpay</p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/payment')}
          className="btn btn-primary"
          style={{ fontSize: '18px', padding: '16px 32px' }}
        >
          Make a Payment →
        </button>
      </div>

      <div className="card">
        <h2>How It Works</h2>
        <ol style={{ fontSize: '16px', lineHeight: '2', color: '#4b5563' }}>
          <li>Click "Make a Payment" to start</li>
          <li>Enter payment amount and details</li>
          <li>Complete payment via Razorpay</li>
          <li>Get instant confirmation</li>
        </ol>
      </div>
    </div>
  );
}

export default Home;
