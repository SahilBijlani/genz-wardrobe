import React from "react";
import { motion } from "framer-motion";
import AIChat from "./AIChat";

const Home = () => {
  return (
    <>
      <div className="hero border-1 pb-3">
        <div className="card bg-light text-white border-0 mx-3">
          <img
            className="card-img img-fluid mt-3 ml-2"
            src="./assets/main.png.jpg"
            alt="Card"
            style={{ width: "1920px", height: "650px", objectFit: "cover" }}
          />
          <div className="card-img-overlay d-flex align-items-center">
  <div className="container mt-4">
    <motion.h5
      className="card-title fs-1 text fw-lighter"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      New Season Arrivals
    </motion.h5>
    <motion.p
      className="card-text fs-5 d-none d-sm-block"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
    >
      Discover the latest trends with our new season arrivals. From stylish
      essentials to statement pieces, we bring you fashion-forward outfits
      designed for every occasion. Elevate your wardrobe with fresh styles,
      premium fabrics, and effortless elegance. Shop now and redefine your look!
    </motion.p>
  </div>
</div>
        </div>
      </div>
      <AIChat />
    </>
    
  );
};

export default Home;
