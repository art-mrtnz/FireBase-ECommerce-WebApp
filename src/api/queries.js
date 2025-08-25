import axios from 'axios';

const API_BASE = 'https://fakestoreapi.com';

export const fetchProducts = async () => {
  const { data } = await axios.get(`${API_BASE}/products`);
  return data;
};

export const fetchCategories = async () => {
  const { data } = await axios.get(`${API_BASE}/products/categories`);
  return data;
};

export const fetchProductsByCategory = async (category) => {
  const encodedCategory = encodeURIComponent(category);
  const { data } = await axios.get(`${API_BASE}/products/category/${encodedCategory}`);
  return data;
};
