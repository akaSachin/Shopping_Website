import { Carousel } from "react-bootstrap";

function HeroSlider() {
  return (
    <Carousel fade interval={3000}>

      <Carousel.Item>
        <img
          className="d-block w-100 hero-slide"
          src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1600"
          alt="Slide 1"
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 hero-slide"
          src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1600"
          alt="Slide 2"
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 hero-slide"
          src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1600"
          alt="Slide 3"
        />
      </Carousel.Item>

    </Carousel>
  );
}

export default HeroSlider;