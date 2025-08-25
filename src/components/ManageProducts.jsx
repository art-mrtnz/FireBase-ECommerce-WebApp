import React, { useState, useEffect } from 'react';
import { getAllProducts, updateProduct, deleteProduct } from '../api/products';

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError('');
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        setError('Failed to fetch products: ' + err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [message]);

  const startEdit = (product) => {
    setEditingId(product.id);
    setEditData({ ...product, price: product.price.toString(), rating: product.rating?.rate || '' });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const saveEdit = async () => {
    setError('');
    setMessage('');
    try {
      await updateProduct(editingId, {
        title: editData.title,
        price: Number(editData.price),
        description: editData.description,
        image: editData.image,
        category: editData.category,
        rating: editData.rating ? { rate: Number(editData.rating), count: 1 } : undefined,
      });
      setMessage('Product updated!');
      setEditingId(null);
    } catch (err) {
      setError('Failed to update product: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    setMessage('');
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProduct(id);
      setMessage('Product deleted!');
    } catch (err) {
      setError('Failed to delete product: ' + err.message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', padding: 24 }}>
      <h2>Manage Products</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Price</th>
            <th>Category</th>
            <th>Description</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prod) => (
            <tr key={prod.id}>
              <td><img src={prod.image} alt={prod.title} style={{ width: 40, height: 40, objectFit: 'contain' }} /></td>
              {editingId === prod.id ? (
                <>
                  <td><input name="title" value={editData.title} onChange={handleEditChange} /></td>
                  <td><input name="price" type="number" value={editData.price} onChange={handleEditChange} /></td>
                  <td><input name="category" value={editData.category} onChange={handleEditChange} /></td>
                  <td><input name="description" value={editData.description} onChange={handleEditChange} /></td>
                  <td><input name="rating" type="number" min={1} max={5} value={editData.rating} onChange={handleEditChange} /></td>
                  <td>
                    <button onClick={saveEdit}>Save</button>
                    <button onClick={() => setEditingId(null)}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{prod.title}</td>
                  <td>${prod.price}</td>
                  <td>{prod.category}</td>
                  <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{prod.description}</td>
                  <td>{prod.rating?.rate || 'N/A'}</td>
                  <td>
                    <button onClick={() => startEdit(prod)}>Edit</button>
                    <button onClick={() => handleDelete(prod.id)} style={{ color: 'red' }}>Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
