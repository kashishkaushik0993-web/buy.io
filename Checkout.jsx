import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

export const Checkout = () => {
  const { cart, cartTotal, clearCart } = useContext(ShopContext);
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      clearCart();
    }, 2000);
  };

  if (cart.length === 0 && !isSuccess) {
    navigate('/cart');
    return null;
  }

  if (isSuccess) {
    return (
      <div className="empty-state">
        <CheckCircle size={80} color="var(--success)" />
        <h2 className="mt-8 mb-4">Payment Successful!</h2>
        <p className="text-muted mb-8">Thank you for your purchase. Your order is being processed.</p>
        <button 
          className="btn btn-primary"
          onClick={() => {
            clearCart();
            navigate('/');
          }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-8 text-center">Secure Checkout</h1>
      
      <form className="checkout-form" onSubmit={handleSubmit}>
        <h3 className="mb-4 pb-2" style={{ borderBottom: '1px solid var(--border)' }}>Contact Information</h3>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input type="email" className="form-input" required placeholder="john@example.com" />
        </div>
        
        <h3 className="mb-4 pb-2 mt-8" style={{ borderBottom: '1px solid var(--border)' }}>Shipping Address</h3>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">First Name</label>
            <input type="text" className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Last Name</label>
            <input type="text" className="form-input" required />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Address</label>
          <input type="text" className="form-input" required placeholder="123 Main St" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">City</label>
            <input type="text" className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Postal Code</label>
            <input type="text" className="form-input" required />
          </div>
        </div>

        <h3 className="mb-4 pb-2 mt-8" style={{ borderBottom: '1px solid var(--border)' }}>Payment</h3>
        <div className="form-group">
          <label className="form-label">Card Number</label>
          <input type="text" className="form-input" required placeholder="0000 0000 0000 0000" maxLength="19" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Expiration Date</label>
            <input type="text" className="form-input" required placeholder="MM/YY" maxLength="5" />
          </div>
          <div className="form-group">
            <label className="form-label">CVC</label>
            <input type="text" className="form-input" required placeholder="123" maxLength="3" />
          </div>
        </div>

        <div className="glass mt-8 mb-8" style={{ padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
          <strong>Total to Pay:</strong>
          <strong style={{ color: 'var(--primary)', fontSize: '1.25rem' }}>${cartTotal.toFixed(2)}</strong>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}>
          Pay Now
        </button>
      </form>
    </div>
  );
};
