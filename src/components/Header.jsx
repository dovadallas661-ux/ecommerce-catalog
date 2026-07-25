import { Link } from "react-router-dom";
import useTheme from "../hooks/useTheme";
import useCartStore from "../store/cartStore";
import useCatalogStore from "../store/catalogStore";
import { HEADER_CATEGORIES } from "../utils/categoryFilters";
import "./Header.css";

function Header() {
  const { theme, toggleTheme } = useTheme();
  const cartItemCount = useCartStore((state) => state.getTotalItems());

  const searchQuery = useCatalogStore((state) => state.searchQuery);
  const setSearchQuery = useCatalogStore((state) => state.setSearchQuery);
  const applyCategoryFilter = useCatalogStore(
    (state) => state.applyCategoryFilter
  );
  const resetFilters = useCatalogStore((state) => state.resetFilters);

  const handleCategoryClick = (categorySlug) => {
    applyCategoryFilter(categorySlug);
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={resetFilters}>
          Logo
        </Link>

        <nav className="nav-links" aria-label="Product categories">
          {HEADER_CATEGORIES.map((item) => (
            <Link
              key={item.slug}
              to="/#products"
              onClick={() => handleCategoryClick(item.slug)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="search-box">
          <span className="search-icon" aria-hidden="true">
            ⌕
          </span>

          <input
            type="search"
            placeholder="Search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Search products"
          />
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            title="Toggle dark mode"
          >
            {theme === "light" ? "☀️" : "🌙"}
          </button>

          <Link to="/account" className="header-action">
            <span className="account-icon" aria-hidden="true">
              ♙
            </span>
            <span>Account</span>
          </Link>

          <Link to="/cart" className="header-action">
            <span className="cart-icon" aria-hidden="true">
              🛒
            </span>
            <span>Cart ({cartItemCount})</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
