import { Link } from "react-router-dom";

function SubNavbar() {
  const menus = [
    "Today's Deals",
    "Electronics",
    "Mobiles",
    "Fashion",
    "Home",
    "Beauty",
    "Appliances",
    "Books",
    "Sports"
  ];

  return (
    <div className="sub-navbar">
      <div className="container d-flex overflow-auto">

        {menus.map((item, index) => (
          <Link
            key={index}
            to="/products"
            className="sub-link"
          >
            {item}
          </Link>
        ))}

      </div>
    </div>
  );
}

export default SubNavbar;