import { useEffect, useMemo, useState } from "react";
import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import ProductFilters from "../components/ProductFilters";
import { getProducts } from "../services/productApi";
import useCatalogStore from "../store/catalogStore";
import { matchesCategoryFilter } from "../utils/categoryFilters";
import "./Home.css";

function filterProducts(products, searchQuery, category, minPrice, maxPrice) {
  const normalizedSearch = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesSearch =
      !normalizedSearch ||
      product.title.toLowerCase().includes(normalizedSearch) ||
      product.category.toLowerCase().includes(normalizedSearch);

    const matchesCategory = matchesCategoryFilter(product, category);

    const matchesMinPrice =
      minPrice === "" || product.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || product.price <= Number(maxPrice);

    return (
      matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice
    );
  });
}

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const searchQuery = useCatalogStore((state) => state.searchQuery);
  const category = useCatalogStore((state) => state.category);
  const minPrice = useCatalogStore((state) => state.minPrice);
  const maxPrice = useCatalogStore((state) => state.maxPrice);
  const resetFilters = useCatalogStore((state) => state.resetFilters);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getProducts();
        setProducts(data);
      } catch {
        setError("Unable to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (window.location.hash === "#products") {
      document
        .getElementById("products")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [searchQuery, category]);

  const filteredProducts = useMemo(
    () =>
      filterProducts(
        products,
        searchQuery,
        category,
        minPrice,
        maxPrice
      ),
    [products, searchQuery, category, minPrice, maxPrice]
  );

  const hasActiveFilters =
    searchQuery || category || minPrice || maxPrice;

  return (
    <main className="home-page">
      <Hero />

      <div id="products" className="catalogue-section">
        {!loading && !error && <ProductFilters />}

        {loading && (
          <p className="status-message" role="status">
            Loading products...
          </p>
        )}

        {error && (
          <div className="status-message error-message" role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && hasActiveFilters && (
          <section className="products-section">
            <h2>Search results</h2>
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} />
            ) : (
              <div className="empty-results">
                <p>No products found</p>
                <button type="button" onClick={resetFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </section>
        )}

        {!loading && !error && !hasActiveFilters && (
          <>
            <section className="products-section">
              <h2>Best sellers</h2>
              <ProductGrid products={products.slice(0, 3)} />
            </section>

            <section className="products-section">
              <h2>New Arrivals</h2>
              <ProductGrid products={products.slice(3, 6)} />
            </section>

            <section className="products-section">
              <h2>Top picks</h2>
              <ProductGrid products={products.slice(6, 9)} />
            </section>
          </>
        )}
      </div>
    </main>
  );
}

export default Home;
