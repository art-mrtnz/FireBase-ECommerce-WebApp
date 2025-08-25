import React from 'react';

export default function ProductModal({ product, onClose, isFavorite, onToggleFavorite }) {
  React.useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!product) return null;
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(34,34,59,0.18)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 0.18s',
      }}
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        style={{
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 2px 16px rgba(0,0,0,0.13)',
          padding: 32,
          minWidth: 320,
          maxWidth: 420,
          width: '90vw',
          position: 'relative',
          outline: 'none',
          animation: 'modalPop 0.28s cubic-bezier(.4,0,.2,1)',
        }}
        onClick={e => e.stopPropagation()}
        tabIndex={0}
        className="product-modal"
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            background: 'none',
            border: 'none',
            fontSize: 22,
            color: '#4f5d75',
            cursor: 'pointer',
            transition: 'color 0.18s',
          }}
          aria-label="Close product details"
        >
          ×
        </button>
        <button
          onClick={onToggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            background: 'none',
            border: 'none',
            fontSize: 22,
            color: isFavorite ? '#ef8354' : '#bfc0c0',
            cursor: 'pointer',
            transition: 'color 0.18s',
          }}
        >
          {isFavorite ? '★' : '☆'}
        </button>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: 120, height: 120, objectFit: 'contain', marginBottom: 16, transition: 'box-shadow 0.18s' }}
        />
        <h2 style={{ fontSize: 22, margin: '12px 0' }}>{product.title}</h2>
        <p style={{ fontWeight: 'bold', fontSize: 18 }}>${product.price}</p>
        <p style={{ fontSize: 15, color: '#4f5d75', marginBottom: 12 }}>{product.category}</p>
        <p style={{ fontSize: 15 }}>{product.description.charAt(0).toUpperCase() + product.description.slice(1)}</p>
        <p style={{ fontSize: 13 }}>
          Rating: {(() => {
            const rate = product.rating?.rate;
            if (!rate) return 'N/A';
            const filled = Math.round(rate);
            const empty = 5 - filled;
            return '★'.repeat(filled) + '☆'.repeat(empty) + ` (${rate})`;
          })()}
        </p>
      </div>
    </div>
  );
}
