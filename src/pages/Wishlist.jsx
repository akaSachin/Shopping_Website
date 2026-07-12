import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

function Wishlist() {

  const {
    wishlist,
    removeWishlist
  } = useContext(WishlistContext);

  const {
    addToCart
  } = useContext(CartContext);

  if (wishlist.length === 0) {
    return (
      <div className="container text-center mt-5">

        <h2>Your Wishlist is Empty ❤️</h2>

      </div>
    );
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">
        ❤️ My Wishlist
      </h2>

      <div className="row">

        {wishlist.map((item) => (

          <div
            className="col-lg-3 col-md-4 col-sm-6 mb-4"
            key={item.id}
          >

            <div className="card h-100 shadow product-card">

              <img
                src={item.image}
                className="card-img-top p-3"
                style={{
                  height: "220px",
                  objectFit: "contain"
                }}
              />

              <div className="card-body d-flex flex-column">

                <h6>
                  {item.title.substring(0, 45)}...
                </h6>

                <h5 className="text-success">

                  ₹ {(item.price * 85).toFixed(0)}

                </h5>

                <div className="mt-auto d-grid gap-2">

                  <button
                    className="btn btn-warning"
                    onClick={() => addToCart(item)}
                  >
                    🛒 Add To Cart
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => removeWishlist(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Wishlist;