import { Routes, Route } from "react-router-dom";
import SubNavbar from "./components/SubNavbar";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Product from "./pages/Product";

import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";

import Checkout from "./pages/Checkout";
import Success from "./pages/Success";

import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Login from "./pages/Login";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />
    <SubNavbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route
          path="/product/:id"
          element={<Product />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/wishlist"
          element={<Wishlist />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/success"
          element={<Success />}
        />

        <Route
          path="/orders"
          element={<Orders />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

      </Routes>

      <Footer />
    </>
  );
}

export default App;