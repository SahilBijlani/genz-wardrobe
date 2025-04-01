import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { Footer, Navbar } from "../components";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validate email format
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!isValidEmail(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (formData.message.trim().length < 10) {
      setError("Message should be at least 10 characters long.");
      return;
    }

    setLoading(true);

    emailjs
      .send(
        "service_7gu88yx", // Replace with your EmailJS Service ID
        "template_plhsgkw", // Replace with your EmailJS Template ID
        formData,
        "LhurD_t7uWwbXQBUY" // Replace with your EmailJS Public Key
      )
      .then(
        (response) => {
          console.log("Email sent successfully!", response.status, response.text);
          setSubmitted(true);
          setLoading(false);
        },
        (err) => {
          console.error("Failed to send email:", err);
          setError("Failed to send message. Please try again later.");
          setLoading(false);
        }
      );
  };

  return (
    <>
      <Navbar />
      <div className="container my-3 py-4">
        <h1 className="text-center mb-4 mt-4">Contact Us</h1>
        <hr />
        
        <div className="row my-4 h-120">
          <div className="col-md-6 col-lg-5 col-sm-8 mx-auto">
            {submitted ? (
                <div className="d-flex align-items-center mb-4">
                  <div className="alert alert-success text-center mt-4 mb-4 flex-grow-1">
                    <h5 className="card-title text-red mt-4 mb-4">✅ Success!</h5>
                    <p className="card-text mt-4 mb-4">
                      Your message has been successfully sent. We appreciate your feedback and will get back to you as soon as possible. 
                    </p>
                  </div>
                </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {error && <p className="alert alert-danger">{error}</p>}

                <div className="form-group my-3">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group my-3">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group my-3">
                  <label htmlFor="message">Message</label>
                  <textarea
                    rows={5}
                    className="form-control"
                    id="message"
                    name="message"
                    placeholder="Enter your message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="text-center mb-4">
                  <button className="my-2 px-4 btn btn-dark" type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Send"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
        <br />
      </div>
      <Footer />
    </>
  );
};

export default ContactPage;
