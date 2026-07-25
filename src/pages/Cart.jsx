import { Link } from "react-router-dom";
import PriceDisplay from "../components/PriceDisplay";
import useCartStore from "../store/cartStore";
import "./Cart.css";

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const getTotalItems = useCartStore((state) => state.getTotalItems);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  if (cart.length === 0) {
    return (
      <main className="cart-page empty-cart">
        <div className="empty-cart-content">
          <h1>Your cart is empty</h1>
          <p>You have not added any products yet.</p>
          <Link to="/" className="continue-shopping-button">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map((product) => (
            <article className="cart-item" key={product.id}>
              <Link
                to={`/product/${product.id}`}
                className="cart-item-image-link"
              >
                <img src={product.image} alt={product.title} />
              </Link>

              <div className="cart-item-info">
                <Link
                  to={`/product/${product.id}`}
                  className="cart-item-title"
                >
                  <h2>{product.title}</h2>
                </Link>

                <PriceDisplay price={product.price} className="cart-item-price" />

                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(product.id)}
                    disabled={product.quantity <= 1}
                    aria-label={`Decrease quantity of ${product.title}`}
                  >
                    −
                  </button>

                  <span aria-live="polite">{product.quantity}</span>

                  <button
                    type="button"
                    onClick={() => increaseQuantity(product.id)}
                    aria-label={`Increase quantity of ${product.title}`}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-subtotal">
                  <span>Subtotal:</span>
                  <PriceDisplay price={product.price * product.quantity} />
                </div>

                <button
                  type="button"
                  className="remove-button"
                  onClick={() => removeFromCart(product.id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary" aria-label="Order summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <PriceDisplay price={totalPrice} size="summary" />
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-row summary-total">
            <span>Total</span>
            <PriceDisplay price={totalPrice} size="summary" />
          </div>

          <p className="cart-rate-note">
            Naira amounts are approximate conversions at ₦1,500 per USD.
          </p>

          <Link to="/checkout" className="checkout-button">
            Checkout
          </Link>

          <button
            type="button"
            className="clear-cart-button"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </aside>
      </div>
    </main>
  );
}

export default Cart;
