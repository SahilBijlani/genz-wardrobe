    import React, { useState, useEffect } from "react";
    import { NavLink } from "react-router-dom";
    import { useSelector } from "react-redux";
    import { QRCodeCanvas } from "qrcode.react"; // ✅ Correct import
    import { auth, onAuthStateChanged, signOut } from "./firebase";

    const Navbar = () => {
        const [user, setUser] = useState(null);
        const state = useSelector((state) => state.handleCart);
        const [showPrime, setShowPrime] = useState(false);
        const [selectedPlan, setSelectedPlan] = useState("Basic");
    
        const loadRazorpayScript = () => {
            return new Promise((resolve) => {
                if (window.Razorpay) {
                    resolve(true);
                    return;
                }
    
                const script = document.createElement("script");
                script.src = "https://checkout.razorpay.com/v1/checkout.js";
                script.onload = () => {
                    resolve(true);
                };
                script.onerror = () => {
                    resolve(false);
                };
                document.body.appendChild(script);
            });
        };
    
        const handlePayment = async () => {
            const isLoaded = await loadRazorpayScript();
    
            if (!isLoaded) {
                alert("Failed to load Razorpay SDK. Check your internet connection.");
                return;
            }
    
            const selectedPlanDetails = planDetails[selectedPlan];
    
            const options = {
                key: "rzp_live_fsmqWmR1Y6YrdY",
                amount: selectedPlanDetails.price * 100,
                currency: "INR",
                name: "Genz Wardrobe",
                description: `Payment for ${selectedPlan} Plan`,
                handler: function (response) {
                    // alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
    
                    // ✅ Store the purchased plan in localStorage
                    localStorage.setItem("currentPlan", selectedPlan);
    
                    // ✅ Update state to reflect the new plan
                    setSelectedPlan(selectedPlan);  // Update selectedPlan in state
                    setShowPrime(false); // Close the modal after successful purchase
    
                    // Optionally, update the user in Firestore or database with the new plan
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
    
        useEffect(() => {
            const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
                setUser(currentUser);
            });
    
            // ✅ Correctly fetch stored plan and force re-render
            const storedPlan = localStorage.getItem("currentPlan");
            if (storedPlan) {
                setSelectedPlan(storedPlan);
            }
    
            return () => unsubscribe();
        }, []);
    
        const handleLogout = async () => {
            await signOut(auth);
            window.location.href = '/login';
        };
    
        const handlePlanSelect = (plan) => {
            setSelectedPlan(plan);
        };
    
        const upiID = "bijlanisahil511-1@okaxis";
        const planDetails = {
            Basic: {
                price: "19",
                label: "Basic ₹19 / month *",
                features: [
                    "✔ Free Standard Shipping",
                    "✔ Access to Limited Discounts",
                    "✔ Regular Customer Support"
                ],
            },
            Standard: {
                price: "99",
                label: "Standard ₹99 / month *",
                features: [
                    "✔ Faster Delivery (2-3 Days)",
                    "✔ Early Access to Sales",
                    "✔ Priority Customer Support",
                    "✔ Exclusive Member Discounts"
                ],
            },
            Premium: {
                price: "129",
                label: "Premium ₹129 / month *",
                features: [
                    "✔ Express Delivery (1-2 Days)",
                    "✔ Exclusive Members-Only Sales",
                    "✔ 24/7 Dedicated Customer Support",
                    "✔ Free Monthly Reward Voucher",
                    "✔ Birthday & Anniversary Special Offers"
                ],
            }
        };
    
        const upiLink = `upi://pay?pa=${upiID}&pn=Sahil%20Bijlani&tn=Join%20${selectedPlan}%20Plan&am=${planDetails[selectedPlan].price}&cu=INR`;
        return (
            <>
                <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3 sticky-top">
                    <div className="container">
                    <NavLink className="navbar-brand fw-bold fs-4 text-light ml-3" to="/">
                        <img
                            src="/assets/genz-logo.jpeg"
                            alt="Genz Wardrobe"
                            style={{
                            height: "40px",
                            width: "40px",
                            objectFit: "cover",
                            borderRadius: "50%",   // This makes it a perfect circle
                            border: "2px solid white" // Optional: white border around the circle
                            }}
                        />
                        </NavLink>
                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarContent"
                            aria-controls="navbarContent"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div className="collapse navbar-collapse" id="navbarContent">
                            <ul className="navbar-nav mx-auto">
                                <li className="nav-item"><NavLink className="nav-link text-light" to="/">Home</NavLink></li>
                                <li className="nav-item"><NavLink className="nav-link text-light" to="/product">Products</NavLink></li>
                                <li className="nav-item"><NavLink className="nav-link text-light" to="/about">About</NavLink></li>
                                <li className="nav-item"><NavLink className="nav-link text-light" to="/contact">Contact</NavLink></li>      
                                <li className="nav-item">
  <NavLink to="/deals" className="nav-link text-light position-relative">
    Offers
    <span className="badge bg-danger position-absolute top-0 start-100 translate-middle rounded-pill">
      New
    </span>
  </NavLink>
</li>
                             
                            </ul>

                            <div className="d-flex align-items-center">
                            {user ? (
                        <>
                            <NavLink to="/profile" className="btn btn-outline-light ml-2">
                                <i className="fa fa-user-circle"></i> Profile
                            </NavLink>

                        <button className="btn btn-warning ml-2" onClick={() => setShowPrime(true)}>
                            <i className="fa fa-star"></i> Join Prime
                        </button>

                        <button className="btn btn-danger ml-2" onClick={handleLogout}>
                            <i className="fa fa-sign-out-alt"></i> Logout
                        </button>
    </>
) : (
    <>
        <button className="btn btn-warning ml-2" onClick={() => setShowPrime(true)}>
            <i className="fa fa-star"></i> Join Prime
        </button>
        <NavLink to="/login" className="btn btn-outline-light ml-2">
            <i className="fa fa-sign-in-alt"></i> Login
        </NavLink>
        <NavLink to="/register" className="btn btn-outline-light ml-2">
            <i className="fa fa-user-plus me-1"></i> Register
        </NavLink>
    </>
)}

    <NavLink to="/cart" className="btn btn-outline-light ml-2">
        <i className="fa fa-shopping-cart"></i> Cart ({state.length})
    </NavLink>
    <NavLink to="/admin/dashboard" className="btn btn-outline-light ml-2">
    <i className="fa fa-tachometer"></i> Admin Dashboard
    </NavLink>
    </div>
</div>
</div>
</nav>

    {showPrime && (
        <div className="prime-modal">
            <div className="prime-overlay" onClick={() => setShowPrime(false)}></div>
            <div className="prime-container">
                {/* Close button at top-right corner */}
                <button className="close-btn" onClick={() => setShowPrime(false)}>✖</button>

                <h2 className="text-center mb-4">Upgrade to Prime</h2>
<div className="prime-cards">
    {["Basic", "Standard", "Premium"].map((plan, index) => (
        <div
            key={index}
            className={`prime-card ${plan.toLowerCase()} ${selectedPlan === plan ? "selected" : ""}`}
            onClick={() => handlePlanSelect(plan)}
        >
            <h3>{plan}</h3>
            {planDetails[plan].features.map((feature, idx) => (
                <p key={idx}>{feature}</p>
            ))}
            <button
                className={`btn ${plan === "Basic" ? "btn-secondary disabled" : "btn-primary disabled"}`}
                onClick={() => plan !== "Basic" && handlePayment(plan)}
            >
                {planDetails[plan].label}
            </button>
        </div>
    ))}
</div>
<span className="plan-info-text d-block mt-4">
    Note: You can manage and upgrade your plans in the profile settings.
</span>



                {selectedPlan !== "Basic" && (
                    <div className="qr-code-container d-none">
                        <h5>Scan to Join {selectedPlan}</h5>
                        <div className="qr-code-box">
                            <QRCodeCanvas value={upiLink} size={180} />
                            <p className="mt-2">or <a href={upiLink} className="text-primary" target="_blank" rel="noopener noreferrer">Click to Pay</a></p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )}

                    <style>{`
                    /* Navbar: Ensure padding and spacing are optimized */
                    .plan-info-text {
    font-size: 1.1rem; /* Slightly larger font size */
    font-weight: bold; /* Make text bold */
    color: #FF5733; /* A vibrant orange-red color (or any color of your choice) */
    text-align: center;
    margin-top: 1.5rem;
    font-family: 'Arial', sans-serif; /* Custom font family (optional) */
}

@media (max-width: 768px) {
    .navbar-nav {
        text-align: center;
    }
    .navbar-toggler {
        margin-right: 10px;
    }
    .d-flex.align-items-center {
        flex-direction: column;
        gap: 10px;
    }
    .btn {
        width: 100%; /* Make buttons full-width for easy tapping */
        margin-bottom: 5px;
    }
    
}

/* Ensure Navbar is Responsive */
@media (max-width: 768px) {
    .navbar-nav {
        text-align: center;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    .navbar-toggler {
        margin-right: 10px;
    }
    .d-flex.align-items-center {
        flex-direction: column;
        gap: 10px;
    }
    .btn {
        width: 100%; /* Full-width buttons for better tap targets */
        margin-bottom: 5px;
    }
}

/* Prime Subscription Modal - Mobile View */
@media (max-width: 768px) {
    .prime-container {
        padding: 20px;
        max-width: 95%;
        max-height: 90vh;
        overflow-y: auto; /* Prevent overflow */
    }
    .prime-cards {
        flex-direction: column;
        align-items: center;
        gap: 15px;
    }
    .prime-card {
        width: 100%;
        padding: 15px;
        text-align: center;
    }
    .qr-code-box {
        width: 100%;
        text-align: center;
        display: flex;
        justify-content: center;
    }
    .qr-code-box img {
        max-width: 150px; /* Prevent it from being too big */
    }
}

/* Fix QR Code Box for Small Screens */
@media (max-width: 480px) {
    .qr-code-box {
        padding: 10px;
        border-width: 1px;
    }
    .qr-code-box img {
        width: 120px; /* Resize QR code */
    }
}

/* Modal Layout Improvements */
.prime-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1050;
    backdrop-filter: blur(5px);
}
.prime-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
}
.close-btn {
    position: absolute;
    top: 10px;
    right: 15px;
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: red;
    transition: color 0.3s ease;
}
.prime-container {
    position: relative;
    background: #fff;
    padding: 40px;
    border-radius: 15px;
    text-align: center;
    max-width: 60%; /* Adjusted for mobile */
    max-height: 80vh; /* Prevents overflow */
    width: 100%;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
    animation: fadeIn 0.3s ease-in-out;
    overflow-y: auto; /* Allow scrolling */
}
.prime-cards {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 15px;
}
.prime-card {
    flex: 1;
    padding: 15px;
    min-width: 250px;
    max-width: 300px;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    text-align: center;
    cursor: pointer;
    transition: transform 0.2s ease-in-out;
}
.prime-card.selected {
    border: 2px solid #007bff;
    transform: scale(1.05);
}
.qr-code-container {
    margin-top: 20px;
}
.qr-code-box {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 15px;
    border: 2px solid #007bff;
    border-radius: 10px;
}
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
}

/* Mobile View Adjustments */
@media (max-width: 768px) {
    .prime-container {
        padding: 20px;
        max-width: 95%;
        max-height: 90vh;
    }
    .prime-cards {
        flex-direction: column;
        align-items: center;
        gap: 10px;
    }
    .prime-card {
        width: 100%;
    }
    .close-btn {
        font-size: 20px;
        top: 5px;
        right: 10px;
    }
}


                `}</style>
            </>
        );
    };
    

    export default Navbar;
