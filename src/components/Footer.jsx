import { useState } from "react";
import { Link } from "react-router-dom";
import { WHATSAPP_SUPPORT_URL } from "../constants/support";
import useCatalogStore from "../store/catalogStore";
import { FOOTER_CATEGORIES } from "../utils/categoryFilters";
import "./Footer.css";

const SOCIAL_PLATFORMS = [
  "Facebook",
  "Twitter",
  "Instagram",
  "LinkedIn",
];

function Footer() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const applyCategoryFilter = useCatalogStore(
    (state) => state.applyCategoryFilter
  );
  const resetFilters = useCatalogStore((state) => state.resetFilters);

  const handleCategoryClick = (categorySlug) => {
    applyCategoryFilter(categorySlug);
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    setEmailError("");
    setSuccessMessage("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setEmailError("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setSuccessMessage("Thanks for subscribing!");
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" onClick={resetFilters}>
            Logo
          </Link>

          <h3>New here?</h3>

          <p>
            Subscribe to our newsletter to get updates on our latest offers!
          </p>

          <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
            <input
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setEmailError("");
                setSuccessMessage("");
              }}
            />

            <button type="submit">Subscribe</button>
          </form>

          {emailError && (
            <p className="newsletter-message newsletter-error" role="alert">
              {emailError}
            </p>
          )}

          {successMessage && (
            <p className="newsletter-message newsletter-success" role="status">
              {successMessage}
            </p>
          )}
        </div>

        <div className="footer-column">
          <h4>Categories</h4>

          {FOOTER_CATEGORIES.map((item) => (
            <Link
              key={item.slug}
              to="/#products"
              onClick={() => handleCategoryClick(item.slug)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-column">
          <h4>Company</h4>

          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/refunds">Refunds</Link>
          <Link to="/shipping">Shipping</Link>
        </div>

        <div className="footer-column">
          <h4>Support</h4>

          <a
            href={WHATSAPP_SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Support
          </a>
        </div>

        <div className="footer-socials">
          {SOCIAL_PLATFORMS.map((platform) => (
            <button
              key={platform}
              type="button"
              className="footer-social-button"
              aria-label={`${platform} (placeholder)`}
              title={`${platform} (coming soon)`}
            />
          ))}
        </div>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Shop. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
