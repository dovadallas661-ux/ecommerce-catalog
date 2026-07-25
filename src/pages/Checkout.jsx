import { useState } from "react";
import { Link } from "react-router-dom";
import PriceDisplay from "../components/PriceDisplay";
import useCartStore from "../store/cartStore";
import {
  buildWhatsAppOrderMessage,
  generateOrderReference,
  getWhatsAppOrderUrl,
} from "../utils/whatsappOrder";
import "./Checkout.css";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  postalCode: "",
  paymentMethod: "cod",
  cardNumber: "",
  expiryDate: "",
  cvv: "",
};

function Checkout() {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [orderReference, setOrderReference] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  const subtotalUsd = getTotalPrice();

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));

    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    }

    if (!form.street.trim()) {
      nextErrors.street = "Street address is required.";
    }

    if (!form.city.trim()) {
      nextErrors.city = "City is required.";
    }

    if (!form.state.trim()) {
      nextErrors.state = "State is required.";
    }

    if (!form.postalCode.trim()) {
      nextErrors.postalCode = "Postal code is required.";
    }

    if (form.paymentMethod === "card") {
      if (!form.cardNumber.trim()) {
        nextErrors.cardNumber = "Card number is required.";
      }

      if (!form.expiryDate.trim()) {
        nextErrors.expiryDate = "Expiry date is required.";
      }

      if (!form.cvv.trim()) {
        nextErrors.cvv = "CVV is required.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const reference = generateOrderReference();

    const message = buildWhatsAppOrderMessage({
      orderReference: reference,
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      },
      shipping: {
        street: form.street.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        postalCode: form.postalCode.trim(),
      },
      paymentMethod: form.paymentMethod,
      cartItems: cart,
      subtotalUsd,
    });

    window.open(getWhatsAppOrderUrl(message), "_blank", "noopener,noreferrer");

    clearCart();
    setOrderReference(reference);
    setIsComplete(true);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  if (cart.length === 0 && !isComplete) {
    return (
      <main className="checkout-page checkout-page--empty">
        <div className="checkout-empty">
          <h1>Your cart is empty</h1>
          <p>Add some products to your cart before checking out.</p>
          <Link to="/" className="checkout-primary-button">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (isComplete) {
    return (
      <main className="checkout-page">
        <div className="checkout-confirmation">
          <h1>Order placed successfully!</h1>
          <p>
            Thank you for your order. Your order details have been prepared in
            WhatsApp. Please review the message and press Send to complete your
            order request.
          </p>
          <p className="checkout-order-ref">Order #{orderReference}</p>
          <Link to="/" className="checkout-primary-button">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <section className="checkout-section">
            <h2>Contact Information</h2>

            <label className="checkout-field">
              <span>Full Name</span>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={(event) =>
                  updateField("fullName", event.target.value)
                }
                required
                autoComplete="name"
              />
              {errors.fullName && (
                <span className="checkout-error" role="alert">
                  {errors.fullName}
                </span>
              )}
            </label>

            <label className="checkout-field">
              <span>Email Address</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                required
                autoComplete="email"
              />
              {errors.email && (
                <span className="checkout-error" role="alert">
                  {errors.email}
                </span>
              )}
            </label>

            <label className="checkout-field">
              <span>Phone Number</span>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                required
                autoComplete="tel"
              />
              {errors.phone && (
                <span className="checkout-error" role="alert">
                  {errors.phone}
                </span>
              )}
            </label>
          </section>

          <section className="checkout-section">
            <h2>Shipping Information</h2>

            <label className="checkout-field">
              <span>Street Address</span>
              <input
                type="text"
                name="street"
                value={form.street}
                onChange={(event) => updateField("street", event.target.value)}
                required
                autoComplete="street-address"
              />
              {errors.street && (
                <span className="checkout-error" role="alert">
                  {errors.street}
                </span>
              )}
            </label>

            <label className="checkout-field">
              <span>City</span>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={(event) => updateField("city", event.target.value)}
                required
                autoComplete="address-level2"
              />
              {errors.city && (
                <span className="checkout-error" role="alert">
                  {errors.city}
                </span>
              )}
            </label>

            <label className="checkout-field">
              <span>State</span>
              <input
                type="text"
                name="state"
                value={form.state}
                onChange={(event) => updateField("state", event.target.value)}
                required
                autoComplete="address-level1"
              />
              {errors.state && (
                <span className="checkout-error" role="alert">
                  {errors.state}
                </span>
              )}
            </label>

            <label className="checkout-field">
              <span>Postal Code</span>
              <input
                type="text"
                name="postalCode"
                value={form.postalCode}
                onChange={(event) =>
                  updateField("postalCode", event.target.value)
                }
                required
                autoComplete="postal-code"
              />
              {errors.postalCode && (
                <span className="checkout-error" role="alert">
                  {errors.postalCode}
                </span>
              )}
            </label>
          </section>

          <section className="checkout-section">
            <h2>Payment Method</h2>

            <fieldset className="payment-options">
              <legend className="visually-hidden">Choose a payment method</legend>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={form.paymentMethod === "card"}
                  onChange={() => updateField("paymentMethod", "card")}
                />
                <span>Card</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={form.paymentMethod === "cod"}
                  onChange={() => updateField("paymentMethod", "cod")}
                />
                <span>Cash on Delivery</span>
              </label>
            </fieldset>

            {form.paymentMethod === "card" && (
              <div className="card-fields">
                <p className="checkout-note">
                  Card details are for UI demonstration only and are never sent
                  or stored.
                </p>

                <label className="checkout-field">
                  <span>Card Number</span>
                  <input
                    type="text"
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={(event) =>
                      updateField("cardNumber", event.target.value)
                    }
                    placeholder="1234 5678 9012 3456"
                    inputMode="numeric"
                    autoComplete="off"
                  />
                  {errors.cardNumber && (
                    <span className="checkout-error" role="alert">
                      {errors.cardNumber}
                    </span>
                  )}
                </label>

                <div className="checkout-field-row">
                  <label className="checkout-field">
                    <span>Expiry Date</span>
                    <input
                      type="text"
                      name="expiryDate"
                      value={form.expiryDate}
                      onChange={(event) =>
                        updateField("expiryDate", event.target.value)
                      }
                      placeholder="MM/YY"
                      autoComplete="off"
                    />
                    {errors.expiryDate && (
                      <span className="checkout-error" role="alert">
                        {errors.expiryDate}
                      </span>
                    )}
                  </label>

                  <label className="checkout-field">
                    <span>CVV</span>
                    <input
                      type="password"
                      name="cvv"
                      value={form.cvv}
                      onChange={(event) =>
                        updateField("cvv", event.target.value)
                      }
                      placeholder="123"
                      inputMode="numeric"
                      autoComplete="off"
                    />
                    {errors.cvv && (
                      <span className="checkout-error" role="alert">
                        {errors.cvv}
                      </span>
                    )}
                  </label>
                </div>
              </div>
            )}
          </section>

          <button type="submit" className="checkout-primary-button checkout-submit">
            Place Order
          </button>
        </form>

        <aside className="checkout-summary" aria-label="Order summary">
          <h2>Order Summary</h2>

          <ul className="checkout-items">
            {cart.map((item) => (
              <li className="checkout-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="checkout-item-details">
                  <h3>{item.title}</h3>
                  <p>Qty: {item.quantity}</p>
                  <PriceDisplay
                    price={item.price}
                    suffix=" each"
                    size="summary"
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="checkout-summary-rows">
            <div className="checkout-summary-row">
              <span>Subtotal</span>
              <PriceDisplay price={subtotalUsd} size="summary" />
            </div>

            <div className="checkout-summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="checkout-summary-row checkout-summary-total">
              <span>Total</span>
              <PriceDisplay price={subtotalUsd} size="summary" />
            </div>
          </div>

          <p className="checkout-rate-note">
            Naira amounts are approximate conversions at ₦1,500 per USD.
          </p>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
