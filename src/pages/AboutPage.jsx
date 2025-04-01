import React from 'react';
import { Footer, Navbar } from "../components";
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <motion.div 
        className="container my-3 py-3"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          About Us
        </motion.h1>
        <hr />
        <motion.p 
          className="lead text-center mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          GenZ Wardrobe is more than just a fashion brand – it’s a movement that defines the bold, dynamic, and ever-evolving spirit of the new generation. We believe that fashion is an extension of one’s personality, and our mission is to provide trendy, high-quality, and affordable clothing that empowers individuals to express themselves with confidence.
        </motion.p>

        <motion.h2 
          className="text-center py-4 mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          Our Products
        </motion.h2>

        <div className="row mb-4">
          {[
            { title: "Men's Clothing", img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600" },
            { title: "Women's Clothing", img: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=600" },
            { title: "Jewelery", img: "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=600" },
            { title: "Electronics", img: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=600" }
          ].map((product, index) => (
            <div className="col-md-3 col-sm-6 mb-3 px-3" key={index}>
              <motion.div 
                className="card h-100"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
              >
                <img className="card-img-top img-fluid" src={product.img} alt="" height={160} />
                <div className="card-body">
                  <h5 className="card-title text-center">{product.title}</h5>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
      <Footer />
    </>
  );
};

export default AboutPage;
