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
  const [filter, setFilter] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([0, 100000]); // Range slider [min, max]
  const [selectedRating, setSelectedRating] = useState(0);
  const [sortOption, setSortOption] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");


  const dispatch = useDispatch();
  const addProduct = (product) => dispatch(addCart(product));

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  const [isListening, setIsListening] = useState(false);

const startListening = () => {
  if (!recognition) {
    alert("Your browser does not support voice recognition.");
    return;
  }

  recognition.start();
  setIsListening(true);

  recognition.onresult = (event) => {
    const voiceSearch = event.results[0][0].transcript;
    setSearchTerm(voiceSearch); // this updates your searchTerm directly
    setIsListening(false);
  };

  recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
    setIsListening(false);
  };

  recognition.onend = () => {
    setIsListening(false);
  };
};

      
  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      const response = await fetch("https://fakestoreapi.com/products");
      const jsonData = await response.json();
  
      // Try getting stored stocks from localStorage
      const storedStock = JSON.parse(localStorage.getItem("productStocks")) || {};
  
      const withStock = jsonData.map(product => {
        const stock = storedStock[product.id] ?? Math.floor(Math.random() * 50) + 1;
        storedStock[product.id] = stock; // Ensure it's saved for future
  
        return {
          ...product,
          stock,
        };
      });
  
      // Save updated stock to localStorage
      localStorage.setItem("productStocks", JSON.stringify(storedStock));
  
      setData(withStock);
      setFilter(withStock);
      setLoading(false);
    };
    getProducts();
  }, []);
  
  // Apply filters dynamically
  useEffect(() => {
    let filteredProducts = data;

    // Search Filter
    if (searchTerm) {
      filteredProducts = filteredProducts.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Price Filter
    filteredProducts = filteredProducts.filter(product => {
      const productPrice = Math.round(product.price * 80); // Converted to ₹
      return productPrice >= priceRange[0] && productPrice <= priceRange[1];
    });

    // Rating Filter
    if (selectedRating > 0) {
      filteredProducts = filteredProducts.filter(product =>
        product.rating && product.rating.rate >= selectedRating
      );
    }

    if (selectedCategory !== "all") {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Sorting
    if (sortOption === "low-to-high") {
      filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
    } else if (sortOption === "high-to-low") {
      filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
    }

    setFilter(filteredProducts);
  }, [searchTerm, priceRange, selectedRating, selectedCategory, sortOption, data]);

  return (
    <div className="container my-4 py-3">
  <div className="row align-items-center justify-content-between">
    {/* Centered Title */}
    <div className="col-12 col-md-6 text-center text-md-start mb-3 mb-md-0 mx-auto mx-md-0">
      <h2 className="display-5 mt-2">Latest Products</h2>
    </div>

    {/* Search + Voice Filter */}
    <div className="col-12 col-md-5 col-lg-4 ">
      <label className="form-label fw-semibold text-muted mb-1">Search for Products</label>
      <div className="input-group">
        <input
          type="text"
          className="form-control border-end-0  mb-2"
          placeholder="Type or use voice to search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
  type="button"
  className={`btn ${isListening ? "btn-outline-danger" : "btn-outline-primary"} border-start-0 custom-voice-btn`}
  onClick={startListening}
  title="Click to use voice"
>
  <i className={`fa ${isListening ? 'fa-microphone' : 'fa-microphone-slash'}`}></i>
</button>


      </div>
      {isListening && (
        <small className="text-danger d-block  mb-4">Listening... speak clearly</small>
      )}
    </div>
  

  <style>{`
    .display-5 {
      text-align: flex;
      margin-bottom: 50px;
      position: relative;
    }
    
    .custom-voice-btn {
  height: 38px;
  padding-top: 2px;
  padding-bottom: 2px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
}



    .section-title::after {
      content: "";
      width: 60px;
      height: 4px;
      background: #0d6efd;
      display: block;
      margin: 0.5rem auto 0;
      border-radius: 2px;
    }

    .input-group input:focus,
    .input-group .btn:focus {
      box-shadow: none;
      border-color: #0d6efd;
    }

    input::placeholder {
      font-style: italic;
      color: #adb5bd;
    }

    @media (max-width: 768px) {
      .section-title {
        font-size: 1.75rem;
      }

      .input-group {
        flex-wrap: nowrap;
      }
    }
  `}</style>
</div>

      {/* Filters Section */}
      <div className="card shadow-sm p-3 mb-4">
        <h4 className="mb-3">Filters</h4>
        <div className="row align-items-center">
          {/* Search Bar */}
          <div className="col-md-3 mt-3">
          <label className="form-label">Search any product</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Price Range */}
          <div className="col-md-3 mt-4">
            <label className="form-label">Price Range (₹{priceRange[0]} - ₹{priceRange[1]})</label>
            <input
              type="range"
              className="form-range"
              min="0"
              max="100000"
              step="1000"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
            />
            <input
              type="range"
              className="form-range"
              min="0"
              max="100000"
              step="1000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            />
          </div>
          <div className="col-md-3 mt-3">
          <label className="form-label">Ratings</label>
          <select className="form-control" value={selectedRating} onChange={(e) => setSelectedRating(Number(e.target.value))}>
            <option value="0">All Ratings</option>
            <option value="4">4+ Stars</option>
            <option value="3">3+ Stars</option>
            <option value="2">2+ Stars</option>
          </select>
        </div>
        
          {/* Sorting Options */}
          <div className="col-md-3">
          <label className="form-label text-center mt-3">Sort</label>
            <select
              className="form-control"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="">Sort By</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="buttons text-center py-3">
        <button className={`btn m-2 ${selectedCategory === "all" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setSelectedCategory("all")}>All</button>
        <button className={`btn m-2 ${selectedCategory === "men's clothing" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setSelectedCategory("men's clothing")}>Men's Clothing</button>
        <button className={`btn m-2 ${selectedCategory === "women's clothing" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setSelectedCategory("women's clothing")}>Women's Clothing</button>
        <button className={`btn m-2 ${selectedCategory === "jewelery" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setSelectedCategory("jewelery")}>Jewelry</button>
        <button className={`btn m-2 ${selectedCategory === "electronics" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setSelectedCategory("electronics")}>Electronics</button>
      </div>

      

      {/* Display Products */}
      <div className="row justify-content-center">
        {loading ? (
          <Skeleton height={40} width={560} />
        ) : (
          filter.map((product, index) => (
            <motion.div
              key={product.id}
              className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4 shadow-sm"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card text-center h-100">
                <motion.img
                  className="card-img-top p-3 "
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
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                      <span className="lead ml-1">
                        ₹ {Math.round(product.price * 80)}
                        <small className="text-danger ml-2">
                          (-{Math.floor(Math.random() * 41) + 10}%)
                        </small>
                      </span>
                      <p className="lead mb-0">
                        {product.rating && product.rating.rate} <i className="fa fa-star text-warning"></i>
                      </p>
                      <span className="text-danger fw-semibold mr-1">In Stock: {product.stock}</span>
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
          ))
        )}
      </div>
      <br /><br /><br /><br /><br /><br /><br /><br />
    </div>
  );
};

export default Products;
