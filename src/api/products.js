import { db } from '../firebase';
import { collection, addDoc, getDocs, doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';

const productsCol = collection(db, 'products');

// Create a new product
export async function createProduct(data) {
  const docRef = await addDoc(productsCol, data);
  return docRef.id;
}

// Get all products
export async function getAllProducts() {
  const snapshot = await getDocs(productsCol);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Get a single product by ID
export async function getProduct(id) {
  const docRef = doc(db, 'products', id);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
}

// Update a product by ID
export async function updateProduct(id, data) {
  const docRef = doc(db, 'products', id);
  await updateDoc(docRef, data);
}

// Delete a product by ID
export async function deleteProduct(id) {
  const docRef = doc(db, 'products', id);
  await deleteDoc(docRef);
}
