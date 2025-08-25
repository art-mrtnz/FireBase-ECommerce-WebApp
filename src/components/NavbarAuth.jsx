import React from 'react';
import { useAuth } from './AuthProvider';
import { logout } from '../api/auth';

export default function NavbarAuth() {
  const { user } = useAuth();
  const [error, setError] = React.useState('');

  const handleLogout = async () => {
    setError('');
    try {
      await logout();
    } catch (err) {
      setError('Logout failed: ' + err.message);
    }
  };

  if (user) {
    return (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <span style={{ color: '#f9dc5c', fontWeight: 500 }}>{user.email}</span>
        <button onClick={handleLogout} style={{ padding: '4px 12px', marginTop: 4 }}>Logout</button>
        {error && <span style={{ color: 'red', marginTop: 4 }}>{error}</span>}
      </div>
    );
  }
  return <span style={{ color: '#f9dc5c', fontWeight: 500 }}>Not logged in</span>;
}
