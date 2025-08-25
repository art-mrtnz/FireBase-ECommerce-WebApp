import { db } from '../firebase';
import { doc, setDoc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';

// Create user document (already used in registration)
export async function createUser(uid, data) {
  await setDoc(doc(db, 'users', uid), data);
}

// Read user document
export async function getUser(uid) {
  const userDoc = await getDoc(doc(db, 'users', uid));
  return userDoc.exists() ? userDoc.data() : null;
}

// Update user document
export async function updateUser(uid, data) {
  await updateDoc(doc(db, 'users', uid), data);
}

// Delete user document
export async function deleteUser(uid) {
  await deleteDoc(doc(db, 'users', uid));
}
