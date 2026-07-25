import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PriceDisplay from "../components/PriceDisplay";
import { getProductById } from "../services/productApi";
import useCartStore from "../store/cartStore";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);

        const data = await getProductById(id);

        if (!data || !data.id) {
          setError("Product not found.");
          return;
        }

        setProduct(data);
      } catch {
        setError("Product not found or could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) {
      return;
    }

    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  if (loading) {
    return (
      <main className="product-details">
        <p className="status-message" role="status">
          Loading product...
        </p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="product-details product-details-error">
        <Link to="/" className="back-link">
          ← Back to Products
        </Link>
        <div className="error-state" role="alert">
          <h1>Product unavailable</h1>
          <p>{error || "This product could not be found."}</p>
          <Link to="/" className="continue-shopping-button">
            Browse all products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="product-details">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="product-details-content">
        <div className="product-details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-details-info">
          <p className="product-category">{product.category}</p>

          <h1>{product.title}</h1>

          {product.rating && (
            <div className="product-rating">
              <span className="rating-stars" aria-hidden="true">
                ★
              </span>
              <span>{product.rating.rate.toFixed(1)}</span>
              <span className="rating-count">
                ({product.rating.count} reviews)
              </span>
            </div>
          )}

          <PriceDisplay
            price={product.price}
            className="product-details-price"
            size="large"
          />

          <p className="product-rate-note">
            Naira amount is an approximate conversion at ₦1,500 per USD.
          </p>

          <p className="product-description">{product.description}</p>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`add-to-cart-button ${added ? "added-button" : ""}`}
            aria-label={
              added
                ? `${product.title} added to cart`
                : `Add ${product.title} to cart`
            }
          >
            {added ? "Added to Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
