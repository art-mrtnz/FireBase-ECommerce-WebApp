import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Home from './pages/Home';
import Cart from './pages/Cart';
import CartConfirmation from './pages/CartConfirmation';
import OrderHistory from './pages/OrderHistory';
import AddProduct from './pages/AddProduct';
import ManageProducts from './pages/ManageProducts';
import Auth from './pages/Auth';
import { useCartSessionSync } from './redux/useCartSessionSync';
import { AuthProvider, useAuth } from './components/AuthProvider';
import ProtectedRoute from './components/ProtectedRoute';
import NavbarAuth from './components/NavbarAuth';
function App() {
  useCartSessionSync();
  const location = useLocation();
  const cartItems = useSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  const { user, loading } = useAuth();
  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', marginRight: 32 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 60,
                height: 60,
                minWidth: 60,
                minHeight: 60,
                aspectRatio: '1/1',
                background: '#fff',
                borderRadius: '50%',
                boxShadow: '0 2px 14px #ff980044',
                marginRight: 18,
                flexShrink: 0,
                flexGrow: 0,
              }}
            >
              <span style={{ fontWeight: 900, fontSize: 36, color: '#ff9800', letterSpacing: 1, filter: 'drop-shadow(0 2px 6px #ff980088)' }}>🛒</span>
            </span>
            <span
              style={{
                fontWeight: 900,
                fontSize: 26,
                color: '#fff',
                fontFamily: 'Montserrat, Segoe UI, Arial, sans-serif',
                letterSpacing: 1.5,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '2px 10px',
                borderRadius: 8,
                lineHeight: 1.1,
                textAlign: 'center',
              }}
            >
              <span style={{ color: '#fff', fontWeight: 900, whiteSpace: 'nowrap' }}>E-Shop</span>
              <span style={{ color: '#fbbf24', fontWeight: 900 }}>Till U Drop</span>
            </span>
          </div>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''}>Cart</Link>
          {user && <Link to="/orders" className={location.pathname === '/orders' ? 'active' : ''}>Order History</Link>}
          {user && <Link to="/add-product" className={location.pathname === '/add-product' ? 'active' : ''}>Add Product</Link>}
          {user && <Link to="/manage-products" className={location.pathname === '/manage-products' ? 'active' : ''}>Manage Products</Link>}
          {!user && <Link to="/auth" className={location.pathname === '/auth' ? 'active' : ''}>Login/Register</Link>}
          <div style={{ marginLeft: 'auto', color: '#fff', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center', gap: 16 }} aria-label={`Cart: ${cartCount} items, $${cartTotal}`}>
            <span style={{ background: '#ef8354', color: '#22223b', borderRadius: 12, padding: '4px 12px', marginRight: 8 }}>
              {cartCount} item{cartCount !== 1 ? 's' : ''}
            </span>
            <span style={{ color: '#f9dc5c' }}>${cartTotal}</span>
            <NavbarAuth />
          </div>
        </div>
      </nav>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 16 }}>
        <Routes location={location}>
          <Route path="/" element={<Home key={location.key} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/cart-confirmation" element={<CartConfirmation />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/add-product" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
          <Route path="/manage-products" element={<ProtectedRoute><ManageProducts /></ProtectedRoute>} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </div>
    </>
  );
}

function AppWithRouter() {
  return (
    <Router>
      <AuthProvider>
        <App />
      </AuthProvider>
    </Router>
  );
}

export default AppWithRouter;
