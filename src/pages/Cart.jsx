import React, { useState } from "react";
import { Footer, Navbar } from "../components";
import { useSelector, useDispatch } from "react-redux";
import { addCart, delCart } from "../redux/action";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // adjust path if needed
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const state = useSelector((state) => state.handleCart);
  const dispatch = useDispatch();
  const { user } = useAuth(); // 👈 get current user
  const navigate = useNavigate();

  // Modal state
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleCheckout = () => {
    if (user) {
      navigate("/checkout");
    } else {
      setShowLoginModal(true); // Show login modal instead of alert
    }
  };

  const EmptyCart = () => {
    return (
      <>
        <div className="container my-5 d-flex flex-column align-items-center justify-content-center text-center">
          <div className="card border-0 p-5" style={{ maxWidth: '600px' }}>
            <div className="card-body">
              <h1 className="display-4 text-secondary mb-4">
                <i className="fa fa-shopping-cart me-2"></i>Your Cart is Empty
              </h1>
              <p className="lead text-muted mb-4">
                Looks like you haven't added anything to your cart yet.
              </p>
              <Link to="/" className="btn btn-outline-primary btn-lg">
                <i className="fa fa-arrow-left me-2"></i>Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  };

  const addItem = (product) => {
    dispatch(addCart(product));
  };

  const removeItem = (product) => {
    dispatch(delCart(product));
  };

  const ShowCart = () => {
    let subtotal = 0;
    let shipping = 30.0;
    let totalItems = 0;
    state.forEach((item) => {
      subtotal += item.price * item.qty * 80;
      totalItems += item.qty;
    });

    return (
      <>
        <section className="h-100 gradient-custom">
          <div className="container py-5">
            <div className="row d-flex justify-content-center my-4">
              <div className="col-md-8">
                <div className="card mb-4">
                  <div className="card-header py-3">
                    <h5 className="mb-0">Item List</h5>
                  </div>
                  <div className="card-body">
                    {state.map((item) => (
                      <div key={item.id}>
                        <div className="row d-flex align-items-center">
                          <div className="col-lg-3 col-md-12">
                            <div
                              className="bg-image rounded"
                              data-mdb-ripple-color="light"
                            >
                              <img
                                src={item.image}
                                alt={item.title}
                                width={100}
                                height={75}
                              />
                            </div>
                          </div>

                          <div className="col-lg-5 col-md-6">
                            <p>
                              <strong>{item.title}</strong>
                            </p>
                          </div>

                          <div className="col-lg-4 col-md-6">
                            <div
                              className="d-flex mb-4"
                              style={{ maxWidth: "300px" }}
                            >
                              <button
                                className="btn px-3"
                                onClick={() => removeItem(item)}
                              >
                                <i className="fas fa-minus"></i>
                              </button>

                              <p className="mx-5">{item.qty}</p>

                              <button
                                className="btn px-3"
                                onClick={() => addItem(item)}
                              >
                                <i className="fas fa-plus"></i>
                              </button>
                            </div>

                            <p className="text-start text-md-center">
                              <strong>
                                <span className="text-muted">{item.qty}</span>{" "}
                                x ₹{item.price * 80}
                              </strong>
                            </p>
                          </div>
                        </div>

                        <hr className="my-4" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card">
                  <div className="card-header py-3 bg-light">
                    <h5 className="mb-0">Order Summary</h5>
                  </div>
                  <div className="card-body">
                    <ul className="list-group list-group-flush">
                      <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 pb-0">
                        Products ({totalItems})<span>₹{Math.round(subtotal)}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                        Shipping
                        <span>₹{shipping}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                        <div>
                          <strong>Total amount</strong>
                        </div>
                        <span>
                          <strong>₹{Math.round(subtotal + shipping)}</strong>
                        </span>
                      </li>
                    </ul>

                    <button
                      onClick={handleCheckout}
                      className="btn btn-dark btn-lg btn-block mb-4"
                    >
                      Go to checkout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  };

  return (
    <>
      <Navbar />
      <div className="container my-3 py-4 mb-4">
        <h1 className="text-center mb-4 mt-4 mb-4">Cart</h1>
        <hr />
        {state.length > 0 ? <ShowCart /> : <EmptyCart />}
      </div>

      {/* Modal for login */}
      {showLoginModal && (
        <>
          <div className="modal fade show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Login Required</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowLoginModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <p>You need to be logged in to proceed to checkout.</p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => setShowLoginModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-dark"
                    onClick={() => {
                      setShowLoginModal(false);
                      navigate("/login");
                    }}
                  >
                    Login Now
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
<br /><br />
      <Footer />

      {/* Add styles for the modal animation */}
      <style>
        {`
          /* Smooth fade and scale effect for the modal */
          .modal.fade .modal-dialog {
            transition: transform 0.3s ease-out;
            transform: scale(0.7);
          }

          .modal.show .modal-dialog {
            transform: scale(1);
          }

          /* Modal backdrop fade-in effect */
          .modal-backdrop.fade {
            opacity: 0;
            transition: opacity 0.3s ease-in-out;
          }

          .modal-backdrop.show {
            opacity: 0.5;
          }
        `}
      </style>
    </>
  );
};

export default Cart;
