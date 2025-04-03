import React, { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore"; // ✅ Correct Firestore imports
import { useNavigate } from "react-router-dom"; 
import { Navbar, Footer } from "../components";
import { auth, db } from "../components/firebase.js"; 


const Profile = () => {
    const [user, setUser] = useState(null);
    const [userPlan, setUserPlan] = useState("Loading..."); 
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                await fetchUserPlan(currentUser.uid);
            }
        });

        return () => unsubscribe();
    }, []);

    const fetchUserPlan = async (uid) => {
        try {
            const userDoc = await getDoc(doc(db, "users", uid));
            if (userDoc.exists()) {
                setUserPlan(userDoc.data().plan || "Free Plan"); 
            } else {
                setUserPlan("No Plan Found");
            }
        } catch (error) {
            console.error("Error fetching user plan:", error);
            setUserPlan("Error loading plan");
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/login");
    };

    return (
        <>
            <Navbar />

            <div className="container my-5 py-4">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card shadow-lg border-0 rounded-lg overflow-hidden">
                            
                            <div className="text-white text-center">
                                <h3 className="mb-0">My Profile</h3>
                            </div>

                            <div className="p-4 text-center">
                                <img
                                    src="https://www.w3schools.com/howto/img_avatar.png"
                                    alt="Profile"
                                    className="rounded-circle border"
                                    width="120"
                                />

                                <h4 className="mt-3 fw-bold">{user?.email || "User"}</h4>
                                <p className="text-muted">Welcome to your profile page</p>

                                <div className="mt-3">
                                    <strong>Current Plan:</strong> <span className="text-primary">{userPlan}</span>
                                </div>

                                <button className="btn btn-dark w-100 mt-3" onClick={handleLogout}>
                                    <i className="fa fa-sign-out-alt me-2"></i> Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <br /><br /><br /><br /><br /><br />
            <Footer />
        </>
    );
};

export default Profile;
