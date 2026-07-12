import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);
  const { addWishlist } = useContext(WishlistContext);

  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">

      <div className="card h-100 product-card">

        <span className="badge bg-danger position-absolute m-2">
          20% OFF
        </span>

        <img
          src={product.image}
          alt={product.title}
          className="card-img-top p-4"
          style={{
            height: "220px",
            objectFit: "contain"
          }}
        />

        <div className="card-body d-flex flex-column">

          <h6>
            {product.title.substring(0, 45)}...
          </h6>

        <div className="d-flex align-items-center mb-2">

<span className="badge bg-success">

⭐ {product.rating.rate}

</span>

<small className="ms-2 text-muted">

({product.rating.count} Reviews)

</small>

</div>

          <h4 className="price">

            ₹ {(product.price * 85).toFixed(0)}

          </h4>

          <small className="text-muted">

            {product.category}

          </small>

          <div className="mt-auto d-grid gap-2">

            <button
              className="btn add-cart"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>

            <button
              className="btn btn-outline-danger"
              onClick={() => addWishlist(product)}
            >
              ❤️ Wishlist
            </button>

            <Link
              to={`/product/${product.id}`}
              className="btn buy-btn"
            >
              Buy Now
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;