import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {

  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
    clearCart,
    totalPrice,
  } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h2>Your Cart is Empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">🛒 Shopping Cart</h2>

      {cart.map((item) => (

        <div
          className="card shadow mb-3 p-3"
          key={item.id}
        >

          <div className="row align-items-center">

            <div className="col-md-2 text-center">

              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "contain",
                }}
              />

            </div>

            <div className="col-md-3">

              <h6>{item.title}</h6>

            </div>

            <div className="col-md-2">

              ₹ {(item.price * 85).toFixed(0)}

            </div>

            <div className="col-md-3">

              <button
                className="btn btn-secondary me-2"
                onClick={() => decreaseQty(item.id)}
              >
                -
              </button>

              <strong>{item.quantity}</strong>

              <button
                className="btn btn-secondary ms-2"
                onClick={() => increaseQty(item.id)}
              >
                +
              </button>

            </div>

            <div className="col-md-2">

              <button
                className="btn btn-danger"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>

            </div>

          </div>

        </div>

      ))}

      <div className="card shadow p-4 mt-4">

        <h3>
          Total :
          ₹ {(totalPrice * 85).toFixed(0)}
        </h3>

        <div className="mt-3 d-flex gap-3">

          <button
            className="btn btn-outline-danger"
            onClick={clearCart}
          >
            Clear Cart
          </button>

          <Link
            to="/checkout"
            className="btn btn-success"
          >
            Proceed to Checkout
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Cart;