import React, { useState, useEffect } from "react";
import { auth, onAuthStateChanged, signOut } from "../firebase";
import { useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components";

const Profile = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });

        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/login");
    };

    return (
        <>
            <Navbar /> {/* ✅ Keeping UI Consistent */}

            <div className="container my-5 py-4">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card shadow-lg border-0 rounded-lg overflow-hidden">
                            
                            {/* Profile Banner */}
                            <div className="text-white text-center">
                                <h3 className="mb-0">My Profile</h3>
                            </div>

                            <div className="p-4 text-center">
                                {/* Profile Image */}
                                <img
                                    src="https://www.w3schools.com/howto/img_avatar.png"
                                    alt="Profile"
                                    className="rounded-circle border"
                                    width="120"
                                />

                                {/* User Info */}
                                <h4 className="mt-3 fw-bold">{user?.email || "User"}</h4>
                                <p className="text-muted">Welcome to your profile page</p>

                                {/* Logout Button */}
                                <button className="btn btn-dark w-100 mt-3" onClick={handleLogout}>
                                    <i className="fa fa-sign-out-alt me-2 mb"></i> Logout
                                </button>
                            </div>
                        </div>
                        <br /><br /><br /><br /><br /><br />
                    </div>
                </div>
            </div>

            <Footer /> {/* ✅ Keeping UI Consistent */}
        </>
    );
};

export default Profile;
