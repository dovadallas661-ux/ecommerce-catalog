import useCatalogStore from "../store/catalogStore";
import { FILTER_CATEGORIES } from "../utils/categoryFilters";
import "./ProductFilters.css";

function ProductFilters() {
  const category = useCatalogStore((state) => state.category);
  const minPrice = useCatalogStore((state) => state.minPrice);
  const maxPrice = useCatalogStore((state) => state.maxPrice);
  const searchQuery = useCatalogStore((state) => state.searchQuery);

  const setCategory = useCatalogStore((state) => state.setCategory);
  const setMinPrice = useCatalogStore((state) => state.setMinPrice);
  const setMaxPrice = useCatalogStore((state) => state.setMaxPrice);
  const resetFilters = useCatalogStore((state) => state.resetFilters);

  const hasActiveFilters =
    searchQuery || category || minPrice || maxPrice;

  return (
    <section className="product-filters" aria-label="Product filters">
      <div className="product-filters-row">
        <label className="filter-field">
          <span>Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            {FILTER_CATEGORIES.map((item) => (
              <option key={item.slug || "all"} value={item.slug}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>Min price</span>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0"
            value={minPrice}
            onChange={(event) => setMinPrice(event.target.value)}
            aria-label="Minimum price"
          />
        </label>

        <label className="filter-field">
          <span>Max price</span>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Any"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            aria-label="Maximum price"
          />
        </label>

        {hasActiveFilters && (
          <button
            type="button"
            className="reset-filters-button"
            onClick={resetFilters}
          >
            Reset filters
          </button>
        )}
      </div>
    </section>
  );
}

export default ProductFilters;
