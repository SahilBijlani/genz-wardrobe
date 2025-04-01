import React from "react";
import { Footer, Navbar } from "../components";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";  // Use QRCodeCanvas

const Checkout = () => {
  const state = useSelector((state) => state.handleCart);

  const EmptyCart = () => (
    <div className="container text-center py-5">
      <h4 className="display-5">No items in Cart</h4>
      <Link to="/" className="btn btn-outline-dark">
        <i className="fa fa-arrow-left"></i> Continue Shopping
      </Link>
    </div>
  );

  const ShowCheckout = () => {
    let subtotal = state.reduce((acc, item) => acc + item.price * item.qty, 0);
    let shipping = 30.0;
    let totalAmount = Math.round(subtotal * 80 + shipping);

    let upiID = "bijlanisahil511-1@okaxis"; // Replace with your actual UPI ID
    let upiURL = `upi://pay?pa=${upiID}&pn=Sahil Bijlani&am=${totalAmount}&cu=INR`;

    // Debug: Log the unencoded UPI URL
    console.log("Unencoded UPI URL:", upiURL);

    // Encode the UPI URL properly
    let encodedUpiURL = encodeURIComponent(upiURL);

    // Debug: Log the encoded UPI URL
    console.log("Encoded UPI URL:", encodedUpiURL);

    return (
      <div className="container py-5">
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
                    Shipping <span>₹{shipping}</span>
                  </li>
                  <li className="list-group-item d-flex justify-content-between">
                    <strong>Total</strong> <strong>₹{(subtotal * 80 + shipping).toFixed(2)}</strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-6 text-center">
            <div className="card">
              <div className="card-body">
                <h4 className="mb-4">Pay via QR code</h4>
                {/* Use the QRCodeCanvas component to generate the QR code */}
                <div className="mb-3">
                  <QRCodeCanvas value={upiURL} size={250} />
                </div>
                <p>Scan the QR Code to complete your payment.</p>
                <small className="text-muted">
                  If you face any issues, you can also manually use the UPI ID: <strong>{upiID}</strong>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <h1 className="text-center">Checkout</h1>
        <hr />
        {state.length ? <ShowCheckout /> : <EmptyCart />}
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
