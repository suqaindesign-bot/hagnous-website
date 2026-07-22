import { products, Product } from "@/data/products";

/* -------------------------------- */
/* All Products */
/* -------------------------------- */

export function getProducts(): Product[] {
  return products;
}

/* -------------------------------- */
/* Product By Slug */
/* -------------------------------- */

export function getProductBySlug(
  slug: string
): Product | undefined {

  return products.find(
    (product) => product.slug === slug
  );

}

/* -------------------------------- */
/* Featured Products */
/* -------------------------------- */

export function getFeaturedProducts(): Product[] {

  return products.filter(
    (product) => product.featured
  );

}

/* -------------------------------- */
/* New Arrivals */
/* -------------------------------- */

export function getNewProducts(): Product[] {

  return products.filter(
    (product) => product.newArrival
  );

}

/* -------------------------------- */
/* Categories */
/* -------------------------------- */

export function getCategories() {
      const map = new Map<
    string,
    {
      id: string;
      title: string;
      count: number;
    }
  >();

  products.forEach((product) => {

    if (!map.has(product.category)) {

      map.set(product.category, {
        id: product.category,
        title: product.category
          .replace(/-/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase()),
        count: 0,
      });

    }

    map.get(product.category)!.count++;

  });

  return [
    {
      id: "all",
      title: "All Products",
      count: products.length,
    },
    ...Array.from(map.values()),
  ];

}

/* -------------------------------- */
/* Category Count */
/* -------------------------------- */

export function getCategoryCount(
  category: string
): number {

  if (category === "all") {
    return products.length;
  }

  return products.filter(
    (product) => product.category === category
  ).length;

}

/* -------------------------------- */
/* Related Products */
/* -------------------------------- */

export function getRelatedProducts(
  currentProduct: Product,
  limit = 3
): Product[] {

  return products
    .filter(
      (product) =>
        product.category === currentProduct.category &&
        product.id !== currentProduct.id
    )
    .slice(0, limit);

}

/* -------------------------------- */
/* Search Products */
/* -------------------------------- */

export function searchProducts(
  searchTerm: string
): Product[] {

  const keyword = searchTerm.toLowerCase();

  return products.filter((product) =>

    product.name
      .toLowerCase()
      .includes(keyword) ||

    product.shortDescription
      .toLowerCase()
      .includes(keyword) ||

    product.category
      .toLowerCase()
      .includes(keyword) ||

    (product.composition ?? "")
      .toLowerCase()
      .includes(keyword)

  );

}

/* -------------------------------- */
/* Product Statistics */
/* -------------------------------- */

export function getProductStats() {

  return {

    totalProducts: products.length,

    featuredProducts: products.filter(
      (product) => product.featured
    ).length,

    newProducts: products.filter(
      (product) => product.newArrival
    ).length,

    totalCategories: getCategories().length - 1,

  };

}