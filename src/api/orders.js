import { db } from '../firebase';
import { collection, addDoc, getDocs, doc, getDoc, query, where, orderBy } from 'firebase/firestore';

const ordersCol = collection(db, 'orders');

// Create a new order
export async function createOrder(orderData) {
  // orderData should include: userId, products (array), totalPrice, createdAt
  const docRef = await addDoc(ordersCol, orderData);
  return docRef.id;
}

// Get all orders for a user (order history)
export async function getUserOrders(userId) {
  const q = query(ordersCol, where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Get a single order by ID
export async function getOrder(id) {
  const docRef = doc(db, 'orders', id);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
}
