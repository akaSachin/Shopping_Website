function Brands() {

  const brands = [
    "Apple",
    "Samsung",
    "Nike",
    "Sony",
    "HP",
    "Dell"
  ];

  return (
    <div className="container mt-5">

      <h2 className="mb-4">Popular Brands</h2>

      <div className="row">

        {brands.map((brand) => (

          <div className="col-md-2 col-6 mb-3" key={brand}>

            <div className="card text-center shadow p-4 brand-card">

              <h4>{brand}</h4>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Brands;