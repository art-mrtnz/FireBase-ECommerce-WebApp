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
    <div style={{ maxWidth: 1000, margin: '2rem auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 24, color: '#2563eb', letterSpacing: 1 }}>Manage Products</h2>
      {message && <p style={{ color: 'green', textAlign: 'center', fontWeight: 500 }}>{message}</p>}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#f9f9f9', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <thead style={{ background: '#f3f4f6' }}>
            <tr>
              <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Image</th>
              <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Title</th>
              <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Price</th>
              <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Category</th>
              <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Description</th>
              <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Rating</th>
              <th style={{ padding: 12, fontWeight: 700, color: '#22223b' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod.id} style={{ background: editingId === prod.id ? '#e0e7ef' : '#fff', transition: 'background 0.2s' }}>
                <td style={{ padding: 10, textAlign: 'center' }}>
                  <img
                    src={prod.image}
                    alt={prod.title}
                    style={{ width: 48, height: 48, objectFit: 'contain', borderRadius: 8, border: '1px solid #eee' }}
                    onError={e => { e.target.onerror = null; e.target.src = 'https://cdn-icons-png.flaticon.com/512/3875/3875141.png'; }}
                  />
                </td>
                {editingId === prod.id ? (
                  <>
                    <td style={{ padding: 10 }}><input name="title" value={editData.title} onChange={handleEditChange} style={{ width: '100%', padding: 6, borderRadius: 4, border: '1px solid #ccc' }} /></td>
                    <td style={{ padding: 10 }}><input name="price" type="number" value={editData.price} onChange={handleEditChange} style={{ width: 80, padding: 6, borderRadius: 4, border: '1px solid #ccc' }} /></td>
                    <td style={{ padding: 10 }}><input name="category" value={editData.category} onChange={handleEditChange} style={{ width: 100, padding: 6, borderRadius: 4, border: '1px solid #ccc' }} /></td>
                    <td style={{ padding: 10 }}><input name="description" value={editData.description} onChange={handleEditChange} style={{ width: 180, padding: 6, borderRadius: 4, border: '1px solid #ccc' }} /></td>
                    <td style={{ padding: 10 }}><input name="rating" type="number" min={1} max={5} value={editData.rating} onChange={handleEditChange} style={{ width: 60, padding: 6, borderRadius: 4, border: '1px solid #ccc' }} /></td>
                    <td style={{ padding: 10 }}>
                      <button onClick={saveEdit} style={{ marginRight: 8, background: '#2563eb', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', cursor: 'pointer' }}>Save</button>
                      <button onClick={() => setEditingId(null)} style={{ background: '#bfc0c0', color: '#22223b', border: 'none', borderRadius: 4, padding: '6px 14px', cursor: 'pointer' }}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td style={{ padding: 10 }}>{prod.title}</td>
                    <td style={{ padding: 10 }}>${prod.price}</td>
                    <td style={{ padding: 10 }}>{prod.category}</td>
                    <td style={{ padding: 10, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{prod.description}</td>
                    <td style={{ padding: 10 }}>{prod.rating?.rate || 'N/A'}</td>
                    <td style={{ padding: 10 }}>
                      <button onClick={() => startEdit(prod)} style={{ marginRight: 8, background: '#f9dc5c', color: '#22223b', border: 'none', borderRadius: 4, padding: '6px 14px', cursor: 'pointer' }}>Edit</button>
                      <button onClick={() => handleDelete(prod.id)} style={{ background: '#ef8354', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', cursor: 'pointer' }}>Delete</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
