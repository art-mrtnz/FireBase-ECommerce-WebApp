import React, { useState } from 'react';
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
        price: Number(price),
        description,
        image,
        category,
        rating: rating ? { rate: Number(rating), count: 1 } : undefined,
      });
      setMessage('Product added!');
      setTitle('');
      setPrice('');
      setDescription('');
      setImage('');
      setCategory('');
      setRating('');
    } catch (err) {
      setError('Failed to add product: ' + err.message);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', padding: 24, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title*"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <input
          type="number"
          placeholder="Price*"
          value={price}
          onChange={e => setPrice(e.target.value)}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <input
          type="text"
          placeholder="Image URL*"
          value={image}
          onChange={e => setImage(e.target.value)}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <input
          type="number"
          placeholder="Rating (1-5)"
          value={rating}
          onChange={e => setRating(e.target.value)}
          style={{ width: '100%', marginBottom: 8 }}
          min={1}
          max={5}
        />
        <textarea
          placeholder="Description*"
          value={description}
          onChange={e => setDescription(e.target.value)}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <button type="submit">Add Product</button>
      </form>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
