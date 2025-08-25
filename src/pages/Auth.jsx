import React, { useState } from 'react';
import { register, login, logout } from '../api/auth';
import { auth } from '../firebase';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(auth.currentUser);
  const [error, setError] = useState('');

  React.useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(setUser);
    return unsubscribe;
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Enter Credentials');
      return;
    }
    try {
      await register(email, password);
    } catch (err) {
      if (err.code === 'auth/missing-password') {
        setError('Enter Credentials');
      } else {
        setError(err.message.replace(/^Firebase:\s*/i, ''));
      }
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Enter Credentials');
      return;
    }
    try {
      await login(email, password);
    } catch (err) {
      if (err.code === 'auth/missing-password') {
        setError('Enter Credentials');
      } else {
        setError(err.message.replace(/^Firebase:\s*/i, ''));
      }
    }
  };

  const handleLogout = async () => {
    setError('');
    try {
      await logout();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', padding: 24, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>Authentication</h2>
      {user ? (
        <>
          <p>Welcome, {user.email}</p>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <form>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{ width: '100%', marginBottom: 8 }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', marginBottom: 8 }}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleLogin} type="submit">Login</button>
            <button onClick={handleRegister} type="button">Register</button>
          </div>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
      )}
    </div>
  );
}
