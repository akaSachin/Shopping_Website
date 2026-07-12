function FeaturedProducts() {

    const items = [
        "Laptop",
        "Headphones",
        "Smart Watch",
        "Shoes"
    ];

    return (

<div className="container my-5">

<h2 className="mb-4">

⭐ Featured Categories

</h2>

<div className="row">

{items.map((item,index)=>(

<div
className="col-md-3"
key={index}
>

<div className="card p-5 text-center featured-card">

<h4>{item}</h4>

</div>

</div>

))}

</div>

</div>

)

}

export default FeaturedProducts;