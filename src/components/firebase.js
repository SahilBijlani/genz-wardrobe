// Import core functions
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAxRJDIKmySWxVJhdWCcmPRvn1Q2QlhORo",
  authDomain: "genz-wardrobe-32d8f.firebaseapp.com",
  projectId: "genz-wardrobe-32d8f",
  storageBucket: "genz-wardrobe-32d8f.firebasestorage.app",
  messagingSenderId: "626465589457",
  appId: "1:626465589457:web:3e9c3e3189977ceb3d5df0",
  measurementId: "G-SX829H99F0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth and firestore
const auth = getAuth(app);
const db = getFirestore(app);

// ✅ Also export helpers like onAuthStateChanged and signOut
export { auth, db, onAuthStateChanged, signOut };
