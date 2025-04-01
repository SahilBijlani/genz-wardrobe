import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container text-center">
          <div className="row justify-content-center">
            {/* Developer Info */}
            <div className="col-md-6 mb-3">
              <p className="mb-0">
                <span className="text">Developed by</span> {" "}
                <span className="font-weight-bold">Sahil Bijlani</span>
              </p>
            </div>
          </div>
          
          {/* Social Media Links */}
          <div className="row justify-content-center">
            <div className="col-auto">
              <a
                href="https://github.com/sahilbijlani"
                target="_blank"
                rel="noreferrer"
                className="text-white fs-4 mx-3"
                title="GitHub"
              >
                <i className="fab fa-gitlab"></i>
              </a>
              <a
                href="https://gitlab.com/sahilbijlani"
                target="_blank"
                rel="noreferrer"
                className="text-white fs-4 mx-3"
                title="GitLab"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/sahil-bijlani-3802a920a/"
                target="_blank"
                rel="noreferrer"
                className="text-white fs-4 mx-3"
                title="LinkedIn"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://x.com/SahilB75903"
                target="_blank"
                rel="noreferrer"
                className="text-white fs-4 mx-3"
                title="Twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="https://www.instagram.com/sahil.bijlani.98/"
                target="_blank"
                rel="noreferrer"
                className="text-white fs-4 mx-3"
                title="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="row justify-content-center mt-4">
            <div className="col-md-6">
              <p className="mb-0">&copy; {new Date().getFullYear()} Sahil Bijlani. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
