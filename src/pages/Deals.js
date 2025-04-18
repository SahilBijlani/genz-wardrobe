import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const Deals = () => {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();

  const addProduct = (product) => dispatch(addCart(product));

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      const jsonData = await response.json();

      const storedStock = JSON.parse(localStorage.getItem("productStocks")) || {};

      const updatedProducts = jsonData.map(product => {
        const stock = storedStock[product.id] ?? Math.floor(Math.random() * 50) + 1;
        const discount = Math.floor(Math.random() * 41) + 10;

        storedStock[product.id] = stock;

        return {
          ...product,
          stock,
          discount,
        };
      });

      localStorage.setItem("productStocks", JSON.stringify(storedStock));

      const sorted = updatedProducts.sort((a, b) => b.discount - a.discount);
      setProducts(sorted);
    };

    fetchProducts();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container my-4">
      <motion.div
  className="text-center mb-5 mt-4"
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  <span
    style={{
      background: "linear-gradient(to right, #ff416c, #ff4b2b)",
      padding: "6px 14px",
      color: "white",
      fontWeight: "bold",
      borderRadius: "20px",
      fontSize: "14px",
      letterSpacing: "1px",
      textTransform: "uppercase",
    }}
  >
    Offers
  </span>
  <h2
    style={{
      fontSize: "2.5rem",
      fontWeight: "800",
      marginTop: "15px",
      background: "linear-gradient(to right, #ff416c, #ff4b2b)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}
  >
    Super Saver Deals
  </h2>
  <p className="text-muted" style={{ fontSize: "16px" }}>
    Enjoy a minimum of <strong>30% discount</strong> on all hot picks!
  </p>
</motion.div>


        <div className="row">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="col-md-4 mb-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="card h-100 text-center shadow-sm">
                <img
                  src={product.image}
                  alt={product.title}
                  className="card-img-top p-3"
                  height="300"
                />
                <div className="card-body">
                  <h5 className="card-title">{product.title.substring(0, 14)}...</h5>
                  <p className="card-text">{product.description.substring(0, 90)}...</p>
                  <h6>
                    ₹{Math.round(product.price * 80)}{" "}
                    <small className="text-danger">(-{product.discount}%)</small>
                  </h6>
                  <p>
                    ⭐ {product.rating?.rate} | <strong>Stock:</strong> {product.stock}
                  </p>
                </div>
                <div className="card-body">
                  <Link to={`/product/${product.id}`} className="btn btn-dark m-1">
                    Buy Now
                  </Link>
                  <button
                    className="btn btn-dark m-1"
                    onClick={() => {
                      toast.success("Added to cart");
                      addProduct(product);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Deals;
