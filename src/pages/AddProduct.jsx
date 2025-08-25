import React, { useState } from 'react';
// Global style to hide number input spinners in all browsers
const hideNumberInputSpinners = `
  input[type=number]::-webkit-inner-spin-button,
  input[type=number]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type=number] {
    -moz-appearance: textfield;
  }
`;

// Remove number input spinners for all browsers
const inputSpinnerStyle = {
  MozAppearance: 'textfield',
  appearance: 'textfield',
};
const inputSpinnerStyleWebkit = {
  ...inputSpinnerStyle,
  WebkitAppearance: 'none',
};
import { createProduct } from '../api/products';

export default function AddProduct() {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [rating, setRating] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!title || !price || !description || !image) {
      setError('Please fill in all required fields.');
      return;
    }
    try {
      await createProduct({
        title,
        price: parseFloat(price),
        description,
        image,
        category,
        rating: rating ? parseFloat(rating) : undefined,
      });
      setMessage('Product added successfully!');
      setTitle('');
      setPrice('');
      setDescription('');
      setImage('');
      setCategory('');
      setRating('');
    } catch (err) {
      setError('Failed to add product.');
    }
  };

  return (
    <>
      <style>{hideNumberInputSpinners}</style>
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'auto', background: 'transparent' }}>
        <form
          onSubmit={handleSubmit}
          style={{
            background: '#fff',
            padding: 40,
            borderRadius: 12,
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            width: 400,
            maxWidth: '90vw',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <h2 style={{ textAlign: 'center', marginBottom: 10 }}>Add Product</h2>
          <input
            type="text"
            placeholder="Title*"
            value={title}
            onChange={e => setTitle(e.target.value)}
            style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 16 }}
          />
          <input
            type="number"
            placeholder="Price*"
            value={price}
            onChange={e => setPrice(e.target.value)}
            style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 16, ...inputSpinnerStyleWebkit }}
            min={0}
            step="0.01"
            inputMode="decimal"
            pattern="[0-9]*"
            onWheel={e => e.target.blur()}
          />
          <input
            type="text"
            placeholder="Image URL*"
            value={image}
            onChange={e => setImage(e.target.value)}
            style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 16 }}
          />
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={e => setCategory(e.target.value)}
            style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 16 }}
          />
          <input
            type="number"
            step="0.01"
            placeholder="Rating (1-5)"
            value={rating}
            onChange={e => setRating(e.target.value)}
            style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 16, ...inputSpinnerStyleWebkit }}
            min={1}
            max={5}
            inputMode="decimal"
            pattern="[0-9]*"
            onWheel={e => e.target.blur()}
          />
          <textarea
            placeholder="Description*"
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 16, minHeight: 80 }}
          />
          <button type="submit" style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 6, padding: '12px 0', fontWeight: 600, fontSize: 18, cursor: 'pointer', marginTop: 8 }}>Add Product</button>
        </form>
        {message && <p style={{ color: 'green', textAlign: 'center', fontWeight: 500, marginTop: 16 }}>{message}</p>}
        {error && <p style={{ color: 'red', textAlign: 'center', fontWeight: 500, marginTop: 16 }}>{error}</p>}
      </div>
    </>
  );
}
