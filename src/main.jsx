import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "react-toastify/dist/ReactToastify.css";

import "./index.css";

import App from "./App";

import CartProvider from "./context/CartContext";
import WishlistProvider from "./context/WishlistContext";

import { ToastContainer } from "react-toastify";

ReactDOM.createRoot(document.getElementById("root")).render(

  <BrowserRouter>

    <WishlistProvider>
  <CartProvider>
    <App />
  </CartProvider>
</WishlistProvider>

  </BrowserRouter>

);