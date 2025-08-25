import React from 'react';
import { useLocation, Link } from 'react-router-dom';

function CartConfirmation() {
  const location = useLocation();
  const { product, checkout } = location.state || {};

  // If this is a checkout confirmation (not just add-to-cart)
  if (checkout) {
    return (
      <div style={{ maxWidth: 1000, margin: '2rem auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}>
        <div style={{ width: '100%', maxWidth: 500, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: 16, color: '#2563eb' }}>Thank you for your purchase!</h2>
          <p style={{ fontSize: 18, margin: '18px 0 8px 0' }}>Your order has been placed and your cart is now empty.</p>
          <p style={{ fontSize: 15, color: '#4f5d75', marginBottom: 24 }}>A confirmation email will be sent to you soon.</p>
          <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/" style={{ padding: '10px 22px', background: '#f3f4f6', borderRadius: 8, textDecoration: 'none', color: '#333', fontWeight: 500 }}>Back to Home</Link>
            <Link to="/cart" style={{ padding: '10px 22px', background: '#2563eb', borderRadius: 8, textDecoration: 'none', color: '#fff', fontWeight: 500 }}>View Cart</Link>
          </div>
        </div>
      </div>
    );
  }

  // Default: add-to-cart confirmation
  if (!product) {
    return (
      <div style={{ maxWidth: 1000, margin: '2rem auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}>
        <div style={{ width: '100%', maxWidth: 500, margin: '0 auto', textAlign: 'center' }}>
          <h2>No product information available.</h2>
          <Link to="/">Back to Home</Link>
        </div>
      </div>
    );
  }

    return (
      <div style={{ maxWidth: 1000, margin: '2rem auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}>
        <div style={{ width: '100%', maxWidth: 500, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: 16 }}>Item Added to Cart!</h2>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: '30vw', maxWidth: 160, height: 'auto', objectFit: 'contain', marginBottom: 16 }}
        />
        <h3 style={{ fontSize: '1.2rem', margin: '12px 0' }}>{product.title}</h3>
        <p style={{ fontWeight: 'bold', fontSize: 18 }}>${product.price}</p>
        <p style={{ fontSize: 15, margin: '12px 0' }}>{product.description.charAt(0).toUpperCase() + product.description.slice(1)}</p>
        <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
          <Link to="/" style={{ padding: '10px 22px', background: '#f3f4f6', borderRadius: 8, textDecoration: 'none', color: '#333', fontWeight: 500 }}>Continue Shopping</Link>
          <Link to="/cart" style={{ padding: '10px 22px', background: '#2563eb', borderRadius: 8, textDecoration: 'none', color: '#fff', fontWeight: 500 }}>Go to Cart</Link>
        </div>
      </div>
    </div>
  );
}

export default CartConfirmation;
