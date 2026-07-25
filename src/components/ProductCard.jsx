import { useState } from "react";
import { Link } from "react-router-dom";
import PriceDisplay from "./PriceDisplay";
import useCartStore from "../store/cartStore";
import "./ProductCard.css";

function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-link"
        aria-label={`View details for ${product.title}`}
      >
        <div className="product-image-wrap">
          <img src={product.image} alt={product.title} />
        </div>

        <h3>{product.title}</h3>

        <PriceDisplay price={product.price} className="product-price" />
      </Link>

      <button
        type="button"
        onClick={handleAddToCart}
        className={added ? "added-button" : ""}
        aria-label={
          added
            ? `${product.title} added to cart`
            : `Add ${product.title} to cart`
        }
      >
        {added ? "Added to Cart" : "Add to Cart"}
      </button>
    </article>
  );
}

export default ProductCard;
