const categories = [
  { name: "Mobiles", icon: "📱" },
  { name: "Fashion", icon: "👕" },
  { name: "Electronics", icon: "💻" },
  { name: "Home", icon: "🏠" },
  { name: "Beauty", icon: "💄" },
  { name: "Appliances", icon: "🧺" },
  { name: "Books", icon: "📚" },
  { name: "Sports", icon: "⚽" },
];

function Categories() {
  return (
    <div className="container my-4">
      <div className="row g-3">
        {categories.map((item, index) => (
          <div className="col-6 col-md-3 col-lg-2" key={index}>
            <div className="card text-center shadow-sm p-3 category-card">
              <div style={{ fontSize: "2rem" }}>{item.icon}</div>
              <h6 className="mt-2">{item.name}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;