import React, { useEffect } from 'react';

export default function Toast({ message, onClose, duration = 2500 }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [message, onClose, duration]);

  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#22223b',
        color: '#fff',
        padding: '16px 32px',
        borderRadius: 8,
        boxShadow: '0 2px 12px rgba(0,0,0,0.18)',
        zIndex: 9999,
        fontSize: 18,
        fontWeight: 600,
        opacity: 0.97,
        transition: 'opacity 0.3s',
      }}
    >
      {message}
    </div>
  );
}
