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
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [sortOption, setSortOption] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const addProduct = (product) => dispatch(addCart(product));

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      const jsonData = await response.json();

      const storedStock = JSON.parse(localStorage.getItem("productStocks")) || {};

      const updatedProducts = jsonData.map((product) => {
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
      setData(sorted);
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let filteredProducts = data;

    if (searchTerm) {
      filteredProducts = filteredProducts.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filteredProducts = filteredProducts.filter((product) => {
      const productPrice = Math.round(product.price * 80);
      return productPrice >= priceRange[0] && productPrice <= priceRange[1];
    });

    if (selectedRating > 0) {
      filteredProducts = filteredProducts.filter(
        (product) => product.rating && product.rating.rate >= selectedRating
      );
    }

    if (selectedCategory !== "all") {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (sortOption === "low-to-high") {
      filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
    } else if (sortOption === "high-to-low") {
      filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
    }

    setFilter(filteredProducts);
  }, [searchTerm, priceRange, selectedRating, selectedCategory, sortOption, data]);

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

        {/* Filters */}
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

            {/* Ratings */}
            <div className="col-md-3 mt-3">
              <label className="form-label">Ratings</label>
              <select
                className="form-control"
                value={selectedRating}
                onChange={(e) => setSelectedRating(Number(e.target.value))}
              >
                <option value="0">All Ratings</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
                <option value="2">2+ Stars</option>
              </select>
            </div>

            {/* Sorting */}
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

        {/* Category Buttons */}
        <div className="buttons text-center py-3">
          {["all", "men's clothing", "women's clothing", "jewelery", "electronics"].map((cat) => (
            <button
              key={cat}
              className={`btn m-2 ${selectedCategory === cat ? "btn-dark" : "btn-outline-dark"}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === "all"
                ? "All"
                : cat.charAt(0).toUpperCase() + cat.slice(1).replace(/'/g, "")}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="row">
          {filter.map((product, index) => (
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
