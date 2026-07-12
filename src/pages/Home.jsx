import HeroSlider from "../components/HeroSlider";
import Categories from "../components/Categories";
import Deals from "../components/Deals";
import ProductList from "../components/ProductList";
import Services from "../components/Services";
import FeaturedProducts from "../components/FeaturedProducts";

function Home() {

return(

<>

<HeroSlider/>

<Categories/>

<Deals/>
<FeaturedProducts />

<div className="container mt-5">

<h2 className="mb-4">

⭐ Best Sellers

</h2>

<ProductList/>

</div>

<Services/>

</>

)

}

export default Home;