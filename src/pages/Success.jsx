import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="container text-center mt-5">

      <div className="card p-5 shadow">

        <h1 className="text-success">
          ✅ Order Placed Successfully
        </h1>

        <h4 className="mt-3">
          Thank You for Shopping with ShopKart ❤️
        </h4>

        <p className="mt-3">
          Your order has been confirmed.
        </p>

        <Link
          to="/"
          className="btn btn-primary mt-3"
        >
          Continue Shopping
        </Link>

      </div>

    </div>
  );
}

export default Success;