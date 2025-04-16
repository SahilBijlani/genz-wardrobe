// Import core functions
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAtgtFA27JVjC4UycNpjduNsAUIB_-0jq4",
  authDomain: "genz-wardrobe-ae892.firebaseapp.com",
  projectId: "genz-wardrobe-ae892",
  storageBucket: "genz-wardrobe-ae892.firebasestorage.app",
  messagingSenderId: "582922715556",
  appId: "1:582922715556:web:49214407901fb6b9bbc131",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth and firestore
const auth = getAuth(app);
const db = getFirestore(app);

// ✅ Also export helpers like onAuthStateChanged and signOut
export { auth, db, onAuthStateChanged, signOut };
