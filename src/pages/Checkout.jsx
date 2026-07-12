import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart, totalPrice } = useContext(CartContext);

  const [coupon, setCoupon] = useState("");

  const discount =
    coupon.toUpperCase() === "SHOP10" ? totalPrice * 0.1 : 0;

  const finalPrice = (totalPrice - discount) * 85;

  return (
    <div className="container mt-5">

      <h2 className="mb-4">💳 Checkout</h2>

      <div className="row">

        <div className="col-md-8">

          <div className="card p-4 shadow">

            <h4>Shipping Details</h4>

            <input
              className="form-control mb-3"
              placeholder="Full Name"
            />

            <input
              className="form-control mb-3"
              placeholder="Email"
            />

            <input
              className="form-control mb-3"
              placeholder="Phone"
            />

            <textarea
              className="form-control mb-3"
              rows="4"
              placeholder="Address"
            ></textarea>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow p-4">

            <h4>Order Summary</h4>

            <hr />

            <p>Total Items : {cart.length}</p>

            <p>
              Original Price :
              <strong>
                ₹ {(totalPrice * 85).toFixed(0)}
              </strong>
            </p>

            <input
              className="form-control mb-3"
              placeholder="Coupon Code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
            />

            {coupon.toUpperCase() === "SHOP10" && (
              <p className="text-success">
                🎉 10% Discount Applied
              </p>
            )}

            <hr />

            <h3 className="text-success">
              ₹ {finalPrice.toFixed(0)}
            </h3>

            <Link
              to="/success"
              className="btn btn-success w-100 mt-3"
            >
              Place Order
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;