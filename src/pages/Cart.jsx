import { Link } from "react-router-dom";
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

                <p className="cart-item-price">
                  ${product.price.toFixed(2)}
                </p>

                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(product.id)}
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

                <p className="cart-item-subtotal">
                  Subtotal: ${(product.price * product.quantity).toFixed(2)}
                </p>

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

          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <button type="button" className="checkout-button">
            Checkout
          </button>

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
