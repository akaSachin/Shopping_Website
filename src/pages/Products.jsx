import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function Product() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const { addToCart } = useContext(CartContext);
  const { addWishlist } = useContext(WishlistContext);

  useEffect(() => {

    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data));

  }, [id]);

  if (!product) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <div className="row">

        <div className="col-md-5 text-center">

          <img
            src={product.image}
            alt={product.title}
            className="img-fluid"
            style={{
              maxHeight: "400px",
              objectFit: "contain",
            }}
          />

        </div>

        <div className="col-md-7">

          <h2>{product.title}</h2>

          <h3 className="text-success mt-3">
            ₹ {(product.price * 85).toFixed(0)}
          </h3>

          <h5 className="text-warning">
            ⭐ {product.rating.rate} / 5
          </h5>

          <p className="text-muted">
            {product.category}
          </p>

          <hr />

          <p>{product.description}</p>

          <div className="mt-4 d-flex gap-3">

            <button
              className="btn btn-warning btn-lg"
              onClick={() => addToCart(product)}
            >
              🛒 Add To Cart
            </button>

            <button
              className="btn btn-outline-danger btn-lg"
              onClick={() => addWishlist(product)}
            >
              ❤️ Wishlist
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Product;