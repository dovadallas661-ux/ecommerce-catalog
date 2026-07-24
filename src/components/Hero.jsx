import heroImage from "../assets/hero-image.png";
import { useLocation, useNavigate } from "react-router-dom";
import "./Hero.css";

function Hero() {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToProducts = () => {
    if (location.pathname !== "/") {
      navigate("/#products");
      return;
    }

    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <img src={heroImage} alt="New arrivals in computing collection" />

      <div className="hero-content">
        <h1>New Arrivals in Computing</h1>
        <button type="button" onClick={scrollToProducts}>
          Shop now
        </button>
      </div>
    </section>
  );
}

export default Hero;
