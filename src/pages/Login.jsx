import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../components/firebase"; // Firebase authentication
import { Footer, Navbar } from "../components";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");


  const handleLogin = async (e) => {
    e.preventDefault();
  
    // Clear previous errors
    setEmailError("");
    setPasswordError("");
    setError("");
  
    try {
      // Attempt to sign in with Firebase authentication
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/"); // Redirect on successful login
    } catch (error) {
      const errorCode = error.code;
  
      // Handle specific Firebase errors
      if (errorCode === "auth/user-not-found") {
        setEmailError("No user found with this email.");
      } else if (errorCode === "auth/invalid-email") {
        setEmailError("Please enter a valid email address.");
      } else if (errorCode === "auth/wrong-password") {
        setPasswordError("Incorrect password.");
      } else {
        // Only set the general error if no specific error is set
        if (!emailError && !passwordError) {
          setError("Login failed. Try again.");
        }
      }
    }
  };
  
  

  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <h1 className="text-center">Login</h1>
        <hr />
        <div className="row my-4 h-100">
          <div className="col-md-4 col-lg-4 col-sm-8 mx-auto">
            {error && <p className="text-danger">{error}</p>}
            <form onSubmit={handleLogin}>
              <div className="my-3">
                <label htmlFor="Email">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  id="Email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="my-3">
                <label htmlFor="Password">Password</label>
                <input
                  type="password"
                  className="form-control"
                  id="Password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="my-3">
                <p>
                  New here?{" "}
                  <Link to="/register" className="text-decoration-underline text-info">
                    Register
                  </Link>
                </p>
              </div>
              <div className="text-center">
                <button className="my-2 mx-auto btn btn-dark mb-4" type="submit">
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <br /><br /><br /><br /><br /><br /><br /><br />
      <Footer />
    </>
  );
};

export default Login;
