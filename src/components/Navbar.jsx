import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function Navbar() {

  const { totalItems } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  return (

<nav className="navbar navbar-expand-lg amazon-navbar sticky-top">

<div className="container-fluid">

<Link
className="navbar-brand fs-3"
to="/"
>
🛒 ShopZone
</Link>

<button
className="navbar-toggler bg-light"
type="button"
data-bs-toggle="collapse"
data-bs-target="#menu"
>
<span className="navbar-toggler-icon"></span>
</button>

<div
className="collapse navbar-collapse"
id="menu"
>

<form className="d-flex mx-auto search-box">

<input
className="form-control search-input"
placeholder="Search Trending Products"
/>

<button
className="btn search-btn"
type="button"
>
🔍
</button>

</form>

<ul className="navbar-nav ms-auto align-items-center">

<li className="nav-item">
<Link
className="nav-link text-white"
to="/"
>
Home
</Link>
</li>

<li className="nav-item">
<Link
className="nav-link text-white"
to="/products"
>
Products
</Link>
</li>

<li className="nav-item mx-2">

<Link
className="nav-link text-white"
to="/wishlist"
>
❤️ Wishlist ({wishlist.length})
</Link>

</li>

<li className="nav-item mx-2">

<Link
className="nav-link text-white"
to="/cart"
>
🛒 Cart ({totalItems})
</Link>

</li>

<li className="nav-item dropdown">

<a
className="nav-link dropdown-toggle text-white"
href="#"
role="button"
data-bs-toggle="dropdown"
>

👤 Account

</a>

<ul className="dropdown-menu dropdown-menu-end">

<li>

<Link
className="dropdown-item"
to="/profile"
>
My Profile
</Link>

</li>

<li>

<Link
className="dropdown-item"
to="/orders"
>
My Orders
</Link>

</li>

<li>

<Link
className="dropdown-item"
to="/login"
>
Login
</Link>

</li>

</ul>

</li>

</ul>

</div>

</div>

</nav>

  );
}

export default Navbar;