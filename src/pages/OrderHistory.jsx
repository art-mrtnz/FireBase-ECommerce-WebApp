import React from 'react';
import { getUserOrders, getOrder } from '../api/orders';
import { auth } from '../firebase';

export default function OrderHistory() {
  const [orders, setOrders] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedOrder, setSelectedOrder] = React.useState(null);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    async function fetchOrders() {
      setLoading(true);
      setError('');
      try {
        const user = auth.currentUser;
        if (!user) {
          setError('You must be logged in to view your orders.');
          setLoading(false);
          return;
        }
        const userOrders = await getUserOrders(user.uid);
        setOrders(userOrders);
      } catch (err) {
        setError('Failed to fetch orders: ' + err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  async function handleOrderClick(orderId) {
    setLoading(true);
    setError('');
    try {
      const order = await getOrder(orderId);
      setSelectedOrder(order);
    } catch (err) {
      setError('Failed to fetch order details: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
      <h2>Order History</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', marginBottom: 24, borderCollapse: 'collapse', background: '#f9f9f9', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
            <thead style={{ background: '#f3f4f6' }}>
              <tr>
                <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Order ID</th>
                <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Date</th>
                <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Total Price</th>
                <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Details</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} style={{ background: '#fff', transition: 'background 0.2s' }}>
                  <td style={{ padding: 10, color: '#4f5d75', fontWeight: 500 }}>{order.id}</td>
                  <td style={{ padding: 10, color: '#22223b' }}>{new Date(order.createdAt).toLocaleString()}</td>
                  <td style={{ padding: 10, color: '#ef8354', fontWeight: 700 }}>${order.totalPrice.toFixed(2)}</td>
                  <td style={{ padding: 10 }}>
                    <button onClick={() => handleOrderClick(order.id)} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 18px', fontWeight: 500, cursor: 'pointer' }}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selectedOrder && (
        <div style={{ background: '#f9f9f9', padding: 32, borderRadius: 16, marginTop: 32, boxShadow: '0 2px 12px rgba(0,0,0,0.07)', maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>
          <h3 style={{ color: '#2563eb', fontSize: 24, marginBottom: 18, textAlign: 'center', letterSpacing: 1 }}>Order Details</h3>
          <div style={{ marginBottom: 12, fontSize: 16 }}><strong style={{ color: '#22223b' }}>Order ID:</strong> <span style={{ color: '#4f5d75' }}>{selectedOrder.id}</span></div>
          <div style={{ marginBottom: 12, fontSize: 16 }}><strong style={{ color: '#22223b' }}>Date:</strong> <span style={{ color: '#4f5d75' }}>{new Date(selectedOrder.createdAt).toLocaleString()}</span></div>
          <div style={{ marginBottom: 18, fontSize: 17 }}><strong style={{ color: '#22223b' }}>Total Price:</strong> <span style={{ color: '#ef8354', fontWeight: 700 }}>${selectedOrder.totalPrice.toFixed(2)}</span></div>
          <h4 style={{ fontSize: 18, margin: '18px 0 10px 0', color: '#22223b' }}>Products:</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {selectedOrder.products.map((prod, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: 10, background: '#fff', borderRadius: 8, padding: '8px 12px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <img
                  src={prod.image}
                  alt={prod.title}
                  style={{ width: 40, height: 40, objectFit: 'contain', marginRight: 12, borderRadius: 6, border: '1px solid #eee' }}
                  onError={e => { e.target.onerror = null; e.target.src = 'https://cdn-icons-png.flaticon.com/512/3875/3875141.png'; }}
                />
                <span style={{ fontWeight: 500, color: '#22223b', flex: 1 }}>{prod.title}</span>
                <span style={{ color: '#4f5d75', marginLeft: 8 }}>x{prod.quantity}</span>
                <span style={{ color: '#ef8354', fontWeight: 600, marginLeft: 16 }}>${prod.price.toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <button onClick={() => setSelectedOrder(null)} style={{ marginTop: 18, background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 24px', fontWeight: 500, fontSize: 16, cursor: 'pointer', display: 'block', marginLeft: 'auto', marginRight: 'auto' }}>Close</button>
        </div>
      )}
    </div>
  );
}
