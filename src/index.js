import React from "react";
import ReactDOM from "react-dom/client";
import "../node_modules/font-awesome/css/font-awesome.min.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import "bootstrap/dist/js/bootstrap.bundle.min";


import {
  Home,
  Product,
  Products,
  AboutPage,
  ContactPage,
  Cart,
  Login,
  Register,
  Checkout,
  PageNotFound,
} from "./pages";
import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from "react-hot-toast";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>  {/* Wrapping the entire app with Redux Provider */}
    <BrowserRouter>  {/* Wrapping with Router to manage routing */}
      <ScrollToTop>  {/* Custom scroll-to-top component */}
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/product" element={<Products />} />
  <Route path="/product/:id" element={<Product />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path="/contact" element={<ContactPage />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route
    path="/checkout"
    element={
      <ProtectedRoute>
        <Checkout />
      </ProtectedRoute>
    }
  />
  <Route
    path="/profile"
    element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    }
  />
  <Route path="*" element={<PageNotFound />} />
  <Route path="/product/*" element={<PageNotFound />} />
</Routes>

      </ScrollToTop>
    </BrowserRouter>
    <Toaster />  {/* Toaster for notifications */}
  </Provider>
);
