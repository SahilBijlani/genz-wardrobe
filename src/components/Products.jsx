import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Products = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState(data);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      // Real API URL
      const response = await fetch("https://fakestoreapi.com/products");  // You can replace this with your actual product API endpoint here
      const jsonData = await response.json();
      setData(jsonData);
      setFilter(jsonData);
      setLoading(false);
    };
    getProducts();
  }, []);

  const filterProduct = (cat) => {
    const updatedList = data.filter((item) => item.category === cat);
    setFilter(updatedList);
  };
  
  const Loading = () => (
    <div className="col-12 py-5 text-center">
      <Skeleton height={40} width={560} />
      <Skeleton height={300} width={300} />
    </div>
  );

  const ShowProducts = () => {
    return (
      <>
        <div className="buttons text-center py-">
          <button className="btn btn-outline-dark m-2" onClick={() => setFilter(data)}>All</button>
          <button className="btn btn-outline-dark m-2" onClick={() => filterProduct("men's clothing")}>Men's Clothing</button>
          <button className="btn btn-outline-dark m-2" onClick={() => filterProduct("women's clothing")}>Women's Clothing</button>
          <button className="btn btn-outline-dark m-2" onClick={() => filterProduct("jewelery")}>Jewelry</button>
          <button className="btn btn-outline-dark m-2" onClick={() => filterProduct("electronics")}>Electronics</button>
        </div>

        <div className="row">
          {filter.map((product, index) => (
            <motion.div
              key={product.id}
              className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card text-center h-100">
                <motion.img
                  className="card-img-top p-3"
                  src={product.image}
                  alt="Card"
                  height={300}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="card-body">
                  <h5 className="card-title">{product.title.substring(0, 12)}...</h5>
                  <p className="card-text">{product.description.substring(0, 90)}...</p>
                </div>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex justify-content-between align-items-center ml-4 mr-4">
                    {/* Price */}
                    <span className="lead ml-4 mr-4">
                      ₹ {Math.round(product.price * 80)}
                      <small className="text-danger ml-2">(-{Math.floor(Math.random() * 41) + 10}%)</small>
                    </span>

                    {/* Rating */}
                    <p className="lead mb-0">
                      {product.rating && product.rating.rate} <i className="fa fa-star mr-4 text-warning"></i>
                    </p>
                  </li>
                </ul>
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
      </>
    );
  };

  return (
    <div className="container my-3 py-3">
      <div className="row">
        <div className="col-12">
          <h2 className="display-5 text-center">Latest Products</h2>
          <hr />
        </div>
      </div>
      <div className="row justify-content-center">
        {loading ? <Loading /> : <ShowProducts />}
      </div>
    </div>
  );
};

export default Products;
