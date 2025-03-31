// Import Firebase modules
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";


// Firebase config (replace with your credentials)
const firebaseConfig = {
    apiKey: "AIzaSyA7_wCNf7u3NGHJMvYgBrZvpoXDVsIWKPM",
    authDomain: "genz-wardrobe.firebaseapp.com",
    projectId: "genz-wardrobe",
    storageBucket: "genz-wardrobe.firebasestorage.app",
    messagingSenderId: "653280374872",
    appId: "1:653280374872:web:7ad6897370826ef5c19a2d",
    measurementId: "G-G9EYH20583"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export { onAuthStateChanged, signOut };
export default app;
