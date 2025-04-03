import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth"; // ✅ Include these

const firebaseConfig = {
    apiKey: "AIzaSyA7_wCNf7u3NGHJMvYgBrZvpoXDVsIWKPM",
    authDomain: "genz-wardrobe.firebaseapp.com",
    projectId: "genz-wardrobe",
    storageBucket: "genz-wardrobe.appspot.com",  // ✅ Corrected typo
    messagingSenderId: "653280374872",
    appId: "1:653280374872:web:7ad6897370826ef5c19a2d",
    measurementId: "G-G9EYH20583"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// ✅ Export auth functions properly
export { db, auth, onAuthStateChanged, signOut };
