import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Footer } from '../components';

const Unauthorized = () => {
  return (
    <>
      <Navbar />
      <div className="container my-5 py-5 d-flex flex-column align-items-center justify-content-center text-center">
        <div className="bg-white rounded p-5 w-100" style={{ maxWidth: '600px' }}>
          <h1 className="display-4 text-danger mb-4">
            <i className="fa fa-ban me-2"></i>403 Forbidden
          </h1>
          <p className="lead text-muted mb-4">
            You do not have the necessary permissions to access this page.
          </p>
          <p className="text-muted mb-4">
            If you believe this is an error, please contact your administrator or support team.
          </p>
          <Link to="/" className="btn btn-outline-primary">
            <i className="fa fa-home me-2"></i>Return to Homepage
          </Link>
        </div>
      </div>
      <br /><br /><br /><br />
      <Footer />
    </>
  );
};


export default Unauthorized;
