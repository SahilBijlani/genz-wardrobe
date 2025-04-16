import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import { Link, useParams } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";

import { Footer, Navbar } from "../components";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState([]);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loading2, setLoading2] = useState(false);

  const dispatch = useDispatch();
  const [buyersCount, setBuyersCount] = useState("");


  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    const getProduct = async () => {
      setLoading(true);
      setLoading2(true);
      
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await response.json();
      setProduct(data);
      const storedBuyers = localStorage.getItem(`buyersCount-${data.id}`);

      if (storedBuyers) {
      setBuyersCount(storedBuyers);
    } else {
      const randomBuyers = (Math.random() * 49 + 1).toFixed(1) + "K+";
      localStorage.setItem(`buyersCount-${data.id}`, randomBuyers);
      setBuyersCount(randomBuyers);
}

      setLoading(false);
      const response2 = await fetch(
        `https://fakestoreapi.com/products/category/${data.category}`
      );
      const data2 = await response2.json();
      setSimilarProducts(data2);
      setLoading2(false);
    };
    getProduct();
  }, [id]);

  const Loading = () => {
    return (
      <>
        <div className="container my-5 py-2">
          <div className="row">
            <div className="col-md-6 py-3">
              <Skeleton height={400} width={400} />
            </div>
            <div className="col-md-6 py-5">
              <Skeleton height={30} width={250} />
              <Skeleton height={90} />
              <Skeleton height={40} width={70} />
              <Skeleton height={50} width={110} />
              <Skeleton height={120} />
              <Skeleton height={40} width={110} inline={true} />
              <Skeleton className="mx-3" height={40} width={110} />
            </div>
          </div>
        </div>
      </>
    );
  };

  const ShowProduct = () => {
    const today = new Date();
const storedDate = localStorage.getItem(`deliveryDate-${id}`);

let deliveryDate;

if (storedDate) {
  // Use the stored delivery date if available
  deliveryDate = new Date(storedDate);
} else {
  // Generate a new estimated delivery date (3-5 days from today)
  deliveryDate = new Date(today);
  let randomDays = Math.floor(Math.random() * 3) + 3; // This will generate a random number between 3 and 5
  
  // Ensure that the new delivery date is always in the future
  deliveryDate.setDate(today.getDate() + randomDays);

  // Store the calculated date in localStorage
  localStorage.setItem(`deliveryDate-${id}`, deliveryDate.toISOString());
}

// Ensure the delivery date is in the future
if (deliveryDate <= today) {
  // If the generated date is not in the future, adjust it
  deliveryDate.setDate(today.getDate() + 3); // Add 3 days (minimum) to ensure it's in the future
}

// Format the date to a readable format
const formattedDate = deliveryDate.toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

console.log(formattedDate); // Output the formatted future delivery date

  
    
    return (
      <div className="containermt-4">
        <div className="row">
          <div className="col-md-6 col-sm-12 py-3">
            <img
              className="img-fluid ml-5"
              src={product.image}
              alt={product.title}
              width="400px"
              height="400px"
            />
          </div>
          <div className="col-md-6 col-sm-12">
            <h4 className="text-uppercase text-muted ml-2 mt-4">{product.category}</h4>
            <h1 className="display-5 ml-2">{product.title}</h1>
            <p className="lead ml-2">
              {product.rating && product.rating.rate} <i className="fa fa-star"></i>
            </p>
            <p className="text-muted fs-5 mb-1 ml-2">{buyersCount} bought in past month</p>
            <h3 className="display-6 my-4 ml-2">₹{(product.price * 80).toFixed(2)}</h3>
            <p className="lead ml-2">{product.description}</p>
  
            {/* Fastest Delivery By Section */}
            <p className="text mt-4 mb-4 fs-4">
              🚚 Fastest Delivery By: <span className=" fs-4 text-success">{formattedDate}</span>
            </p>
  
            <button className="btn btn-outline-dark" onClick={() => addProduct(product)}>
              Add to Cart
            </button>
            <Link to="/cart" className="btn btn-dark">
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    );
  };
  
  
  const Loading2 = () => {
    return (
      <>
        <div className="my-4 py-4">
          <div className="d-flex">
            <div className="mx-4">
              <Skeleton height={400} width={250} />
            </div>
            <div className="mx-4">
              <Skeleton height={400} width={250} />
            </div>
            <div className="mx-4">
              <Skeleton height={400} width={250} />
            </div>
            <div className="mx-4">
              <Skeleton height={400} width={250} />
            </div>
          </div>
        </div>
      </>
    );
  };

  const ShowSimilarProduct = () => {
    return (
      <>
        <div className="py-4 my-4">
          <div className="d-flex">
            {similarProducts.map((item) => {
              return (
                <div key={item.id} className="card mx-4 text-center">
                  <img
                    className="card-img-top p-3"
                    src={item.image}
                    alt="Card"
                    height={300}
                    width={300}
                  />
                  <div className="card-body">
                    <h5 className="card-title">
                      {item.title.substring(0, 15)}...
                    </h5>
                  </div>
                  <div className="card-body">
                    <Link
                      to={"/product/" + item.id}
                      className="btn btn-dark m-1"
                    >
                      Buy Now
                    </Link>
                    <button
                      className="btn btn-dark m-1"
                      onClick={() => addProduct(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="row">{loading ? <Loading /> : <ShowProduct />}</div>
        <div className="row my-5 py-5">
          <div className="d-none d-md-block">
            <h2 className="">You may also Like</h2>
            <Marquee
              pauseOnHover={true}
              pauseOnClick={true}
              speed={50}
            >
              {loading2 ? <Loading2 /> : <ShowSimilarProduct />}
            </Marquee>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Product;
