// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBkoQE2cxkAHbDy1U4VSPUx5iESmA5xLd8",
  authDomain: "e-commerce-app-f2ace.firebaseapp.com",
  projectId: "e-commerce-app-f2ace",
  storageBucket: "e-commerce-app-f2ace.firebasestorage.app",
  messagingSenderId: "1098653639161",
  appId: "1:1098653639161:web:9ce1c5a54ce20514005d28",
  measurementId: "G-0P6FJMWZBK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Auth and Firestore
const auth = getAuth(app);
const db = getFirestore(app);

export { app, analytics, auth, db };
