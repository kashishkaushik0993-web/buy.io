import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

export const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useContext(ShopContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="empty-state">
        <ShoppingBag size={64} />
        <h2 className="mt-8">Your cart is empty</h2>
        <p className="mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-8">Shopping Cart</h1>
      
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-image" />
              
              <div className="cart-item-info">
                <Link to={`/product/${item.id}`}>
                  <h3 className="cart-item-title">{item.name}</h3>
                </Link>
                <div className="cart-item-price">${item.price.toFixed(2)}</div>
              </div>
              
              <div className="cart-item-controls">
                <div className="quantity-control">
                  <button 
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button 
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <div style={{ fontWeight: 'bold', width: '80px', textAlign: 'right' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="cart-summary">
          <h3 className="mb-4">Order Summary</h3>
          <div className="flex justify-between mb-2">
            <span className="text-muted">Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
            <span className="text-muted">Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between mb-8">
            <strong>Total</strong>
            <strong style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>
              ${cartTotal.toFixed(2)}
            </strong>
          </div>
          
          <button 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};
