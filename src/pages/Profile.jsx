import React, { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components";
import { auth, db } from "../components/firebase.js";

const Profile = () => {
    const [user, setUser] = useState(null);
    const [userPlan, setUserPlan] = useState("Loading...");
    const [userRole, setUserRole] = useState("Loading...");
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                await fetchUserDetails(currentUser.uid);
            }
        });

        // Load plan from Firestore instead of localStorage
        const storedPlan = localStorage.getItem("currentPlan");
        if (storedPlan) {
            setUserPlan(storedPlan);
        }

        return () => unsubscribe();
    }, []);

    const fetchUserDetails = async (uid) => {
        try {
            const userDoc = await getDoc(doc(db, "users", uid));
            if (userDoc.exists()) {
                const data = userDoc.data();
                const plan = data.plan || "Basic"; // Default to Basic if no plan in Firestore
                setUserPlan(plan);
                setUserRole(data.role || "user");
            } else {
                setUserPlan("No Plan Found");
                setUserRole("Unknown");
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
            setUserPlan("Error loading plan");
            setUserRole("Error loading role");
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/login");
    };

    // 🔥 Razorpay Payment Integration
    const handleUpgrade = async () => {
        const loadRazorpayScript = () => {
            return new Promise((resolve) => {
                if (window.Razorpay) {
                    resolve(true);
                    return;
                }

                const script = document.createElement("script");
                script.src = "https://checkout.razorpay.com/v1/checkout.js";
                script.onload = () => resolve(true);
                script.onerror = () => resolve(false);
                document.body.appendChild(script);
            });
        };

        const planDetails = {
            Basic: { price: "19" }, // Use actual prices
            Standard: { price: "99" },
            Premium: { price: "129" },
        };

        const selectedPlan = "Premium"; // or allow user to choose plan

        const isLoaded = await loadRazorpayScript();
        if (!isLoaded) {
            alert("Failed to load Razorpay SDK. Check your internet.");
            return;
        }

        const options = {
            key: "rzp_live_fsmqWmR1Y6YrdY",
            amount: planDetails[selectedPlan].price * 100,
            currency: "INR",
            name: "Genz Wardrobe",
            description: `Payment for ${selectedPlan} Plan`,
            handler: async function (response) {
                // alert(`Payment successful! ID: ${response.razorpay_payment_id}`);

                // Save plan to Firestore
                try {
                    await setDoc(doc(db, "users", user.uid), {
                        plan: selectedPlan,
                    }, { merge: true }); // merge keeps other user fields untouched

                    setUserPlan(selectedPlan); // update immediately
                    localStorage.setItem("currentPlan", selectedPlan); // save to localStorage for quick access
                } catch (error) {
                    console.error("Failed to update plan in Firestore:", error);
                    alert("Error updating your plan.");
                }
            },
            prefill: {
                name: user?.displayName || "John Doe",
                email: user?.email || "johndoe@example.com",
                contact: user?.phoneNumber || "8080490340",
            },
            theme: {
                color: "#3399cc",
            },
            payment_capture: 1,
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    return (
        <>
            <Navbar />
            <div className="container py-5 mt-4">
                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-6">
                        <div className="card border-0 shadow-lg">
                            <div className="card-header bg-dark text-white text-center py-4">
                                <img
                                    src="https://www.w3schools.com/howto/img_avatar.png"
                                    alt="User Avatar"
                                    className="rounded-circle shadow"
                                    width="120"
                                />
                                <h3 className="mt-3 mb-0">{user?.email || "Guest User"}</h3>
                                <p className="mb-0">Welcome to your profile dashboard</p>
                            </div>
                            <div className="card-body p-4">
                                <div className="mb-3 text-center">
                                    <h5 className="fw-semibold mb-1">
                                        Subscription Plan:{" "}
                                        <span className="badge bg-info text-dark fs-6 px-3 py-2">
                                            {userPlan}
                                        </span>
                                    </h5>
                                </div>

                                <div className="mb-3 text-center">
                                    <h5 className="fw-semibold mb-1">
                                        User Role:{" "}
                                        <span
                                            className={`badge ${
                                                userRole === "admin" ? "bg-success" : "bg-dark"
                                            } text-light fs-6 px-3 py-2`}
                                        >
                                            {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
                                        </span>
                                    </h5>
                                </div>

                                {/* Conditionally render Upgrade Plan button if user is not on Premium */}
                                {userPlan !== "Premium" && (
                                    <div className="text-center mt-4">
                                        <button className="btn btn-outline-primary" onClick={handleUpgrade}>
                                            <i className="fas fa-star me-2"></i> Upgrade Plan
                                        </button>
                                    </div>
                                )}

                                <hr />

                                <div className="d-grid">
                                    <button className="btn btn-outline-danger" onClick={handleLogout}>
                                        <i className="fas fa-sign-out-alt me-2"></i> Logout
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="text-center mt-4 text-muted small">
                            Need help? <a href="/contact">Contact Support</a>
                        </div>
                    </div>
                </div>
            </div>
            <br /><br /><br />
            <Footer />
        </>
    );
};

export default Profile;
