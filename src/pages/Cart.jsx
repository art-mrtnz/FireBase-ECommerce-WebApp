
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice';
import { createOrder } from '../api/orders';
import { auth } from '../firebase';
import ProductModal from '../components/ProductModal';
import { useNavigate } from 'react-router-dom';

function Cart() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items);
  const [modalProduct, setModalProduct] = React.useState(null);
  const [showLoginMsg, setShowLoginMsg] = React.useState(false);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleQuantityChange = (id, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  const handleCheckout = async () => {
    // Get current user
    const user = auth.currentUser;
    if (!user) {
      setShowLoginMsg(true);
      return;
    }
    // Prepare order data
    const orderData = {
      userId: user.uid,
      products: items.map(({ id, title, price, quantity, image }) => ({ id, title, price, quantity, image })),
      totalPrice: Number(totalPrice),
      createdAt: new Date().toISOString(),
    };
    // Save order to Firestore
    try {
      await createOrder(orderData);
      dispatch(clearCart());
      sessionStorage.removeItem('cart');
      navigate('/cart-confirmation', { state: { checkout: true } });
    } catch (err) {
      alert('Failed to place order: ' + err.message);
    }
  };

  return (
    <div style={{ maxWidth: 1000, margin: '2rem auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px rgba(0,0,0,0.08)', position: 'relative' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 24, color: '#2563eb', letterSpacing: 1 }}>Shopping Cart</h2>
      {showLoginMsg && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.32)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ background: '#fff', padding: '32px 36px', borderRadius: 14, boxShadow: '0 4px 32px rgba(0,0,0,0.18)', minWidth: 320, textAlign: 'center' }}>
            <h3 style={{ color: '#ef8354', marginBottom: 12 }}>E-Shop Till U Drop</h3>
            <p style={{ color: '#22223b', fontSize: 17, marginBottom: 18 }}>You must be logged in to place an order.</p>
            <button onClick={() => setShowLoginMsg(false)} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 28px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>OK</button>
          </div>
        </div>
      )}
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', marginBottom: 24, borderCollapse: 'collapse', background: '#f9f9f9', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <thead style={{ background: '#f3f4f6' }}>
                <tr>
                  <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Image</th>
                  <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Title</th>
                  <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Price</th>
                  <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Quantity</th>
                  <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Total</th>
                  <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Remove</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} style={{ cursor: 'pointer', background: '#fff', transition: 'background 0.2s' }} onClick={() => setModalProduct(item)}>
                    <td style={{ padding: 10, textAlign: 'center' }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: 50, height: 50, objectFit: 'contain', borderRadius: 8, border: '1px solid #eee' }}
                        onClick={e => { e.stopPropagation(); setModalProduct(item); }}
                        onError={e => { e.target.onerror = null; e.target.src = 'https://cdn-icons-png.flaticon.com/512/3875/3875141.png'; }}
                      />
                    </td>
                    <td style={{ padding: 10 }}>{item.title}</td>
                    <td style={{ padding: 10 }}>${item.price}</td>
                    <td style={{ padding: 10 }}>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onClick={e => e.stopPropagation()}
                        onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                        style={{ width: 50, padding: 6, borderRadius: 4, border: '1px solid #ccc' }}
                      />
                    </td>
                    <td style={{ padding: 10 }}>${(item.price * item.quantity).toFixed(2)}</td>
                    <td style={{ padding: 10 }}>
                      <button onClick={e => { e.stopPropagation(); handleRemove(item.id); }} style={{ background: '#ef8354', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', cursor: 'pointer' }}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginBottom: 16, textAlign: 'right', fontSize: 17 }}>
            <strong>Total Items:</strong> {totalCount} <br />
            <strong>Total Price:</strong> <span style={{ color: '#ef8354', fontWeight: 700 }}>${totalPrice}</span>
          </div>
          <button onClick={handleCheckout} style={{ padding: '10px 32px', fontSize: 18, background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 600, cursor: 'pointer', display: 'block', marginLeft: 'auto' }}>
            Checkout
          </button>
        </>
      )}
      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </div>
  );
}

export default Cart;
