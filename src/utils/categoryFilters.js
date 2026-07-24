const COMPUTING_KEYWORDS = [
  "laptop",
  "computer",
  "monitor",
  "hard",
  "drive",
  "disk",
  "silicon",
  "micro",
  "usb",
  "memory",
];

export const HEADER_CATEGORIES = [
  { slug: "electronics", label: "Electronics" },
  { slug: "health-beauty", label: "Health & Beauty" },
  { slug: "home-office", label: "Home & Office" },
  { slug: "computing", label: "Computing" },
];

export const FOOTER_CATEGORIES = [
  { slug: "fashion", label: "Fashion" },
  { slug: "health-beauty", label: "Health & Beauty" },
  { slug: "home-office", label: "Home & Office" },
  { slug: "computing", label: "Computing" },
];

export const FILTER_CATEGORIES = [
  { slug: "", label: "All categories" },
  ...HEADER_CATEGORIES,
  { slug: "fashion", label: "Fashion" },
];

export function isComputingProduct(product) {
  if (product.category !== "electronics") {
    return false;
  }

  const title = product.title.toLowerCase();
  return COMPUTING_KEYWORDS.some((keyword) => title.includes(keyword));
}

export function matchesCategoryFilter(product, categorySlug) {
  if (!categorySlug) {
    return true;
  }

  switch (categorySlug) {
    case "electronics":
      return product.category === "electronics" && !isComputingProduct(product);
    case "computing":
      return isComputingProduct(product);
    case "health-beauty":
      return product.category === "jewelery";
    case "home-office":
    case "fashion":
      return (
        product.category === "men's clothing" ||
        product.category === "women's clothing"
      );
    default:
      return product.category === categorySlug;
  }
}
