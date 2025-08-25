import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getAllProducts } from '../api/products';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';
import ProductModal from '../components/ProductModal';
import Toast from '../components/Toast';
import Spinner from '../components/Spinner';

function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [category, setCategory] = useState('all');
  const [brokenImages, setBrokenImages] = useState({});
  const [modalProduct, setModalProduct] = useState(null);
  const [toast, setToast] = useState('');
  const [favorites, setFavorites] = useState(() => {
    const fav = sessionStorage.getItem('favorites');
    return fav ? JSON.parse(fav) : [];
  });
  const [sort, setSort] = useState('default');

  function toggleFavorite(productId) {
    setFavorites(prev => {
      let updated;
      if (prev.includes(productId)) {
        updated = prev.filter(id => id !== productId);
      } else {
        updated = [...prev, productId];
      }
      sessionStorage.setItem('favorites', JSON.stringify(updated));
      return updated;
    });
  }


  // Firestore: fetch all products (no categories for now)
  const {
    data: products,
    isLoading: loadingProducts,
  } = useQuery({
    queryKey: ['products'],
    queryFn: getAllProducts,
  });

  function handleAddToCart(product) {
    dispatch(addToCart(product));
    setToast(`${product.title} added to cart!`);
    setTimeout(() => {
      navigate('/cart-confirmation', { state: { product } });
    }, 900);
  }

  return (
    <div className="main-content">
      <h1 style={{ textAlign: 'center', margin: '32px 0 16px 0', fontSize: 32, fontWeight: 700 }}>
        Welcome to the Advanced E-Commerce Store
      </h1>
      <h2>Product Catalog</h2>
      <div style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
        <div>
          <label htmlFor="sort-select">Sort: </label>
          <select
            id="sort-select"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
            <option value="rating-asc">Rating: Low to High</option>
          </select>
        </div>
      </div>
      {loadingProducts ? (
        <Spinner />
      ) : (
        <div className="product-list">
          {(products ? [...products].sort((a, b) => {
            if (sort === 'price-asc') return a.price - b.price;
            if (sort === 'price-desc') return b.price - a.price;
            if (sort === 'rating-desc') return (b.rating?.rate || 0) - (a.rating?.rate || 0);
            if (sort === 'rating-asc') return (a.rating?.rate || 0) - (b.rating?.rate || 0);
            return 0;
          }) : []).map((product) => (
            <div
              key={product.id}
              className="product-card"
              style={{ cursor: 'pointer', position: 'relative' }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${product.title}`}
              onClick={() => setModalProduct(product)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') setModalProduct(product);
              }}
            >
              <button
                aria-label={favorites.includes(product.id) ? 'Remove from favorites' : 'Add to favorites'}
                style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  background: 'none',
                  border: 'none',
                  fontSize: 22,
                  color: favorites.includes(product.id) ? '#ef8354' : '#bfc0c0',
                  cursor: 'pointer',
                  zIndex: 2,
                  transition: 'color 0.18s',
                }}
                onClick={e => {
                  e.stopPropagation();
                  toggleFavorite(product.id);
                }}
                tabIndex={0}
              >
                {favorites.includes(product.id) ? '★' : '☆'}
              </button>
              <img
                src={brokenImages[product.id]
                  ? 'https://cdn-icons-png.flaticon.com/512/3875/3875141.png'
                  : product.image}
                alt={product.title}
                style={{ width: '100px', height: '100px', objectFit: 'contain' }}
                onError={() => {
                  setBrokenImages(prev => ({ ...prev, [product.id]: true }));
                }}
              />
              {brokenImages[product.id] && (
                <div style={{ color: '#b00', fontSize: 12, marginTop: 4 }}>
                  Image not available
                </div>
              )}
              <h3 style={{ fontSize: 18 }}>{product.title}</h3>
              <p style={{ fontWeight: 'bold' }}>${product.price.toFixed(2)}</p>
              <p style={{ fontSize: 14, color: '#666' }}>{product.category.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</p>
              <p style={{ fontSize: 13 }}>
                {product.description.charAt(0).toUpperCase() + product.description.slice(1, 60)}...
              </p>
              <p style={{ fontSize: 13 }}>
                Rating: {(() => {
                  const rate = product.rating?.rate;
                  if (!rate) return 'N/A';
                  const filled = Math.round(rate);
                  const empty = 5 - filled;
                  return '★'.repeat(filled) + '☆'.repeat(empty) + ` (${rate.toFixed ? rate.toFixed(2) : rate})`;
                })()}
              </p>
              <button
                onClick={e => {
                  e.stopPropagation();
                  handleAddToCart(product);
                }}
                aria-label={`Add ${product.title} to cart`}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          isFavorite={favorites.includes(modalProduct.id)}
          onToggleFavorite={() => toggleFavorite(modalProduct.id)}
        />
      )}
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}
export default Home;
