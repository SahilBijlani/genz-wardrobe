import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth"; // ✅ Include these

const firebaseConfig = {
    apiKey: "AIzaSyAtgtFA27JVjC4UycNpjduNsAUIB_-0jq4",
    authDomain: "genz-wardrobe-ae892.firebaseapp.com",
    projectId: "genz-wardrobe-ae892",
    storageBucket: "genz-wardrobe-ae892.firebasestorage.app",
    messagingSenderId: "582922715556",
    appId: "1:582922715556:web:49214407901fb6b9bbc131"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// ✅ Export auth functions properly
export { db, auth, onAuthStateChanged, signOut };
