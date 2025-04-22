import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { auth, db, onAuthStateChanged } from "../components/firebase";
import { doc, getDoc } from "firebase/firestore";

const ProtectedRoute = ({ children }) => {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists() && userSnap.data().role === "admin") {
          setIsAdmin(true);
        }
      }
      setCheckingAuth(false);
    });

    return () => unsubscribe();
  }, []);

  if (checkingAuth) {
    return <div className="text-center mt-5">Checking access...</div>;
  }

  return isAdmin ? children : <Navigate to="/unauthorized" replace />;
};

export default ProtectedRoute;
