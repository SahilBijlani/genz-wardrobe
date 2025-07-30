import React, { useState, useEffect } from "react";
import { Footer, Navbar } from "../components";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

// Spinning Wheel Component
const SpinningWheel = () => {
  return (
    <div className="spinning-wheel-container">
      <div className="spinning-wheel"></div>
    </div>
  );
};

const Checkout = () => {
  const state = useSelector((state) => state.handleCart);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [discountType, setDiscountType] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [eligibleForFreeShipping, setEligibleForFreeShipping] = useState(false);
  const [loading, setLoading] = useState(false);  // Loading state to control spinner visibility

  const coupons = {
    "WELCOME10": { type: "percentage", value: 10 },
    "SAVE15": { type: "percentage", value: 15 },
    "FESTIVE50": { type: "percentage", value: 50 },
    "BIGSALE": { type: "percentage", value: 250 },
    "NEWUSER20": { type: "percentage", value: 20 },
    "SUMMER25": { type: "percentage", value: 25 },
  };

  const subtotal = state.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingThreshold = 5030; 
  const shipping = subtotal * 80 >= shippingThreshold ? 0 : 30.0;
  
  useEffect(() => {
    setEligibleForFreeShipping(subtotal * 80 >= shippingThreshold);
  }, [subtotal]);
  
  let discountAmount =
    discountType === "percentage" ? subtotal * 80 * (discount / 100) : discount;
  
  let totalAmount = Math.max(
    Math.round(subtotal * 80 - discountAmount + shipping), 
    0
  );
  
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);
  
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [error]);
    
  const applyCoupon = () => {
    if (discount > 0) {
      setError(
        "You cannot use more than one coupon at a time. Please remove the current coupon first."
      );
      return;
    }

    const appliedCoupon = coupons[coupon.toUpperCase()];
    if (appliedCoupon) {
      setDiscount(appliedCoupon.value);
      setDiscountType(appliedCoupon.type);
      setMessage(`Hurrah! Coupon code "${coupon.toUpperCase()}" applied successfully!`);
      setError("");
      setCoupon("");
    } else {
      setDiscount(0);
      setDiscountType(null);
      setMessage("");
      setError("Invalid Coupon Code");
    }
  };

  const removeCoupon = () => {
    setDiscount(0);
    setDiscountType(null);
    setMessage("Coupon removed successfully.");
    setError("");
  };
  
  let upiID = "bijlanisahil511-1@okaxis";
  let upiURL = `upi://pay?pa=${upiID}&pn=Sahil Bijlani&am=${totalAmount}&cu=INR`;

  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <h1 className="text-center">Checkout</h1>
        <hr />
        {message && <div className="alert alert-success text-center">{message}</div>}
        {totalAmount >= shippingThreshold ? (
        <div className="alert alert-success text-center">
          🎉 Hurrah! Free delivery unlocked!
        </div>
      ) : (
        <div className="alert alert-warning text-center">
          Add products worth ₹{shippingThreshold - totalAmount} more to unlock FREE DELIVERY!
        </div>
      )}
        {state.length ? (
          <div className="container py-3">
            {/* Add loading spinner if still loading */}
            {loading ? <SpinningWheel /> : (
            <div className="row my-4">
              <div className="col-md-6">
                <div className="card">
                  <div className="card-header bg-light">
                    <h5>Order Summary</h5>
                  </div>
                  <div className="card-body">
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item d-flex justify-content-between">
                      Products <span>₹{Math.round(subtotal * 80)}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between">
                      Shipping <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                    </li>
                    {discount > 0 && (
                      <li className="list-group-item d-flex justify-content-between text-success">
                        Discount <span>-₹{Math.round(discountAmount)}</span>
                      </li>
                    )}
                    <li className="list-group-item d-flex justify-content-between">
                      <strong>Total</strong> <strong>₹{totalAmount}</strong>
                    </li>
                  </ul>
                    <hr />
                    <div className="mt-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Coupon Code"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        disabled={discount > 0}
                      />
                      <button className="btn btn-dark mt-2" onClick={applyCoupon} disabled={discount > 0}>
                        Apply Coupon
                      </button>
                      {discount > 0 && (
                        <button className="btn btn-danger mt-2" onClick={removeCoupon}>
                          Remove Coupon
                        </button>
                      )}
                      {error && <p className="text-danger mt-2">{error}</p>}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6 text-center">
                <div className="card">
                  <div className="card-body">
                    <h4 className="mb-4">Pay via QR</h4>
                    <div className="mb-3">
                      <QRCodeCanvas value={upiURL} size={250} />
                    </div>
                    <p>Scan the QR Code to complete your payment.</p>
                    <small className="text-muted">
                      If you face any issues, you can manually use the UPI ID: <strong>{upiID}</strong>
                    </small>
                  </div>
                </div>
              </div>
            </div>)}
          </div>
        ) : (
          <div className="container text-center py-5">
            <h4 className="display-5">No items in Cart</h4>
            <Link to="/" className="btn btn-outline-dark">
              <i className="fa fa-arrow-left"></i> Continue Shopping
            </Link>
          </div>
        )}
      </div>
      <br /><br /><br /><br /><br /><br />
      <br /><br /><br /><br />
      <Footer />
    </>
  );
};

export default Checkout;
